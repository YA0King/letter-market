// LETTER MARKET — DOM binding. Imports the pure logic; renders one screen.
import { createGame, spellableWords, missingTiles, ROUNDS, HAND_MAX, POINTS } from './logic.js';
import { LETTERS } from './words.js';

const $ = (id) => document.getElementById(id);
const params = new URLSearchParams(location.search);
const seedParam = params.get('seed');

let game = createGame(seedParam !== null ? { seed: Number(seedParam) || 0 } : {});
// Exposed for play-testing and screenshots (deterministic deals via ?seed=N).
window.__game = game;
window.__render = () => render();

function fmtDelta(d) {
  if (d > 0) return { text: `↑ +$${d}`, cls: 'up' };
  if (d < 0) return { text: `↓ -$${-d}`, cls: 'down' };
  return { text: '—', cls: 'flat' };
}

function render() {
  const s = game.state;
  $('funds').textContent = `$${s.funds}`;
  $('target').textContent = `$${s.target}`;
  $('round').textContent = `${Math.min(s.round, ROUNDS)} / ${ROUNDS}`;

  // Price board.
  const board = $('board');
  board.innerHTML = '';
  for (const l of LETTERS) {
    const d = fmtDelta(s.deltas[l]);
    const card = document.createElement('div');
    card.className = 'pcard';
    const afford = s.funds >= s.prices[l] && s.hand.length < HAND_MAX && !s.over;
    if (!afford) card.classList.add('off');
    card.innerHTML = `<div class="ltr">${l}</div><div class="prc">$${s.prices[l]}</div>` +
      `<div class="chg ${d.cls}">${d.text}</div>` +
      `<div class="buy">${afford ? `点我买入 $${s.prices[l]}` : s.hand.length >= HAND_MAX ? '手牌已满' : '买不起'}</div>`;
    card.title = `${l}：${POINTS[l]} 分，现价 $${s.prices[l]}，点我买入`;
    card.onclick = () => {
      if (!afford) return;
      const r = game.buy(l);
      if (!r.ok) showMsg(r.error === 'poor' ? '钱不够买这张牌。' : '手牌已满（10 张），先卖出或拼词。', 'err');
      render();
    };
    board.appendChild(card);
  }

  // Hand.
  const row = $('handRow');
  row.innerHTML = '';
  if (s.hand.length === 0) {
    row.innerHTML = '<span id="handEmpty">手牌空了。买一张字母，或者重开。</span>';
  }
  const inputLetters = $('wordInput').value.trim().toUpperCase().split('').filter(Boolean);
  const usedCount = {};
  s.hand.forEach((l, i) => {
    const tile = document.createElement('div');
    tile.className = 'tile';
    // Highlight tiles the current input word would consume (count-aware).
    const needSoFar = inputLetters.filter((x) => x === l).length;
    const usedBefore = s.hand.slice(0, i).filter((x) => x === l).length;
    if (usedBefore < needSoFar) tile.classList.add('used');
    tile.innerHTML = `<div class="ltr">${l}</div><div class="prc">${POINTS[l]} 分 · 现价 $${s.prices[l]}</div>` +
      `<button class="sell">卖 $${s.prices[l]}</button>`;
    tile.title = `点牌把 ${l} 填进拼词框；点“卖”按现价 $${s.prices[l]} 卖掉它`;
    tile.onclick = () => {
      if (s.over) return;
      const inp = $('wordInput');
      if (inp.value.length >= 10) return;
      inp.value = (inp.value + l).toUpperCase();
      inp.focus();
      render();
    };
    tile.querySelector('.sell').onclick = (ev) => {
      ev.stopPropagation();
      if (s.over) return;
      game.sell(i);
      render();
    };
    row.appendChild(tile);
  });

  // Word hint (live validation).
  updateHint();

  // Bill.
  const bill = $('billBody');
  if (s.bill) {
    const b = s.bill;
    const lines = b.lines.map((x) => `${x.letter} ${x.points}分 × $${x.price} = $${x.value}`).join(' ＋ ');
    bill.innerHTML = `<div><b>${b.word}</b> · 单词分 <b>${b.points}</b></div>` +
      `<div>${lines}</div><div>组词奖金 +$${b.bonus}</div><div class="tot">总收入 $${b.total}</div>`;
  } else {
    bill.innerHTML = '<span id="billEmpty">还没有拼出词。拼一个词，这里会算清每一分钱。</span>';
  }

  // History.
  const hist = $('histBody');
  hist.innerHTML = s.history.length
    ? s.history.map((h) => `<div>${h}</div>`).join('')
    : '<div>还没有价格变动。行动一次，价格就按规则动一次。</div>';

  // Message.
  if (s.message) showMsg(s.message.text, s.message.kind === 'error' ? 'err' : 'info');

  // End overlay.
  if (s.over) showEnd(s.over);
  else $('endOverlay').classList.add('hidden');
}

