# LETTER MARKET — 字母交易所

[![make.fun](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/c/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/YA0King/letter-market/rank.svg)](https://make.fun/c/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/YA0King/letter-market/reward.svg)](https://make.fun/c/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

Letters are stocks. Eight letters hang on a price board, their prices moving
every round. You hold a hand of letter tiles and a bankroll, and you have 10
rounds to grow $40 into $90. The twist: every word you spell moves the
market — the letters you use go up, the ones you ignore go down.

## How to play

Open `game/index.html` in a desktop browser. No network, no install.

Each round you take exactly **one** action:

| Action | How | What happens |
| --- | --- | --- |
| Buy | Click a letter card on the price board | Pay its current price, +1 tile of that letter to your hand |
| Sell | Click the “卖 $X” button on a hand tile | Gain its current price, −1 tile |
| Spell & sell | Type a word (or click hand tiles to fill the box), click “拼词卖出” | The word's tiles are consumed; you are paid per the bill |

**Spelling income** = the sum over the word's letters of (letter points ×
current price), plus a $5 word bonus. Letter points: A/E 1, every other
letter 2. Example: TRAIN at T=$3, R=$4, A=$2, I=$3, N=$4 pays $30 + $5 = $35.

**Price rule (fixed, public, no randomness).** At the end of every round:
used letters (the spelled word's, distinct) +$2; every other letter −$1;
then the most expensive letter −$1 more. Floor $1, cap $15. Buying and
selling move no price by themselves — only the round-end rule moves prices.

**Win:** reach $90 at any point. **Lose:** 10 rounds end short of $90, or
you are stuck (empty hand, cannot afford the cheapest letter).

**The money loop:** spelling pumps the letters you used — so buy a second
copy of a cheap letter first, spell with one copy to pump its price, then
sell the other copy high. Never spell, and every price bleeds down.

**Dictionary:** only common English words built from the market's 8 letters
(A E I N O R S T), 705 words, 2–10 letters. A word outside the dictionary
is refused in red and costs no round and no tiles; neither does a word your
hand cannot spell.

## Screenshots

`shots.json` lists the four renders, all played forward from the same fresh
deal (`?seed=42`) under the real rules — no frame is posed:

1. `1-cover.jpg` — the opening board: price board, hand, and the “18 words
   in hand, best worth $41” hint.
2. `2-spell.jpg` — selling NOONS for $41, the three-line bill up and the
   price board already moved.
3. `3-howto.jpg` — the How to Play panel: rules, controls, and the price
   rule in one screen.
4. `4-end.jpg` — the win screen: $90 reached, best word NOONS ($41), and
   the one-line price-trend summary.

## Files

- `main.ts` — entry point for the scorer: copies `game/` and `screenshots/`
  to the output directory and writes `dossier.json` with the vendored library.
- `game/` — the game itself, plain static files. `index.html` (layout and
  styling), `words.js` (the 705-word dictionary, starting prices, deal
  weights), `logic.js` (pure game rules: buy/sell/spell, price engine,
  win/lose — no DOM, tested in node), `ui.js` (DOM binding, bill, history,
  How to Play, end screen).
- `vendor/makefun-game.ts` — make.fun's dossier library, copied verbatim
  from the competition kit.
- `screenshots/` — the four renders, first by name the cover.
