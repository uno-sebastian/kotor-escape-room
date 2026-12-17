/** The worlds, one by one. They unlock in order; the last room needs all five sets of coordinates. */

import { SCENES } from './scenes.js';
import dantooine from './puzzles/dantooine.js';
import tatooine from './puzzles/tatooine.js';
import kashyyyk from './puzzles/kashyyyk.js';
import manaan from './puzzles/manaan.js';
import korriban, { jediDatapad } from './puzzles/korriban.js';
import forge from './puzzles/forge.js';

export const STORY = [
  'Dantooine. Under the hills there is a ruin that has been sealed for longer than anyone can remember. Somehow, you have found your way down into it.',
  'At the sealed door the Force shows you something that has not happened yet: a Jedi woman fighting at your side on a world of sand, and walking ahead of you, a face you know and cannot place.',
  'Nobody knows who made this place, only that it is very, very old. Whatever is down here points somewhere else. Follow it, world by world, and find out where that face is leading you.',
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
      title: 'The Pillar Opens',
      text: 'The floor splits along a seam you had not seen. A tall stone pillar rises out of it and opens like a flower, and inside, a slow-turning sphere of light, full of points like stars. Most of them are dark. One route glows.',
      clue: 'The lit route points to a world of twin suns and endless sand, where water is worth more than credits and the Sand People take what they want.',
    },
  },
  {
    id: 'tatooine',
    name: 'Tatooine — The Dune Sea',
    scene: SCENES.tatooine,
    puzzle: tatooine,
    item: 'map_tatooine',
    blastOnSolve: true,   // the mines go off in the tunnel: the bookend to the cave-in
    rewardDelay: 2400,
    intro: 'The pillar has given you its coordinates, but Czerka’s mines just brought the ruin down around you. There are more of them in the tunnel out.',
    caption: 'The pillar chamber under the Dune Sea. The pillar has given up its route. Now the ceiling is giving up too.',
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
      text: 'The hologram flickers out. Panels along the dome slide back one after another, and inside, a third pillar of light turns slowly in the dark. For a moment, the whole clearing feels familiar.',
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
      text: 'The dock clamps on with a long groan. Behind the hatch the air is dry and cold, and a fourth pillar of light is turning slowly in the dark, as if it had been waiting for you.',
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
    caption: 'A dead valley of tombs at dusk. The Sith buried their lords here, and nobody has ever been sure they stayed buried. The Jedi student with you hasn’t stopped smiling since you landed.',
    hotspots: [
      { x: 39, y: 30, w: 22, h: 25, label: 'The tomb seal', action: 'puzzle' },
      { x: 38, y: 66, w: 10, h: 30, label: 'Jedi Student', action: 'panel', panel: jediDatapad },
      { x: 2, y: 34, w: 30, h: 50, label: 'The giant statues', action: 'flavour',
        text: 'Lords nobody remembers, worn down by the wind until they are barely people any more. They still line both sides of the road to the tomb, facing each other across it.' },
    ],
    reward: {
      title: 'The Tomb Opens',
      text: 'The seal splits down the middle and the door grinds back into the cliff. Past five stone lords and one empty plinth, the fifth pillar of light is turning in the dark. The Jedi student goes in first.',
      clue: 'Five pillars, five routes, and every one of them ends at the same point that no chart has ever shown. Lay them on the star.',
    },
  },
  {
    id: 'forge',
    name: 'The Forge — Control Chamber',
    scene: SCENES.forge,
    puzzle: forge,
    caption: 'All five routes meet here, at a forge that has not made anything in ages. The hull is dark, the consoles are dead, and someone left a ring of seats around them.',
    needsAll: true,
    hotspots: [
      { x: 34, y: 44, w: 32, h: 36, label: 'The dead consoles', action: 'puzzle' },
      { x: 79, y: 57, w: 10, h: 31, label: 'Jedi Student', action: 'flavour',
        text: 'He walks the edge of the chamber and touches nothing. “Five routes, and every one ends here. Somebody wanted it found, and somebody else wanted it lost.” He looks at the seats for a long time.' },
    ],
  },
];

export const roomById = (id) => ROOMS.find((r) => r.id === id);
export const roomIndex = (id) => ROOMS.findIndex((r) => r.id === id);
