# Next steps

Updated 2026-12-17. Next: feedback round 5 below. **Room 6, the forge, is built** (the reskin is now
complete: no Addams left in the game). Everything up to `91d44c0` is pushed;
the forge design commits and the build after it are not. After each step:
`npm run build`, `npm test`, check it in the browser, and commit. Don't push
without asking.

Before any browser check, back up the whole `kotor-escape-run-v1` save
(localStorage on localhost:8080) right then, and restore exactly that copy
afterwards. The save changes between sessions because the game gets played.
The local server caches hard: after editing, fetch changed files with
`{cache: 'reload'}` (including `/`) before reloading the page.

Answers for every room: `docs/SOLUTIONS.md`. Keep it up to date when a
puzzle changes.

## NEXT: feedback round 5 (user, 2026-12-17), not started

Do these in order; build, test, browser-check (save backup!) and commit after
each. Ask the user where marked.

1. **Last scene: remove the player's icon.** User: "let's remove the player's
   icon for the player in the last scene". Most likely the "You" token you click
   onto the seat in forge stage 4 (`.forge-you` in `js/puzzles/forge.js`); with
   item 6 below the seat-clicking step probably goes anyway. If unsure what
   "icon" means, ask.
2. **Intro line 1 is too sure** (`STORY` in `js/rooms.js`). "The Jedi Council
   has sent you down into a ruin…" contradicts the Jedi Student later expecting
   the Council to expel you both. Make it vaguer: no Council sending you.
3. **Intro line 3 is too sure.** "Whatever the builders left down here…": we
   don't know builders made it, only that it is very old. Remove the certainty.
   Also check other text for "the builders" said as fact (Kashyyyk intro,
   title blurb "what its builders knew", Dantooine terminal).
4. **Tatooine reward text** (`ROOMS[1].reward.text`): replace with the user's
   words exactly: "Out on the sand, the Czerka tech springs an electric trap.
   Sparks arc everywhere, detonating the mines behind you in a deafening chain
   of explosions. In the confusion, you lose track of the tech. Through the
   dust, the krayt dragon waddles away, looking considerably fuller than
   before." (The old text started "The roof comes down behind you…"; the user
   gave the new one as the whole replacement.)
5. **Forge stage 1, the star: no pentagram/witch look.** Keep the star
   pattern (it's a star forge), but draw it as a sun with small anchor points
   (collector nodes) instead of a circle-and-pentagram. **Show the planet names**
   on the coordinate tokens (and on placed points) so "Solar draw" is
   understandable; keep them recognisable.
6. **Forge: the seat becomes a cutscene dialogue.** When the first three
   stages are done, the puzzle is done: close it. Then the room scene shows the
   station powering up (animation in the background), a pause, and then a
   KOTOR-style dialogue with the Jedi Student (Malak) over the scene:
   - Layout like the user's KOTOR screenshot: the speaker's line in teal at
     the top, the speaker framed in the middle, numbered replies in teal at the
     bottom (click or press 1–3). Keep the existing lines from stage 4 (hang
     back, "barely stirring", light/neutral replies, dark wakes it, he smiles)
     unless the user says otherwise.
   - Show the Jedi Student (`jediFigure` from `js/art/korriban.js`) when he
     speaks, and **you** when you choose: a hooded figure in a mask so gender
     and race are hidden, a light-side look: white hood and robes, a plain
     brown face mask, brown leather chest armour and belt (the user's reference
     is Revan's robe; draw our own simple SVG in the game's style, not a copy).
   - Dark choice → ending as now. Light/neutral: no penalty, line disappears.
   - Probably drop the seat-ring stage (STAGES becomes 3) and its hints; update
     tests, SOLUTIONS.md, README row. Old saves with `done: 3` should go
     straight to the dialogue.
7. **Testing cheat:** typing "kotor is the best" (anywhere in the game, no
   input field needed) turns on a test mode: every room seal can be clicked
   (pick any level; grant the coordinates needed so the forge opens), hints
   cost no time and no hint count, unlimited. Show a small "test mode" badge.
   Not saved into normal runs, or at least clearly flagged; add an edge test.

## Room 6 build (done 2026-12-16)

Ported from `docs/forge-wireframe.html` as decided, star → battery → foundry
floor → command seat.
- `js/puzzles/forge.js` (replaces `ritual.js`): all four stages in one
  overlay, with the schematic strip on top (lit stages can be looked at
  again). Progress saved per stage (`done`, `onStar`, `pods`, `gone`,
  `seated`). Stage 3's keypad reuses the Kashyyyk keypad style; the keyboard
  works for the code and for the numbered thoughts.
- Hints follow the stage you're on: a puzzle may give `hintScope(saved)` and
  `hintsFor(saved)` (`takeHint` in `game.js`). Stage 3's four wireframe hints
  became two tiers plus the answer (1052), like every other room.
- `js/art/forge.js`: the control chamber (dark hull, dead console, six seats,
  the front one empty, the Jedi Student at the edge). Four conduits on the
  hull light up as stages come online.
- Room id is `forge`; old saves in `ritual` move there with that room's
  progress dropped (`fromRitual` in `state.js`).
- Ending: "The forge wakes", the wireframe's text; the time-out text reworded.
- Tests: both playthroughs and `edges.mjs` cover the room (wrong star, extra
  pod, 1552 / 1055, light and neutral doing nothing, resume, old saves).
- README table + screenshots (`title.jpg`, `forge.jpg`; `room1.jpg` was the
  Addams gallery and is gone), SOLUTIONS.md room 6.

**Design pages deleted** (user, 2026-12-16): `docs/forge-wireframe.html` and
`docs/settler-prototype.html` are gone; they are still in git at `3b1614e` if needed. Mentions of them below are history.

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

## Forge design history (how we got here; built as above)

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
approved as is.

Ending: light runs along the hull, "something heavy rolls out of the dark.
Then another. It does not stop." The Jedi Student just smiles. (User:
"It knows you" didn't make sense; it's gone.)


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
