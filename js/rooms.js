/** The mansion, room by room. Rooms unlock in order; the parlour needs all five offerings. */

import { SCENES } from './scenes.js';
import dantooine from './puzzles/dantooine.js';
import tatooine from './puzzles/tatooine.js';
import kashyyyk from './puzzles/kashyyyk.js';
import manaan from './puzzles/manaan.js';
import korriban from './puzzles/korriban.js';
import ritual from './puzzles/ritual.js';

export const STORY = [
  'Cousin Itt went to answer the door at half past eight and has not been seen since. Neither has the door.',
  'Grandmama says he is caught between two dimensions, which is no excuse for the state of the hallway.',
  'Five offerings. Five lines of the Ancestral Curse. Bring them to the parlour floor and pull him back — before the house decides you would make better company.',
];

export const ROOMS = [
  {
    id: 'dantooine',
    name: 'Dantooine — The Ancient Ruins',
    scene: SCENES.dantooine,
    puzzle: dantooine,
    item: 'map_dantooine',
    rewardDelay: 1600, // long enough to see the floor channels light up
    caption: 'A chamber under the hills that has been sealed for longer than anyone can say. Something down here still has power.',
    hotspots: [
      { x: 26, y: 42, w: 50, h: 30, label: 'Examine the consoles', action: 'puzzle' },
      { x: 80, y: 41, w: 14, h: 31, label: 'The droid', action: 'flavour',
        text: 'Spindly, scored, and older than anything on this planet has a right to be. It paces the same circle, over and over, and ignores you completely.' },
    ],
    reward: {
      title: 'The Star Map opens',
      text: 'The floor splits along a seam you had not seen. A tall stone pillar rises out of it and opens like a flower, and inside, a slow-turning map of the stars. Most of it is dark. One route glows.',
      clue: 'The lit route points to a world of twin suns and endless sand, where water is worth more than credits and the Sand People take what they want.',
    },
  },
  {
    id: 'tatooine',
    name: 'Tatooine — The Dune Sea',
    scene: SCENES.tatooine,
    puzzle: tatooine,
    item: 'map_tatooine',
    rewardDelay: 1200,
    intro: 'The Star Map is yours, but Czerka’s mines just brought the ruin down around you. There are more of them in the tunnel out.',
    caption: 'The Star Map chamber under the Dune Sea. The map has given up its route. Now the ceiling is giving up too.',
    hotspots: [
      { x: 28, y: 44, w: 15, h: 33, label: 'The tunnel', action: 'puzzle' },
      { x: 50, y: 56, w: 9, h: 22, label: 'The Czerka tech', action: 'flavour', who: 'tech',
        text: 'Clipboard, capture net, and the look of someone already spending the bonus. She keeps glancing at the hatchling, and keeps well away from the cub.' },
      { x: 59, y: 67, w: 16, h: 11, label: 'The baby krayt dragon', action: 'flavour', who: 'krayt',
        text: 'About the size of a large dog and twice as bad-tempered. It hasn’t let you out of its sight since it woke up, and it hasn’t taken its eyes off the cub either.' },
      { x: 79, y: 62, w: 11, h: 16, label: 'The bantha cub', action: 'flavour', who: 'cub',
        text: 'Shaggy, lost, and mostly made of knees. Every so often it lets out a long, mournful bleat for a herd that isn’t here.' },
    ],
    reward: {
      title: 'The Chamber Seals',
      text: 'The roof comes down behind you, and the ruin is sealed for good. No one will raid it again. Out on the sand, the Czerka tech finally springs her net. The hatchling snatches her pearl necklace, swallows it whole, tears straight through the net and trots off into a dune cave to grow up. Somewhere inside it, a krayt pearl has just begun.',
      clue: 'The second route on the map leads to a world of giant trees, where the ground is a long way down and the people who live in the branches are not free. Czerka has been there too.',
    },
  },
  {
    id: 'kashyyyk',
    name: 'Kashyyyk — The Shadowlands',
    scene: SCENES.kashyyyk,
    puzzle: kashyyyk,
    item: 'map_kashyyyk',
    rewardDelay: 500,
    caption: 'The forest floor, a long way under the Wookiee villages. Hardly any daylight gets down here, but the old machine in the clearing is still running.',
    hotspots: [
      { x: 18, y: 34, w: 47, h: 43, label: 'The hologram', action: 'puzzle' },
      { x: 61, y: 79, w: 29, h: 12, label: 'A dead Czerka surveyor', action: 'flavour',
        text: 'Czerka grey, a long time dead, half sunk in the grass. One hand still grips a datapad. The last entry reads: “The machine wants a mind it already knows. Not a good one. A winning one. I told it I’d save the city. The droids came.”' },
    ],
    reward: {
      title: 'The Machine Opens',
      text: 'The hologram flickers out. Panels along the dome slide back one after another, and inside, the third Star Map turns slowly in the dark. For a moment, the whole clearing feels familiar.',
      clue: 'The next route on the map leads to a world with no land at all, only ocean, where the Selkath keep the peace and something huge moves in the deep water.',
    },
  },
  {
    id: 'manaan',
    name: 'Manaan — The Rift',
    scene: SCENES.manaan,
    puzzle: manaan,
    item: 'map_manaan',
    rewardDelay: 500,
    caption: 'Hundreds of metres under Manaan’s endless ocean, the rift drops away into the dark. At the bottom, a Rakatan ruin with an old dock.',
    hotspots: [
      { x: 14, y: 28, w: 26, h: 20, label: 'Your submersible', action: 'puzzle' },
      { x: 38, y: 55, w: 18, h: 27, label: 'The sharks’ nest', action: 'flavour',
        text: 'A hollow rock arch, and firaxan sharks circling it, slow and patient. Every so often one turns and looks at the sub as if measuring it.' },
      { x: 57, y: 64, w: 7, h: 18, label: 'A Selkath survey beacon', action: 'flavour',
        text: 'Selkath markings, a slow yellow blink. It is counting the sharks and watching the ruin, and it would notice anything loud happening down here.' },
      { x: 64, y: 42, w: 26, h: 40, label: 'The Rakatan ruin', action: 'flavour',
        text: 'Older than the Selkath cities overhead. The dock ring on its side is still the right size for your sub, which is not a comforting thought.' },
    ],
    reward: {
      title: 'The Ruin Opens',
      text: 'The dock clamps on with a long groan. Behind the hatch the air is dry and cold, and the fourth Star Map is turning slowly in the dark, as if it had been waiting for you.',
      clue: 'The last route on the map leads to a dead red world of tombs, where the Sith buried their lords and their academy still trains new ones.',
    },
  },
  {
    id: 'korriban',
    name: 'Korriban — The Valley of the Dark Lords',
    scene: SCENES.korriban,
    puzzle: korriban,
    item: 'map_korriban',
    rewardDelay: 500,
    caption: 'A dead red valley of tombs. The Sith buried their lords here, and nobody has ever been sure they stayed buried. Malak hasn’t stopped smiling since you landed.',
    hotspots: [
      { x: 33, y: 20, w: 34, h: 66, label: 'The tomb seal', action: 'puzzle' },
      { x: 18, y: 61, w: 14, h: 30, label: 'Malak', action: 'flavour',
        text: 'Your oldest friend, datapad out, reading the walls faster than you can. “The Council never let us study this place, Revan. I can’t think why.”' },
      { x: 3, y: 42, w: 18, h: 22, label: 'The old tombs', action: 'flavour',
        text: 'Doors cut into the cliffs, most of them caved in. The ones still standing are scratched with names nobody says out loud any more.' },
    ],
    reward: {
      title: 'The Tomb Opens',
      text: 'The seal splits down the middle and the door grinds back into the cliff. Past five stone lords and one empty plinth, the fifth Star Map is turning in the dark. Malak goes in first.',
      clue: 'Five maps, five routes, and every one of them ends at the same point that no chart has ever shown. Lay them on the star.',
    },
  },
  {
    id: 'ritual',
    name: 'The Séance Parlour',
    scene: SCENES.ritual,
    puzzle: ritual,
    caption: 'A star in black tape, five candles, and a shape at the far end of the room that is politely waiting.',
    needsAll: true,
    hotspots: [
      { x: 30, y: 38, w: 40, h: 56, label: 'Begin the ritual', action: 'puzzle' },
      { x: 44, y: 10, w: 12, h: 26, label: 'Something in the corner', action: 'flavour',
        text: 'Hair, roughly your height, thin as a rumour. It raises what might be a hand.' },
    ],
  },
];

export const roomById = (id) => ROOMS.find((r) => r.id === id);
export const roomIndex = (id) => ROOMS.findIndex((r) => r.id === id);
