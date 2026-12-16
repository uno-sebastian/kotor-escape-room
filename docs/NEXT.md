# Next steps

Feedback from 2026-12-16, collected at the end of a session that ran out of
room. Everything before this is committed up to `4f5f21e` (not pushed).
After each step: `npm run build`, `npm test`, check it in the browser, and
commit. Don't push without asking.

Before any browser check, back up the whole `kotor-escape-run-v1` save
(localStorage on localhost:8080) right then, and restore exactly that copy
afterwards. The save changes between sessions because the game gets played.

## 1. Korriban

Files: `js/art/korriban.js`, `js/puzzles/korriban.js`, `css/styles.css`, tests.

- **No plinths on the valley floor.** Remove `plinths()` from the valley scene.
  The solved scene can show just the open, glowing door. Check with the user.
- **Statues are labelled with their lords' names, in bigger text.** Drop
  "Statue A–E". Use Marka Ragnos, Ajunta Pall, Tulak Hord, Naga Sadow and Ludo
  Kressh under each silhouette, in the sand, on the plinths and in the Jedi's
  datapad picks. The text is far too small now. Tests use `data-id` A–E, which
  can stay; update any text checks.
- **Backdrop perspective.** The reference screenshot's perspective is warped.
  The idea: a road lined with giant statues **mirrored on both sides**,
  shrinking toward one vanishing point. Not a single row on one side.
- **The Jedi (Malak; never named in the game).**
  - His signature is the **blue lines on his pale bald head**.
  - He is **not wearing a robe**. Draw a fitted suit (close top, trousers)
    with the gold collar, shoulder guards, cuffs and belt, and no flared robe.

## 2. Manaan

File: `js/puzzles/manaan.js` (plus hints and tests).

- **A second blinking Selkath beacon**, placed earlier along the route players
  actually take, so they notice it (and see it go dark when they fire the
  pulse). Beacons are solid, so a new one changes the drift. Re-check both
  routes: the short line with the pulse (U R U) and the long way (R U R D R D
  L U). If a route has to change, update the hints, the comment at the top of
  `manaan.js`, and both playthrough tests. Ask the user if a route must change.

## 3. Kashyyyk: the evaluation

File: `js/puzzles/kashyyyk.js`.

- **Enter on the keyboard submits** the typed answer, the same as the on-screen
  ↵ key.
- **Enter presses "Next question"** when that button is showing.
- Use a document keydown listener like Manaan's that removes itself once the
  overlay is gone. Add a check in `tests/playthrough.mjs`.

## 4. Tatooine

File: `js/art/tatooine.js`.

- **No mines after the seal.** Once the room is solved and the rocks come
  down, the blinking Czerka mines would have exploded. Draw them only when
  `caveChamber({ sealed })` is false.

## 5. Remove the mock-up files

The wireframes were temporary, in-progress mock-ups, and all three rooms are
now built into the game. Delete them (with `git rm`) once the steps above are
done, and confirm the list with the user first:

- `docs/kashyyyk-wireframe.html`
- `docs/manaan-wireframe.html`
- `docs/korriban-wireframe.html`

Keep `docs/screenshots/` (used by the README) and `docs/tatooine-plan.md`
unless the user says otherwise. Also update `README.md` rows 3 and 4, which
still describe the old Addams library and dining room. Then delete this file's
finished sections.
