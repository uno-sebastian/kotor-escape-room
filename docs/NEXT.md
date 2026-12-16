# Next steps

Updated 2026-12-16. The reskin away from the Mansion is done, and the
wireframes are deleted (`00e813c`). Everything up to `d0bf72b` is pushed; later commits are not. After each step:
`npm run build`, `npm test`, check it in the browser, and commit. Don't push
without asking.

Before any browser check, back up the whole `kotor-escape-run-v1` save
(localStorage on localhost:8080) right then, and restore exactly that copy
afterwards. The save changes between sessions because the game gets played.
The local server caches hard: after editing, fetch changed files with
`{cache: 'reload'}` (including `/`) before reloading the page.

Answers for every room: `docs/SOLUTIONS.md`. Keep it up to date when a
puzzle changes.

## Waiting on the user

- **Korriban solved scene.** The plinths are gone from the valley, and the
  solved scene now shows only the open, glowing door (plus a red light down
  the road). Confirm that's enough. (Asked 2026-12-16, no answer yet.)
- **Manaan scene.** The puzzle grid now has two beacons; the room's backdrop
  still draws one. Add a second there too? (Asked 2026-12-16, no answer yet.)

## What the reskin did (for reference)

- Title "Echoes of the Old Republic" (user's pick); crawl yellow/orange/red
  title screen over a starfield; HUD and tray with a red-orange-yellow edge.
- Fonts: Oxanium (headings, buttons, SVG room labels) and News Cycle (body,
  a free News Gothic revival, like the crawl). Both OFL, Google Fonts.
- "Use the Force" hint button; medpac hint counters (`medpacs()` in `ui.js`).
- Items are "Coordinates — X" (user's pick); tray label "Coordinates"; the
  reward text says "pillar" / "sphere of light" instead of Star Map.
- Old saves get their journal titles renamed on load (`retitle` in `state.js`).

## Still Mansion-flavoured, left for the last room

- The final room (`js/puzzles/ritual.js`, the séance scene in `scenes.js`,
  `curse-*` CSS, room 6 in `rooms.js` and the README table).
- The escaped ending in `js/game.js` `finish()` (Cousin Itt, Morticia) and its
  test check ("Cousin Itt is back"). Rewrite it together with the last room.
- README screenshots in `docs/screenshots/` still show the Addams version;
  retake them once the last room is done.

## Feedback round 4 (done)

- Kashyyyk's last line is now "…Proceed, conqueror." (user's pick; was
  "Welcome back", which implied a return visit).
- Manaan: the beacon from row 6/col 4 moved to the bottom row, right of the
  start, so the first move Right bumps into it. They blink because they are
  Selkath survey beacons pinging the rift to map the currents; the brief and
  a bump message say so. Routes unchanged (URU with pulse, RURDRDLU without).
- Malak (the Jedi on Korriban, `jediFigure` in `js/art/korriban.js`): head
  mark redrawn after the user's own mock-up (not the ref photo), lilac-grey,
  clipped to the head, nothing in the middle: each side a block with two
  triangles flaring at its foot, plus a slanted bar at the temple; mirrored.
- Tatooine: the Czerka tech wears the Czerka colours (user's reference):
  orange sleeve and sides, black front panel and collar, brown belt, black
  trousers and boots.
- Tatooine: when the puzzle is solved and its window closes, the mines go off
  on the tunnel in the room scene (`blastOnSolve` in `rooms.js`,
  `minesBlast()` in `js/art/tatooine.js`, `.boom-*` CSS): the bookend to
  the cave-in. Reward waits 2.4 s for it.

## New feedback (user, 2026-12-16, not started)

- **Intro text / title crawl.** The user likes it, but it retraces two people
  collecting the map pieces, which hasn't happened yet at the start. The
  user's ideas: frame it as a vision of the future (a vision of a woman Jedi
  and "a familiar face", i.e. the player's own past), or make it about the
  ancient builders' empire instead. Find the intro text first (title screen /
  first room), then offer a couple of rewrites before changing it. Keep it
  original: no names or wording lifted from the original game.


- **Hint icon and labels (user, 2026-12-16, not started).** The hint button
  says "Use the Force" but its counter icon is a medpac. Change the icon to a
  Force one: a seated figure meditating with a glow around it, like battle
  meditation (user's pick, 2026-12-16). Call them "hints" in the UI and text instead of "medpacs"
  (`medpacs()` in `ui.js`, HUD "Hints remaining"), and label the button
  "Use the Force (hint)".
