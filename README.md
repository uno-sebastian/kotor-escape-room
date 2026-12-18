# Echoes of the Old Republic

A point-and-click escape room in the browser, set across five worlds of the Old
Republic. Five ancient locks, five echoes, a forty-five minute clock,
and three hints: using the Force costs one, and three minutes.

**[Play it in your browser →](https://uno-sebastian.github.io/kotor-escape-room/)**

> This is a free and non-commercial fan project. It isn’t official, and it isn’t
> affiliated with Knights of the Old Republic, Star Wars, or the companies behind them.

This started life as a countdown timer I built to run a real escape room event
(originally an Addams Family one). The rooms have since been rebuilt around the
Old Republic, each as something you actually play rather than something a game
master narrates. The original timer is still in here, under **Open game-master
timer** on the title screen.

**No frameworks. No build step. No asset files at all** — every room, icon,
and sound is generated at runtime.

<p align="center">
  <img src="docs/screenshots/title.jpg" alt="Title screen of Echoes of the Old Republic" width="49%" />
  <img src="docs/screenshots/dantooine.jpg" alt="The first room, the ancient ruins on Dantooine, with two consoles and a droid" width="49%" />
</p>
<p align="center"><em>Title screen · Dantooine, the first room</em></p>

---

## Playing it

```bash
git clone https://github.com/uno-sebastian/kotor-escape-room.git && cd kotor-escape-room
python -m http.server 8080   # then open http://localhost:8080
```

Any static server works. The game uses ES modules, which browsers only load over
HTTP, so opening `index.html` straight off the filesystem won't work. Forking and
turning on GitHub Pages for the repo works too, with no build step.

**You don't need npm.** There's nothing to install to play, edit or fork the
game: change a file, refresh the browser. npm is only there for the automated
tests (see *Tests* below), which GitHub runs for you on every push.

---

## The rooms

| # | Room | Mechanic | Reward |
|---|------|----------|--------|
| 1 | Dantooine — The Ancient Ruins | Two consoles, either order, each asking for three worlds. One wrong answer resets both | Echo — Dantooine |
| 2 | Tatooine — The Dune Sea | Get three companions out of a collapsing cave through a tunnel that fits you and one other per trip, without anyone coming to harm | Echo — Tatooine |
| 3 | Kashyyyk — The Shadowlands | An old machine asks three questions on a keypad and wants each answered the way one particular mind would. A wrong answer wakes its droids | Echo — Kashyyyk |
| 4 | Manaan — The Rift | Steer a submersible across a grid of currents that only stop at rock, to land exactly on a sunken dock | Echo — Manaan |
| 5 | Korriban — The Valley of the Dark Lords | Place five statues of Sith lords on a pyramid of plinths, going by their legends and the seal's inscriptions | Echo — Korriban |
| 6 | The Station — Control Chamber | All five echoes lead to a dormant station. Wake it in three short stages (a dead Selkath's corrupted datapad has a clue for each), then decide what it is for | The ending |

Rooms unlock in sequence. Each one leaves you with an echo, and the
finale needs all five. When you solve a puzzle its last line stays up with a
**Continue** button, so you can read it or move straight on.

**Stuck?** Try the in-game hints first. If you still need the answer, every
room's solution is in [docs/SOLUTIONS.md](docs/SOLUTIONS.md), each one hidden
until you click to open it, so you only see the room you ask for.

**Test mode.** Type `kotor is the best` anywhere (no text field needed): every
room seal opens, the station gets its echoes, and hints are free and
unlimited. The run shows a "Test mode" badge and ends ranked "Test run"; the
next new run is a normal one.

---

## How it's put together

```
index.html            markup shell — screens, HUD, overlay
css/styles.css        design tokens and all layout
js/
  main.js             boot, screen flow, game-master timer
  game.js             clock, room navigation, hints, rewards, endings
  state.js            single state object, pub/sub, localStorage persistence
  rooms.js            room definitions: scene, hotspots, rewards, story beats
  scenes.js           the six room scenes (their drawings live in js/art/)
  items.js            the five echoes and their icons
  audio.js            Web Audio synthesis — one ambient bed per world, effects
  ui.js               DOM helpers, focus-trapped overlay, toasts
  finale.js           the station's last scene: the seat dialogue over the room
  testmode.js         watches for the typed test-mode phrase
  puzzles/*.js        one module per puzzle, uniform interface
tests/                headless playthroughs driven through jsdom
.github/workflows/    runs the tests on GitHub Actions
```

**State.** One object, mutated only through `update()`, which persists and notifies
subscribers in the same step so the UI can't drift out of sync with the model.
Puzzle modules stash their own progress via `puzzleState(roomId, patch)` without
knowing that storage exists, which is why a refresh mid-puzzle puts every dial,
pour, and portrait back where you left it.

**Puzzles** all implement the same shape:

```js
export default {
  id, title, brief,
  hints: [gentle, firmer, the answer],   // or hintsFor(saved), per stage
  render(api) { /* returns a DOM node */ },
}
```

`api` gives a puzzle a handful of things — `won` (returns the Continue button
once it is solved), `wrong`, `say`, `sfx`, and a `load`/`save` pair. It knows nothing about the clock, the inventory, or what room
comes next. Adding a seventh room means writing one module and one entry in
`rooms.js`.

**No assets.** Every room is inline SVG on a 1000 × 620 frame, with the
backgrounds drawn on past both edges so a wide window shows more of the world
instead of black bars (hotspots stay on the frame). Sound is synthesised with
the Web Audio API: each world has its own ambient bed (a filtered drone, a slow
breath, a sparse motif, and wind, birds or bubbles where they fit), crossfading
as you move between rooms; Dantooine and the Station share one. Effects are
short envelope-shaped tones and noise. Nothing is loaded over the network
except two Google fonts.

**Accessibility.** Everything is a real `<button>` — no drag-and-drop anywhere, so
the whole game is playable by keyboard and works properly on touch. The overlay
traps focus and closes on Escape, hotspots have visible focus rings, and
`prefers-reduced-motion` is respected.

---

## Tests

This is the only thing npm is for. The tests play through the game in Node, using
[jsdom](https://github.com/jsdom/jsdom) as a stand-in browser, and that one dev
dependency is all `npm` installs.

**On GitHub, it's automatic.** [GitHub Actions](.github/workflows/test.yml) runs
the tests on every push and pull request and marks the commit ✅ or ❌. Forks
get this too, once Actions is enabled on the fork.

**To run them locally** (needs Node):

```bash
npm ci
npm test
```

Two suites:

- **playthrough** — solves all six rooms by clicking through the real UI, then
  asserts the ending, the stats and the rank.
- **edges** — hint tiers and their time cost, wrong answers, save/resume across a
  reload, the timeout ending, and the game-master timer.

---

## Credits

Puzzle design adapted from an Addams Family escape room I ran as a live event.
Built with no dependencies; jsdom is used only by the tests.

### License

The [MIT license](LICENSE) covers only the code and original work in this repo. It
doesn’t cover anything belonging to Star Wars, including its names, characters and
settings.

### Source project

This is built on **The Addams Mansion** escape room:

- Repository: [Kahaan83/escape-room-website](https://github.com/Kahaan83/escape-room-website)
- Live: [kahaan83.github.io/escape-room-website](https://kahaan83.github.io/escape-room-website/)
