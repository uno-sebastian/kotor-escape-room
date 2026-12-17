# Solutions

**Spoilers.** These are the answers for every room, taken from the code. If a
puzzle changes, update this file too (`js/puzzles/*.js`, each room's last hint).

## 1. Dantooine: the two consoles

Either console first. One wrong answer resets both.

- **Left console (life):** Grassland, Oceanic, Arboreal.
- **Right console (death):** Barren, Desert, Volcanic.

## 2. Tatooine: out of the tunnel

You take one other per trip. Never leave the hatchling alone with the tech or
the cub.

1. Hatchling out.
2. Back alone.
3. Tech out.
4. Hatchling back in.
5. Cub out.
6. Back alone.
7. Hatchling out.

## 3. Kashyyyk: the hologram's questions

Answer as the pattern would, on the keypad:

1. Captured, years you serve: **2**
2. The broken code, the day the fleet leaves: **7**
3. Famine, rations for the sick: **10**

## 4. Manaan: the rift

Either route solves it. Arrow keys or WASD work too.

- **Short line:** fire the stun pulse (it shows up after the first hint), then
  **Up, Right, Up**.
- **Long way, no pulse:** **Right, Up, Right, Down, Right, Down, Left, Up.**

## 5. Korriban: the tomb seal

Drag the statues onto the pyramid. The bottom middle plinth stays **empty**.

```
               Marka Ragnos (sceptre)
  Ajunta Pall (sword)      Tulak Hord (mask)
Naga Sadow (hull plate) · (empty) · Ludo Kressh (half a crown)
```

To remember it: the one who ruled a hundred years is on top. The first Dark
Lord sits below him on the left and the masked conqueror on the right. The two
who fought over Ragnos's crown take the two ends of the base, Sadow (who
sailed to war) on the left and Kressh on the right.

## 6. The Forge

Three stages, each saved as you go, then a dialogue. Hints follow the stage you're on.

1. **Solar draw.** Lay the coordinates on the star in the order collected
   (Dantooine, Tatooine, Kashyyyk, Manaan, Korriban), each one a stroke of the
   star (the sun's long rays) on from the last. Any starting point, either
   direction. From the top: Dantooine top, Tatooine lower right, Kashyyyk upper left, Manaan upper
   right, Korriban lower left.
2. **Battery.** Connect Grassland, Oceanic and Arboreal (the life worlds).
3. **Foundry floor: code 1052.** The pods are the Kashyyyk table
   (1|1, 5|0, 0|5, 2|2). Green square (Oren) **1**: he and Tilla both kept
   quiet. Red triangle (Brask) **0**: he killed Venn. Sefa's body (yellow star)
   lies in the 5 berth of the 5|0 pod, so she kept quiet and Brask talked; the
   droid's log has him blaming her. White crescent (Mira) **5**: silent while
   Dace talked. Teal cross (Kel) **2**: he and Juna named each other.
   Believing Brask gives 1552 (Sefa talked) or 1055 (Kel kept quiet).
4. **The seat dialogue** (not a stage: the puzzle closes, the station powers
   up, and the scene plays over the room). Take the empty seat (reply 1).
   Light (1) and neutral (2) get an answer and stay in the list, faded, at no
   cost (they can be picked again). "Imagine what I could build with it." (3)
   wakes the forge. Click, Enter or Space skips
   a wait; 1–3 pick a reply.
