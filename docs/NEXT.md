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

## Remove the mock-up files

The wireframes were temporary mock-ups, and all three rooms are built. Delete
them with `git rm` once the user confirms the list:

- `docs/kashyyyk-wireframe.html`
- `docs/manaan-wireframe.html`
- `docs/korriban-wireframe.html`

Keep `docs/screenshots/` (used by the README) and `docs/tatooine-plan.md`
unless the user says otherwise. README rows 3–5 are already updated.
Then delete this file's finished sections.
