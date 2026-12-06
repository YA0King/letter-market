// LETTER MARKET — pure game logic (no DOM, testable in node).
//
// Rules (also shown in the in-game How to Play panel):
// - 8 letters on the board, each with a market price. Your hand holds tiles.
// - Each round you take exactly ONE action: buy a letter, sell a tile, or
//   spell a word and sell it.
// - Spelling income = the sum over the word's letters of (letter points x
//   letter price). Letter points: A/E 1, I/O/T 2, N/R/S 3. Word points =
//   the sum of its letters' points.
// - End of every round, prices move by a fixed public rule:
//     used letters (the spelled word's, distinct) +$2;
//     every other letter -$1;
//     the most expensive letter after that -$1 extra.
//     Floor $1, cap $15. Buy/sell move no price by themselves.
// - Win the moment funds reach the target. Lose when 10 rounds end short
//   of the target, or when you are stuck (empty hand, cannot afford the
//   cheapest letter).

import { WORDS, LETTERS, START_PRICES, DEAL_WEIGHTS } from './words.js';

// Letter points (Scrabble-style, by rarity among the 8): common letters 1,
// mid letters 2, scarcest 3. Word points = the sum of its letters' points.
// Spelling income = the sum over the word's letters of (points x price).

export const POINTS = { A: 1, E: 1, I: 2, N: 2, O: 2, R: 2, S: 2, T: 2 };

export const WORD_SET = new Set(WORDS);
export const HAND_START = 7;
export const HAND_MAX = 10;
export const ROUNDS = 10;
export const START_FUNDS = 40;
export const TARGET_FUNDS = 90;
export const PRICE_FLOOR = 1;
export const PRICE_CAP = 15;
// Flat bonus per word sold: you are paid for the letters plus $5 for
// assembling a word. It keeps short words worth spelling.
export const WORD_BONUS = 5;

