# Next steps

Updated 2026-12-16. The reskin away from the Mansion is done, and the
wireframes are deleted (`00e813c`). Everything up to `91d44c0` is pushed; the forge design commits after it
(`0c989a1` … the NEXT.md handover) are not. After each step:
`npm run build`, `npm test`, check it in the browser, and commit. Don't push
without asking.

Before any browser check, back up the whole `kotor-escape-run-v1` save
(localStorage on localhost:8080) right then, and restore exactly that copy
afterwards. The save changes between sessions because the game gets played.
The local server caches hard: after editing, fetch changed files with
`{cache: 'reload'}` (including `/`) before reloading the page.

Answers for every room: `docs/SOLUTIONS.md`. Keep it up to date when a
puzzle changes.

## NEXT: build room 6, the forge (everything is decided; go)

The user approved the whole forge design on 2026-12-16, including Sefa's
body in the settler stage ("let's go for it; i dig it"). Build it for real.
The source of truth is `docs/forge-wireframe.html` (its script holds every
line, the echo data, the droid log, the hints and the checks); the design
history further down explains why. Don't redesign; port.

**The room, in order (one short screen per stage):**
1. **Solar draw.** The five coordinates on the star. Correct = the
   collected order (Dantooine, Tatooine, Kashyyyk, Manaan, Korriban) follows
   the one-stroke line `STROKE = [0, 2, 4, 1, 3]` from **any starting point,
   either direction** (wireframe `stage1`). Note: the old `ritual.js` checks
   the drawn order from the crown instead; that rule is gone.
2. **Battery.** Six person-sized pods tagged Grassland, Barren, Oceanic,
   Desert, Arboreal, Volcanic; connect exactly the three life worlds
   (Grassland, Oceanic, Arboreal).
3. **Foundry floor: "The Murdered Settler".** Seven wandering echoes
   (listen-only, the clicked one comes to the centre front, line fades),
   the cargo droid's fading log, Sefa's body in the 5 berth of the 5|0 pod,
   four patches on the console, Kashyyyk-style keypad + keyboard. **Code
   1052.** Four hints. All data in the wireframe (`ECHOES`, `LOG`, `HINTS`,
   `SPODS`, `ASK`).
4. **Command seat.** Five seats of dust and bones, the empty one at the
   front console; put yourself in it. Then the Jedi Student dialogue (see
   "Seat dialogue DECIDED" below for every line). Only the dark thought
   wakes the forge; no time penalty anywhere in this stage.

Ending overlay text is in the wireframe's `#end`; the Jedi Student just
smiles. Wrong answers in stages 1–3 behave like the other rooms
(`api.wrong()`), and the stage-3 keypad and stage-4 numbers take the
keyboard.

**Build steps:**
1. Replace `js/puzzles/ritual.js` with a forge puzzle module (say
   `js/puzzles/forge.js`), using the same puzzle API the other rooms use
   (`api.load/save/solve/wrong/sfx`; see `js/puzzles/kashyyyk.js`). Save
   progress per stage so a reload resumes at the right stage.
2. `js/rooms.js`: room 6 entry (id, name e.g. "The Forge", caption,
   hotspots; keep `needsAll: true`), the Jedi Student as a hotspot.
3. `js/scenes.js`: replace the séance scene `SCENES.ritual` with the forge
   control chamber (dark hull, dead consoles, a ring of seats; keep it
   simple like the other scenes; the Korriban `jediFigure` can be reused).
4. `css/styles.css`: drop the `curse-*` rules; add what the stages need in
   the game's own style (Oxanium/News Cycle, red-orange-yellow edges).
5. `js/game.js` `finish()`: rewrite the escaped ending (no Cousin Itt or
   Morticia): the forge wakes, "something heavy rolls out of the dark", the
   Jedi Student smiles. Keep the "trail goes cold" (time out) branch, reworded.
6. Old saves: if a save has room 6 progress in the old ritual format, reset
   just that room's puzzle state on load (see `retitle` in `state.js`).
7. Tests: `tests/playthrough.mjs` and `tests/dist-playthrough.mjs` room 6
   sections (around lines 204 and 160) and their "Cousin Itt is back" check;
   add edge cases to `tests/edges.mjs` (wrong star order, the 1552 / 1055
   lies, light and neutral thoughts doing nothing).
