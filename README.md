# The Princess's Journey to the Castle

A small, bright thinking game for children — play it at **[directiongame.com](https://directiongame.com)**.

![DirectionGame preview](social-card.png)

The princess must collect every flower in the garden and then reach the castle where the
prince is waiting. Along the way she crosses rivers in rowboats, rides a dolphin across the
sea, and unlocks gates with keys. Six hand-designed levels, each with a guaranteed shortest
solution.

Made for a four-year-old who cannot read yet, so the game never asks her to.

---

## Design goals

**No reading required.** Every instruction is visual. The current objective pulses gently —
the flowers first, then the castle, or the key when a locked gate is in the way. A hint
button flashes the next three tiles of the real shortest path and lights up the arrow
button she should press.

**No dark patterns.** No ads, no in-app purchases, no accounts, no analytics, no chat, no
notifications, no streaks, no timers pushing her to hurry.

**Privacy by design.** The game has no accounts, forms, advertising, behavioural analytics
or profiling. Level progress, the sound setting and the chosen language live in
`localStorage` and are not sent by the game code. Like any hosted website, the delivery
provider processes limited technical request data for delivery and security; the in-game
Privacy Policy explains this clearly.

**Every puzzle is fair.** A breadth-first solver computes the true shortest path for each
level, so the star rating is honest — three stars means she genuinely found the optimal
route. Before a crossing uses up a boat or a gate uses a key, the same solver checks that
the castle can still be reached with all flowers. A move that would remove the final route
is stopped before it changes the board, with visual guidance to help her choose another way.

---

## How to play

| Control | Action |
| --- | --- |
| Arrow keys, on-screen pad, or swipe | Move the princess |
| Hint button (wand) | Flash the next steps of the shortest path |
| Step back | Undo one move |
| Start over | Restart the level |

Rules a child picks up by playing:

- **Flowers** must all be collected before the castle opens
- **Trees** and the garden fence cannot be crossed
- **Rowboats** wait while she is aboard, with no time limit. Returning to the tile she
  boarded from leaves the boat available; stepping off onto a different tile completes
  the crossing. Only then does the boat drift away, after a clear, gently paced landing
  and departure animation
- **Piers** let a dolphin ferry her across the sea
- **Gates** need a key, picked up earlier in the level

---

## Running it locally

No build step, no dependencies, no `npm install`. Any static file server works:

```bash
python3 -m http.server 4321
# then open http://localhost:4321
```

Opening `index.html` directly from disk works too.

Run the built-in level and solver checks with:

```bash
npm test
```

---

## Project structure

```
index.html      markup, meta tags, structured data
style.css       all styling, responsive layout, animations
i18n.js         every string, in English and Persian
levels.js       the six level maps, drawn as text grids
solver.js       game rules + breadth-first solver (shortest path, hints, dead-end detection)
icons.js        all artwork, as hand-written inline SVG
game.js         game loop, rendering, input, sound
fonts/          Vazirmatn (SIL Open Font License)
tests/          dependency-free level and shortest-path checks
vercel.json     production redirects, caching and security headers
```

Adding a level means adding one text grid to `levels.js` and a name and hint to `i18n.js` —
the solver works out the shortest path on its own.

---

## Languages

English and Persian, switched with the button in the header. Persian is fully
right-to-left, with Persian digits. The language is also readable from the URL, so
`?lang=fa` opens the Persian version directly.

---

## Credits

- Game, artwork, levels and code by [Morteza Riahi](https://mrva.com)
- All icons are original SVG drawn for this project — no icon packs, no emoji
- All sound is generated live with the Web Audio API — no audio files
- Typeface: [Vazirmatn](https://github.com/rastikerdar/vazirmatn) by Saber Rastikerdar,
  used under the SIL Open Font License (see `fonts/OFL.txt`)

---

## Copyright

© 2026 Morteza Riahi. All rights reserved.

This repository is public so the implementation can be inspected. It is **not** open
source: no licence is granted to copy, modify, redistribute or sell the game or its artwork.
You may share the official website link. For any other use, ask first —
info@directiongame.com.

See [LICENSE.md](LICENSE.md) for the full copyright notice. Vazirmatn remains under its
own SIL Open Font License.