function updateHint() {
  const s = game.state;
  const hint = $('wordHint');
  const raw = $('wordInput').value.trim();
  if (s.over) { hint.textContent = ''; hint.className = 'info'; return; }
  if (!raw) {
    const list = spellableWords(s.hand, s.prices);
    hint.textContent = list.length
      ? `手牌可拼 ${list.length} 个词 · 最佳一词值 $${list[0].income}`
      : '手牌拼不出词：买个字母，或卖张牌换钱。';
    hint.className = 'info';
    return;
  }
  const res = game.checkWord(raw);
  if (res.ok) {
    hint.textContent = `✓ ${res.word.toUpperCase()} · ${res.points} 分 · 收入 $${res.total}`;
    hint.className = 'ok';
  } else if (res.error === 'notinlist') {
    hint.textContent = `“${raw.toUpperCase()}”不在词库中`;
    hint.className = 'err';
  } else if (res.error === 'notiles') {
    hint.textContent = `手牌里没有这些字母：${missingTiles(s.hand, raw).join('、')}`;
    hint.className = 'err';
  } else {
    hint.textContent = '';
    hint.className = 'info';
  }
}

function showMsg(text, kind) {
  const m = $('msg');
  m.textContent = text;
  m.className = kind === 'err' ? 'err' : 'info';
}

function doSpell() {
  const s = game.state;
  if (s.over) return;
  const raw = $('wordInput').value.trim();
  if (!raw) { showMsg('先在框里打一个词，或点手牌填字母。', 'err'); return; }
  const res = game.spell(raw);
  if (!res.ok) {
    if (res.error === 'notinlist') showMsg(`“${raw.toUpperCase()}”不在词库中，不扣回合。换个词试试。`, 'err');
    else if (res.error === 'notiles') showMsg(`手牌里没有这些字母：${missingTiles(s.hand, raw).join('、')}。`, 'err');
    render();
    return;
  }
  $('wordInput').value = '';
  render();
}

function showEnd(over) {
  const s = game.state;
  const title = $('endTitle');
  if (over.win) {
    title.innerHTML = '<span class="big win">达标了！🎉</span>';
  } else if (over.reason === 'broke') {
    title.innerHTML = '<span class="big lose">破产了</span>';
  } else {
    title.innerHTML = '<span class="big lose">没达标</span>';
  }
  const why = over.win
    ? `10 回合内把资金做到了 <b>$${s.funds}</b>，达到了目标 $${s.target}。`
    : over.reason === 'broke'
      ? `手牌空了，资金 <b>$${s.funds}</b> 又买不起最便宜的字母，无路可走。`
      : `10 回合打完，资金 <b>$${s.funds}</b>，离目标 $${s.target} 还差 $${s.target - s.funds}。`;
  $('endStats').innerHTML =
    `<div>${why}</div>` +
    `<div>最佳单词：<b>${over.bestWord ? `${over.bestWord}（收入 $${over.bestIncome}）` : '本局还没拼出词'}</b></div>` +
    `<div>价格走势：${over.trend}</div>`;
  $('endOverlay').classList.remove('hidden');
}

function newGame() {
  game = createGame({});
  window.__game = game;
  $('wordInput').value = '';
  $('endOverlay').classList.add('hidden');
  showMsg('', 'info');
  render();
}

$('spellBtn').onclick = doSpell;
$('wordInput').addEventListener('keydown', (ev) => { if (ev.key === 'Enter') doSpell(); });
$('wordInput').addEventListener('input', () => { render(); });
$('clearBtn').onclick = () => { $('wordInput').value = ''; $('wordInput').focus(); render(); };
$('howBtn').onclick = () => $('howOverlay').classList.remove('hidden');
$('howClose').onclick = () => $('howOverlay').classList.add('hidden');
$('endHowBtn').onclick = () => { $('endOverlay').classList.add('hidden'); $('howOverlay').classList.remove('hidden'); };
$('restartBtn').onclick = newGame;
$('againBtn').onclick = newGame;

render();