8. `docs/SOLUTIONS.md` room 6, README room table, then retake the README
   screenshots in `docs/screenshots/` (still the Addams version).
9. When it's in: delete `docs/forge-wireframe.html` and
   `docs/settler-prototype.html` only after asking the user.

The room is the last 5–10 minutes of a 45-minute run: keep every stage tight.

## Waiting on the user

Nothing for the forge. Older questions, still unanswered:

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
- "Use the Force (hint)" button; meditating-figure hint counters (`hintIcons()` in `ui.js`).
- Items are "Coordinates — X" (user's pick); tray label "Coordinates"; the
  reward text says "pillar" / "sphere of light" instead of Star Map.
- Old saves get their journal titles renamed on load (`retitle` in `state.js`).

## Forge design history (how we got here; the build plan is at the top)

Wireframe: `docs/forge-wireframe.html` (open it at
localhost:8080/docs/forge-wireframe.html; it doesn't touch the save). The
five routes meet at a dormant forge that hasn't made anything in ages. No new
world. Waking it is the shutdown in reverse (foundries → battery → star),
and each stage uses a lesson from an earlier world (a meta-puzzle). Each
finished stage lights its section of the forge. In-game it's "the forge",
not its name from the original game.

1. **Solar draw** (all five coordinates; Manaan has no lesson of its own,
   user OK): the old star puzzle. Coordinates in collected order must
   follow the star's one-stroke line. **Any starting point, either
   direction** (user, 2026-12-16).
2. **Battery** (Dantooine, life/death worlds): six empty, person-sized pods
   tagged with world types; connect the three life worlds.
3. **Foundry I** (Tatooine, "some things destroy each other"): **OPEN. The
   user doesn't like the parts-sorting version in the wireframe.** Design a
   new one: offer options first. It could use the light/neutral/dark idea.
4. **Foundry II** (Kashyyyk, "answer as the pattern would"): strip the
   derelict hulls (forty days) or the colony's shelters (ten days); the cruel
   one is right.
5. **Command seat** (Korriban, "room for one more"): five seats of dust and
   bones, one empty; put yourself in it. Then three controls: **light (seal
   it), neutral (leave it), dark (wake it)**. Light and neutral do nothing
   and cost nothing; only dark starts the forge (user's idea: the game lets
   you pick light, neutral or dark throughout).

**User feedback 2026-12-16 (late), not settled yet:**
- "Wake it" doesn't sound dark side. Reword the three controls as echoes of
  the two codes, in our own words, never quoted. Offered: light "Peace. Let
  it sleep." / neutral "Walk away." / dark "Through passion, strength. Wake
  it." Or one word each: "Peace" / "Leave" / "Power".
- Neither foundry tickles the user. Ideas offered, none picked:
  (a) One foundry, not two: the room gets shorter. Its dormant foreman droid
  paces in a circle like the Dantooine droid and only takes orders from
  someone who answers like the pattern.
  (b) Foundry as a mines callback (Tatooine): arm charges on a furnace grid
  so the blasts light it without two charges setting each other off.
  (c) Drop the foundries. The droids roll out on their own in the ending,
  and the room is star → battery → seat.

**Round 2 (user):** code-echo wording felt silly. Wanted: it's a
Force-sensitive place, so the seat should go by what you *think or feel*,
not buttons. Offered: you reach out and the forge listens; pick the thought
in your head: "This should never wake again." (light) / "It isn't mine to
decide." (neutral) / "Imagine what I could build with it." (dark: ambition,
no lightning). More foundry ideas offered, none picked:
  (d) Manaan callback: steer a half-built droid along a jammed conveyor grid
  (gives Manaan a role after all).
  (e) Korriban's statues held a sceptre, sword, mask, hull plate and half a
  crown: the foundry's blueprint asks for parts shaped like those.
  (f) Force echoes of the builders' workers on the foundry floor: put the
  fragments in order to learn the start-up sequence.
  (g) The Kashyyyk hologram returns as the foundry's overseer and asks for
  the line you already gave it.

**Round 3: the seat is DECIDED (user, 2026-12-16).** A conversation with the
Jedi Student in the chamber, like a dialogue scene in the original game (keep
the wording ours). You sit in the empty seat and nothing happens. The
dialogue choices are your thoughts:
- "This should never wake again." (light)
- "It isn't mine to decide." (neutral)
- "Imagine what I could build with it." (dark; user loves this line)

Pick the dark one and the forge wakes at once. Pick another and nothing
happens: the Jedi Student answers, and that choice disappears. Then choose
from the two left, and so on, until the dark one is the only line left. No
time penalty. Draft replies, to show the user:
- after light: "Then why did you sit down?"
- after neutral: "Whose, then? There's nobody else here."

(The foundry stage was later settled as the Murdered Settler, below. The
wireframe's stage 4 now has this dialogue.)

**Round 4 (user, 2026-12-16): Force ghosts as life force (direction picked,
details open).** The user likes Force ghosts / echoes of the builders'
workers as the forge's fuel, carrying Kashyyyk's lesson (use the lesser to
serve your rule) into a practical, no-alternative situation. "Push the
ghosts into the batteries" is too direct. Proposal offered, to confirm:
- Merge battery and foundry into one stage. The gauge shows the forge is
  short; the star and the cells are spent; nothing else in the room gives
  power.
- The echoes drift over the floor saying fragments (idea f): put them in
  order and the story comes out: they were the workers, sent into the pods
  "for one shift", and the forge ran on them. Nobody tells you what to do.
- The shortfall is a number the player already knows: Kashyyyk's famine
  answer, 10 ("rations for the sick"). Ten echoes, ten empty pods. The
  player works out the cruel arithmetic alone, as the pattern taught.
- Room would then be: star → echoes/battery → seat dialogue. Shorter, and
  every stage has a lesson.

**Round 5 (user): "10" is a stretch.** Use the Kashyyyk prisoner's-dilemma
table instead (silent/silent 1/1, silent/talks 5/0, talks/silent 0/5,
talks/talks 2/2). Proposal offered, to confirm:
- The echoes are prisoners, held in pairs. Each says one fragment about
  what they did ("I kept quiet. I thought he would too.", "I told them
  everything, the first night.") and names their partner.
- Pair them, read each pair off the table: that's how many years each one
  was kept in a pod, feeding the forge. The pods are numbered with years
  (0, 1, 2, 5). Put each echo back in its pod and the gauge fills.
- The "0" pods are the ones who talked first and walked free: the forge ran
  on the ones who trusted. Kashyyyk's lesson made concrete.

**Round 6: echo puzzle CLARIFIED by the user (2026-12-16). This supersedes
the round 5 pairing idea.**
- Prisoner echoes have escaped their pods. The pods are laid out exactly
  like the Kashyyyk prisoner's-dilemma matrix (2×2: silent/silent 1/1,
  silent/talks 5/0, talks/silent 0/5, talks/talks 2/2).
- Each echo gives hints about who they should be next to, and testimony
  ("Julie said she saw #1…"). The player has to realise the placement
  follows the matrix layout, then use the stories to put each echo in its
  pod. A logic/deduction puzzle.
- Flavour it like an investigation of a murder among settlers, as in the
  original game's Dantooine side quest: conflicting witnesses, someone lying,
  a recording that settles it. Echo its memorable *beats* in our own words,
  with no names or lines lifted from the game.
- Next: write the echoes (how many? 4 pods, maybe 4 to 8 echoes), their lines
  and a unique solution; show the user before wireframing.

**Prototype built (2026-12-16): `docs/settler-prototype.html`, "The Murdered
Settler", replacing both foundries.** Four two-berth pods laid out as the
Kashyyyk table with no headings; eight echoes (four pairs); the foreman Ardo
Venn dead by the vats. Sefa and Brask both claim silence; a cargo droid's log
shows Brask killed Venn and named Sefa; Mira's "two above us" puts her pair
under the 1/1 pod. Solution and reasoning are in the page's notes.

**Revised (user, 2026-12-16):** no placing echoes and no testimony left on
screen. Echoes wander with only a work tag; click one to hear it say its
name and its line, which fade after a few seconds (the droid's log too).
Players need pen and paper. The answer is a start-up code on a keypad: the
tag in each pod's first berth (the one questioned first), top row first.

**Revised again (user): "numbers can't fly".** The echoes wear glowing work
patches, a coloured shape each (shapes alone are unique, for colour-blind
players), and the keypad has the eight patches instead of digits. Code:
**blue circle, yellow star, purple diamond, orange hexagon** (Tilla, Sefa,
Dace, Juna). Brask is the red triangle (Oren's line and the droid's log name
him by it). The user's other idea, Aurebesh letters, would need a font file
from outside the project (the fan fonts' licences vary); not done.

**Revised a third time (user): numeric code, like Kashyyyk; fix weak spots;
the clicked echo comes to the centre front.** The console says its berth
records are lost and shows four patches, one from each pod (green square,
red triangle, white crescent, teal cross); players key in the years each was
held on a Kashyyyk-style keypad (keyboard works too). **Code 1052.** This
dropped the "first berth = questioned first" leap and Mira's spatial clue.
The murder now matters more: Brask lies about Sefa *and* about Kel, so
believing him gives 1552 or 1055. Juna's "two years" anchors the numbers as
years.

**Joined to the forge wireframe (user approved the prototype, 2026-12-16).**
`docs/forge-wireframe.html` now runs star → battery → **foundry floor (the
Settler stage)** → command seat; Foundry I and II are gone. The standalone
`docs/settler-prototype.html` stays as the stage's full notes. The command
seat in the wireframe still has the old three buttons, not the decided
Jedi Student dialogue (round 3).

**Simplified (user, 2026-12-16): seven echoes.** Sefa's ghost is gone; her
body (skull, yellow star patch) lies in the 5 berth of the 5|0 pod. That berth
shows the star kept quiet, so Brask ("my partner sold me out, the one with
the yellow star") is lying and served 0. The droid's log now says "Ask the
yellow star". Hint 3 points at the body. Code still **1052**. Only the
wireframe has this; `settler-prototype.html` is still the eight-echo version
(update it or mark it superseded).

**Done (2026-12-16):** `settler-prototype.html` now carries a "Superseded"
banner pointing at the wireframe (kept for its eight-echo notes and
reasoning). The wireframe's stage 4 is the Jedi Student dialogue.

**Seat dialogue DECIDED (user, 2026-12-16), in the wireframe as written.**
It follows Alek's own fall, from afraid to tempting. Each beat is inspired by
a line of Malak's the user picked (sealed archway on Dantooine, "a taste of
the dark side", "this is survival" from KOTOR II, the scales/balance line);
our own words, none quoted. The empty seat is the front one, facing the
console.
- Before you sit, he hangs back: "Whoever shut this place down meant it to
  stay shut. If you sit there, I don't think either of us walks out the same."
- You sit: *You sit at the front console. Deep below you, something huge hums
  once, then goes quiet.* He: "Did you feel that? That was it barely stirring."
- Thoughts, numbered (click or press 1–3): light "This should never wake
  again." → "Sleep doesn't keep it safe. Someone will find it. Better it's
  us." · neutral "It isn't mine to decide." → "Nothing's decided. It's
  balanced on a point, and you're the only weight in the room." Answered
  thoughts disappear, no penalty.
- Dark "Imagine what I could build with it." → the forge wakes; he says
  nothing, just smiles (ending below).
(This replaces the round 3 draft replies.)

**Settled (user, 2026-12-16):** the body stays; the seven-echo stage is
approved as is. Build steps are at the top of this file.

Ending: light runs along the hull, "something heavy rolls out of the dark.
Then another. It does not stop." The Jedi Student just smiles. (User:
"It knows you" didn't make sense; it's gone.)

(Build steps: top of this file.)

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
- Malak (the Jedi student on Korriban, `jediFigure` in `js/art/korriban.js`): head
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

## Intro and Korriban naming (done)

- **Intro story** (`STORY` in `js/rooms.js`): the second and third lines are
  now a vision of what hasn't happened yet: a Jedi woman fighting at your
  side on a world of sand, and a face you know and cannot place, walking
  ahead (user's pick of two drafts, 2026-12-16). The title-screen blurb is
  unchanged.
- **Korriban:** the companion's hotspot is "Jedi Student" (was "The Jedi"),
  and the room text calls him "the Jedi student".

## Hint icon and labels (done)

- The hint counters are a seated, meditating figure in a blue glow
  (`hintIcons()` / `HINT_ICON` in `ui.js`, `.hint-icon` CSS, `#hints` and
  `#gm-hints`). They're "hints" everywhere now, not medpacs; the button reads
  "Use the Force (hint)".