/** Small seeded RNG (mulberry32) so tests and screenshots can fix a deal. */
export function rngFromSeed(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pickWeightedLetter(rng) {
  const total = LETTERS.reduce((s, l) => s + DEAL_WEIGHTS[l], 0);
  let r = rng() * total;
  for (const l of LETTERS) {
    r -= DEAL_WEIGHTS[l];
    if (r <= 0) return l;
  }
  return 'E';
}

function dealHand(rng) {
  const hand = [];
  for (let i = 0; i < HAND_START; i++) hand.push(pickWeightedLetter(rng));
  return hand;
}

/** Count tiles of each letter in a hand or a word. */
export function countLetters(letters) {
  const counts = {};
  for (const l of letters) counts[l] = (counts[l] || 0) + 1;
  return counts;
}

/** Can the hand spell this word (tile counts suffice)? Returns missing letters. */
export function missingTiles(hand, word) {
  const have = countLetters(hand);
  const need = countLetters(word.toUpperCase().split(''));
  const missing = [];
  for (const [l, n] of Object.entries(need)) {
    if ((have[l] || 0) < n) missing.push(l);
  }
  return missing;
}

/** Words in the dictionary that this hand can spell, best income first. */
export function spellableWords(hand, prices) {
  const have = countLetters(hand);
  const out = [];
  for (const w of WORD_SET) {
    if (w.length > hand.length) continue;
    const need = countLetters(w.toUpperCase().split(''));
    let ok = true;
    for (const [l, n] of Object.entries(need)) {
      if ((have[l] || 0) < n) { ok = false; break; }
    }
    if (!ok) continue;
    const income = w.toUpperCase().split('').reduce((s, l) => s + POINTS[l] * prices[l], 0) + WORD_BONUS;
    out.push({ word: w, income });
  }
  out.sort((a, b) => b.income - a.income || b.word.length - a.word.length);
  return out;
}

export function createGame(opts = {}) {
  const rng = opts.seed !== undefined ? rngFromSeed(opts.seed) : Math.random;
  const prices = { ...START_PRICES };
  const state = {
    round: 1,
    funds: opts.funds ?? START_FUNDS,
    target: opts.target ?? TARGET_FUNDS,
    prices,
    deltas: Object.fromEntries(LETTERS.map((l) => [l, 0])),
    hand: opts.hand ? [...opts.hand] : dealHand(rng),
    history: [], // last 3 end-of-round price summaries, newest first
    bill: null, // { word, points, lines: [{letter, price}], total }
    message: null, // { kind: 'error'|'info', text }
    over: null, // { win, reason, bestWord, bestIncome, trend }
    bestWord: null,
    bestIncome: 0,
    startPrices: { ...START_PRICES },
  };

  function trendSummary() {
    let up = null, down = null;
    for (const l of LETTERS) {
      const d = state.prices[l] - state.startPrices[l];
      if (!up || d > up.d) up = { l, d };
      if (!down || d < down.d) down = { l, d };
    }
    const fmt = (x) => `${x.l} 从 $${state.startPrices[x.l]} 到 $${state.prices[x.l]}（${x.d >= 0 ? '+' : ''}${x.d}）`;
    return `${fmt(up)}，${up.d >= 0 ? '是本局最热的字母' : '领涨'}；${fmt(down)}。`;
  }

  function finish(win, reason) {
    state.over = {
      win,
      reason,
      bestWord: state.bestWord,
      bestIncome: state.bestIncome,
      trend: trendSummary(),
    };
  }

  /** End-of-round price update. `used` = distinct letters of the spelled word (or []). */
  function updatePrices(used) {
    const usedSet = new Set(used);
    const before = { ...state.prices };
    for (const l of LETTERS) {
      state.prices[l] += usedSet.has(l) ? 2 : -1;
    }
    // Most expensive after the first pass loses $1 more (ties: alphabetical first).
    let top = LETTERS[0];
    for (const l of LETTERS) {
      if (state.prices[l] > state.prices[top]) top = l;
    }
    state.prices[top] -= 1;
    for (const l of LETTERS) {
      state.prices[l] = Math.max(PRICE_FLOOR, Math.min(PRICE_CAP, state.prices[l]));
    }
    state.deltas = Object.fromEntries(LETTERS.map((l) => [l, state.prices[l] - before[l]]));
    const ups = LETTERS.filter((l) => state.deltas[l] > 0).map((l) => `${l} +$${state.deltas[l]}`);
    const downs = LETTERS.filter((l) => state.deltas[l] < 0).map((l) => `${l} -$${-state.deltas[l]}`);
    const parts = [...ups, ...downs];
    state.history.unshift(`第 ${state.round} 回合：${parts.length ? parts.join('，') : '价格不变'}`);
    state.history = state.history.slice(0, 3);
  }

  function afterAction() {
    if (state.funds >= state.target) { finish(true, 'target'); return; }
    state.round += 1;
    if (state.round > ROUNDS) { finish(false, 'rounds'); return; }
    const cheapest = Math.min(...LETTERS.map((l) => state.prices[l]));
    if (state.hand.length === 0 && state.funds < cheapest) { finish(false, 'broke'); }
  }

  return {
    state,
    /** Buy one tile of `letter` at its current price. Ends the round. */
    buy(letter) {
      if (state.over) return { ok: false, error: 'over' };
      if (!LETTERS.includes(letter)) return { ok: false, error: 'badletter' };
      if (state.hand.length >= HAND_MAX) return { ok: false, error: 'handfull' };
      const price = state.prices[letter];
      if (state.funds < price) return { ok: false, error: 'poor' };
      state.funds -= price;
      state.hand.push(letter);
      state.message = { kind: 'info', text: `买入 ${letter}，花了 $${price}。` };
      updatePrices([]);
      afterAction();
      return { ok: true };
    },
    /** Sell the tile at hand index `i` at its current price. Ends the round. */
    sell(i) {
      if (state.over) return { ok: false, error: 'over' };
      if (i < 0 || i >= state.hand.length) return { ok: false, error: 'badindex' };
      const letter = state.hand[i];
      const price = state.prices[letter];
      state.hand.splice(i, 1);
      state.funds += price;
      state.message = { kind: 'info', text: `卖出 ${letter}，收入 $${price}。` };
      updatePrices([]);
      afterAction();
      return { ok: true };
    },
    /** Check a word without spending the round. */
    checkWord(raw) {
      const word = (raw || '').trim().toLowerCase();
      if (!word) return { ok: false, error: 'empty' };
      if (!WORD_SET.has(word)) return { ok: false, error: 'notinlist', word };
      const missing = missingTiles(state.hand, word);
      if (missing.length) return { ok: false, error: 'notiles', word, missing };
      const lines = word.toUpperCase().split('').map((l) => ({ letter: l, points: POINTS[l], price: state.prices[l], value: POINTS[l] * state.prices[l] }));
      const total = lines.reduce((s, x) => s + x.value, 0) + WORD_BONUS;
      const points = lines.reduce((s, x) => s + x.points, 0);
      return { ok: true, word, points, lines, total, bonus: WORD_BONUS };
    },
    /** Spell `raw` and sell it. Invalid words cost no round and no tiles. */
    spell(raw) {
      if (state.over) return { ok: false, error: 'over' };
      const check = this.checkWord(raw);
      if (!check.ok) return check;
      const word = check.word;
      const need = countLetters(word.toUpperCase().split(''));
      for (const [l, n] of Object.entries(need)) {
        for (let k = 0; k < n; k++) state.hand.splice(state.hand.indexOf(l), 1);
      }
      state.funds += check.total;
      state.bill = { word: word.toUpperCase(), points: check.points, lines: check.lines, total: check.total, bonus: check.bonus };
      if (check.total > state.bestIncome) { state.bestIncome = check.total; state.bestWord = word.toUpperCase(); }
      state.message = { kind: 'info', text: `卖出 ${word.toUpperCase()}，收入 $${check.total}。` };
      updatePrices([...new Set(word.toUpperCase().split(''))]);
      afterAction();
      return { ok: true, bill: state.bill };
    },
  };
}
