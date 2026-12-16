# Next steps

Updated 2026-12-16. The reskin away from the Mansion is done, and the
wireframes are deleted (`00e813c`). Everything up to `d2c1688` is pushed. After each step:
`npm run build`, `npm test`, check it in the browser, and commit. Don't push
without asking.

Before any browser check, back up the whole `kotor-escape-run-v1` save
(localStorage on localhost:8080) right then, and restore exactly that copy
afterwards. The save changes between sessions because the game gets played.
The local server caches hard: after editing, fetch changed files with
`{cache: 'reload'}` (including `/`) before reloading the page.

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

## New feedback (user, 2026-12-16)

- **Kashyyyk: drop "Welcome back."** (`js/puzzles/kashyyyk.js` l.205, also
  the comment at l.7). It says Revan has been there before, which contradicts
  this being their first visit. Maybe something like "the dark side is in
  there" instead. The user still likes teasing some bit of info, but hasn't
  decided what: offer a few options before changing it.
- **A blinking node the player can hit right away.** Put one in the
  bottom-most spot, or the bottom-left one, so the player can test it
  immediately. Most likely Manaan (the beacons are the blinking things,
  `sea-blink` in `js/art/manaan.js`), but confirm the room. The user also
  asks: why is it blinking, what is it supposed to be? Give it a reason in
  the fiction (and say so in the text) or stop the blinking.
- **Malak's head lines.** Reference: `refs/malak-head-lines.png`. Pale bald
  head; one broad blue-grey/lilac stripe from the middle of the forehead
  straight back over the crown; a thinner stripe from each temple sweeping
  back above the ear. Redraw as simple original SVG wherever Malak appears
  (check with the user where that is; Korriban's head lines were round 3).
