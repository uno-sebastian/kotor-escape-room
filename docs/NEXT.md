# Next steps

Updated 2026-12-16. Sections 1–4 of the earlier list (Korriban, Manaan,
Kashyyyk, Tatooine) are done in `242c7b3`. Nothing is pushed. After each
step: `npm run build`, `npm test`, check it in the browser, and commit.
Don't push without asking.

Before any browser check, back up the whole `kotor-escape-run-v1` save
(localStorage on localhost:8080) right then, and restore exactly that copy
afterwards. The save changes between sessions because the game gets played.

## Waiting on the user

- **Korriban solved scene.** The plinths are gone from the valley, and the
  solved scene now shows only the open, glowing door (plus a red light down
  the road). Confirm that's enough.
- **Manaan scene.** The puzzle grid now has two beacons; the room's backdrop
  still draws one. Add a second there too?

## Reskin the app: no more Mansion (do this BEFORE the last room)

User's request (2026-12-16). Review the whole app except the final page
(the séance/ritual room stays for later), then make these changes.

**User's notes**
1. Start-screen background: purple → Star Wars crawl yellow/orange/red tones.
2. New title/intro text, KOTOR-flavoured (`index.html` ~l.21–33: "Westfield,
   New Jersey…", "Cousin Itt…", "the dead are patient").
3. The window that frames the game (HUD + tray) restyled to match the intro.
4. "Ask the house" → "Use the Force" (`index.html` l.89, `js/game.js`).
5. Skull hint counters (top right) → the medpack icon. References:
   `refs/medpack-icon.png` (in-game icon, white/red hexagon halves),
   `refs/medpack-colors.png` (colour variants). Redraw as original simple SVG.
6. A Star Wars-style font where it fits. Now: Cinzel + IM Fell English
   (Google Fonts, `index.html` l.10, `css/styles.css` l.37/104). Pick a free,
   licensed font (no official logo font); maybe headings only.
7. "Offerings" tray (bottom left) → the planets visited / pieces of the map.

**Spoiler decision (user):** don't reveal the Star Forge. Ideally don't even
say "Star Map" outright: phrase it as knowledge learned, with subtle hints
that it's a map. Ask the user before renaming items. Affects `js/items.js`
names ("Star Map — X"), reward titles/clues in `js/rooms.js`, the README.

**Leftovers found by grep (mansion strings by file)**
- `index.html`: title "The Addams Mansion" (title + `hud-house` l.52),
  kicker, clock note, "Offerings", `<title>` "A Cryptic Quest", skull markup.
- `js/game.js`: "the house" ×7, skulls ×4, Addams, Morticia, Cousin Itt,
  curse, offering, pentagram (dialogue, hint text, ending).
- `js/main.js` skulls ×2; `js/audio.js` "mansion"; `js/state.js` "curse";
  `js/scenes.js` "mansion"; `js/rooms.js` "the house", Cousin Itt, mansion.
- `css/styles.css`: skull ×9, curse ×4 class names; purple theme variables.
- `package.json` name/description "addams-mansion-escape".
- Final room (`js/puzzles/ritual.js`, pentagram, curse): out of scope for now.
- Check the menu, journal, timer/game-over and game-master timer screens
  for tone too. Update test text checks that mention any of these.

## Remove the mock-up files

The wireframes were temporary mock-ups, and all three rooms are built. Delete
them with `git rm` once the user confirms the list:

- `docs/kashyyyk-wireframe.html`
- `docs/manaan-wireframe.html`
- `docs/korriban-wireframe.html`

Keep `docs/screenshots/` (used by the README) and `docs/tatooine-plan.md`
unless the user says otherwise. README rows 3–5 are already updated.
Then delete this file's finished sections.
