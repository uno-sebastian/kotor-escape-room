# Room 2 — Tatooine: Out Before the Roof Comes Down

Room 2 replaces Pugsley's Laboratory. It follows Dantooine, whose reward clue
already points here ("a world of twin suns and endless sand… the Sand People
take what they want"), and it leads on to Kashyyyk in room 3.

## The story

You have just read the second Star Map, in a Rakatan chamber under the Dune
Sea. Reading it, or a Czerka trap going off, starts a cave-in. Three others are
in the chamber with you:

- **A Czerka tech** (she). She came for the hatchling: Czerka pays well for
  anything krayt.
- **A baby krayt dragon.** It woke up in the chamber, and you were the first
  thing it saw. It has imprinted on you and follows you anywhere.
- **A bantha cub.** It wandered in from the Sand People's herd and is lost.

One safe path runs through the rockfall to the desert outside. It is lined with
Czerka proximity mines, and only you can read it. It holds long enough for you
and **one** other per trip, then the dust starts falling again. Get all three
out to the sand before the chamber seals.

## The rules

1. Only you can lead someone through the tunnel. Nobody moves without you,
   because only you know the safe path past the mines.
2. Each trip through is you alone, or you and one passenger.
3. Anyone left without you, on either side, does what they are waiting to do.
   Everyone is waiting for the next one down the chain:
   - **The tech waits for the hatchling.** She wants to catch it.
   - **The hatchling waits for the cub.** It wants to eat it.
   - **The cub waits for its herd.** Left alone, it bleats for the Sand
     People's banthas. That is why the tech will never touch it: she knows the
     Sand People would come for her.
4. While you are standing with them, nobody does anything.

## Every combination

What happens to any group left without you:

| Left without you | Result | Why |
|---|---|---|
| Nobody | Safe | — |
| Tech alone | Safe | She waits for the hatchling, which isn't there. |
| Hatchling alone | Safe | It waits for the cub, which isn't there. |
| Cub alone | Safe | It bleats for its herd. |
| Tech + cub | Safe | She won't touch it: its bleating would bring the Sand People. |
| **Tech + hatchling** | **Fail** | She nets the hatchling. The struggle sets off the Czerka mines and the tunnel comes down, trapping you. |
| **Hatchling + cub** | **Fail** | The hatchling eats the cub. |
| **All three** | **Fail** | The hatchling lunges for the cub, the tech nets it mid-lunge, and the mines go off. |

The hatchling is in every failing group. That is why it has to make the first
trip and the last.

All three together can only happen if you walk out alone at the very start.

## Solutions

There are exactly two shortest solutions, seven trips each. The game must
accept both, and any longer route that never breaks a rule.

**Solution A (tech second)**

| # | Trip | Inside after | Outside after |
|---|---|---|---|
| 1 | Take the hatchling out | Tech, cub | You, hatchling |
| 2 | Go back in alone | You, tech, cub | Hatchling |
| 3 | Take the tech out | Cub | You, tech, hatchling |
| 4 | Take the hatchling back in | You, hatchling, cub | Tech |
| 5 | Take the cub out | Hatchling | You, tech, cub |
| 6 | Go back in alone | You, hatchling | Tech, cub |
| 7 | Take the hatchling out | — | Everyone |

**Solution B (cub second):** the same, with the tech and the cub swapped on
trips 3 and 5.

Trip 4 is the turn the puzzle hinges on: bringing someone back *in*. The
hatchling goes back willingly because it follows you everywhere. Nothing
special happens on trip 4, so the game never hints at it.

## How it plays

The overlay shows the chamber in two halves: **Inside** on the left and
**Outside** on the right, with the tunnel between them.

- Each half shows who is standing there. You are shown on the side you are on.
- Click someone on your side to pick them as your passenger, and click again
  to unpick them. Only one can be picked.
- A button, **"Go through the tunnel"**, takes you (and your passenger, if any)
  to the other side.
- After every trip the game checks the side you just left. If that group
  fails, the fail message plays, the room shakes (`api.wrong()`, as on
  Dantooine), and everyone goes back inside to start again.
- A trip counter is shown for flavour, with no limit.
- When all three are outside, the success line plays and the room is solved
  (`api.solve()`).
- The state is saved through `api.save()` / `api.load()` as on Dantooine: who
  is on which side, where you are, and the trip count. It survives a reload.

## Text

**Room name:** Tatooine — The Dune Sea

**Room caption**
> The Star Map chamber under the Dune Sea. The map has given up its route. Now
> the ceiling is giving up too.

**Overlay title:** Out Before the Roof Comes Down

**Brief (top of the overlay)**
> One safe path through the rockfall, past the Czerka mines, and only you can
> read it. It holds for you and one other, then the dust starts falling again.
> Get everyone out to the sand.

**Rules box (shown under the brief)**
> - The tunnel takes you and one other at a time.
> - Leave the tech alone with the hatchling, and she'll net it. The mines won't like that.
> - Leave the hatchling alone with the cub, and the cub is lunch.
> - The tech won't touch the cub. Its bleating would bring the Sand People.

**Things to click in the room**
- *The Czerka tech:* "Clipboard, capture net, and the look of someone already
  spending the bonus. She keeps glancing at the hatchling, and keeps well away
  from the cub."
- *The baby krayt dragon:* "About the size of a large dog and twice as
  bad-tempered. It hasn't let you out of its sight since it woke up, and it
  hasn't taken its eyes off the cub either."
- *The bantha cub:* "Shaggy, lost, and mostly made of knees. Every so often it
  lets out a long, mournful bleat for a herd that isn't here."
- *The tunnel:* "One safe path through the rockfall, picked out between the
  mines. It holds long enough for you and one other."

**Fail messages** (each ends with everyone back inside)
- *Tech + hatchling:* "A net snaps out, a very small, very angry roar answers
  it, and something in the tunnel wall clicks. The mines go off. When the dust
  clears, the way out is gone. Start again."
- *Hatchling + cub:* "You come back to a lot of dust, one very full hatchling
  and no cub. Start again."
- *All three:* "The hatchling goes for the cub, the tech's net goes for the
  hatchling, and the mines go for everyone. Start again."

**Lines on particular trips**
- First time the hatchling is taken back in: *The tech, from outside:*
  "You're taking it *back* in there?"
- First time the cub is left alone: "The cub plants its feet and bleats
  for its herd. The tech flinches at the sound."

**Success**
> The last of you scrambles out onto the sand, and the chamber roars shut
> behind you.

**Hints** (three, in order; the last gives the answer, as on Dantooine)
1. "The trouble always comes down to one of them. Which one can't be left with
   *either* of the others?"
2. "The hatchling has to make the first trip out, and the last. And nobody said
   every trip has to end outside."
3. "Hatchling out. Back alone. Tech out. Hatchling back in. Cub out. Back
   alone. Hatchling out."

**Reward**
- *Title:* The Chamber Seals
- *Text:* "The roof comes down behind you, and the ruin is sealed for good. No
  one will raid it again. Out on the sand, the Czerka tech finally springs her
  net. The hatchling snatches her pearl necklace, swallows it whole, tears
  straight through the net and trots off into a dune cave to grow up.
  Somewhere inside it, a krayt pearl has just begun."
- *Clue (to room 3, Kashyyyk):* "The second route on the map leads to a world
  of giant trees, where the ground is a long way down and the people who live
  in the branches are not free. Czerka has been there too."

## Art

In the plain, flat style of the Dantooine room: a few flat shapes each, two or
three tones, a dark outline, no fine detail. Original drawings only, nothing
traced or copied from the game.

**Room scene (`SCENES.tatooine`)**
- Sky: a pale, hot gradient, with two suns as flat circles.
- Flat dune shapes in two sand tones.
- The cave mouth: a dark arch in a sandstone rock face, with fallen rocks.
- The three characters standing near the cave mouth, small and plain.
- The room title on the rock face, like "DANTOOINE · THE RUINS".

**Characters (new shapes, `js/art/tatooine.js`)**
- *Czerka tech:* simple figure, flat jumpsuit, a net over one shoulder.
- *Baby krayt dragon:* low, four legs, a long tail, a row of back ridges.
- *Bantha cub:* round shaggy body, short legs, two curled horn nubs.
- *You:* a plain figure, shown on whichever side you are on.

**Overlay**
- Two panels side by side, Inside (dark stone) and Outside (sand), with a
  narrow tunnel between them.
- The same character shapes, smaller, as buttons in each panel. A picked
  passenger gets a highlight ring.

## Item

The room's reward item changes from `elixir` to **`map_tatooine`**: the second
Star Map piece, shown like `map_dantooine`.

## Files to change

- `js/puzzles/tatooine.js` (new): the puzzle, replacing `js/puzzles/lab.js`.
- `js/art/tatooine.js` (new): the characters and scene shapes.
- `js/rooms.js`: the room-2 entry becomes `tatooine`: name, scene, puzzle,
  item, caption, hotspots and reward from this plan.
- `js/scenes.js`: add `SCENES.tatooine` and remove `SCENES.lab`.
- `js/items.js`: add `map_tatooine` and replace `elixir` in `ITEM_ORDER`.
- `js/puzzles/lab.js`: delete once nothing imports it.
- `tests/playthrough.mjs`, `tests/dist-playthrough.mjs`: room 2 plays
  solution A. Add a check that solution B also solves the room.
- `tests/edges.mjs`: replace the `lab` state check. Add checks that each
  failing group resets the room, that tech + cub is safe, and that a reload
  keeps who is where.
- `README.md`: the room table and the room-2 description.
- `dist/index.html`: rebuild with `npm run build`.

## Done when

- Room 2 is Tatooine, both solutions solve it, and every failing group resets
  it with its own message.
- The art matches the plain Dantooine style.
- `npm test` passes and `dist` is rebuilt.
