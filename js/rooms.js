/** The worlds, one by one. They unlock in order; the last room needs all five echoes. */

import { SCENES } from './scenes.js';
import dantooine from './puzzles/dantooine.js';
import tatooine from './puzzles/tatooine.js';
import kashyyyk from './puzzles/kashyyyk.js';
import manaan from './puzzles/manaan.js';
import korriban, { jediDatapad } from './puzzles/korriban.js';
import forge, { selkathDatapad } from './puzzles/forge.js';

export const STORY = [
  'Dantooine. Under the hills there is a ruin that has been sealed for longer than anyone can remember. Somehow, you have found your way down into it.',
  'At the sealed door the Force shows you something that has not happened yet: a Jedi woman fighting at your side on a world of sand, and walking ahead of you, a face you know and cannot place.',
  'Nobody knows who made this place, only that it is very, very old. Whatever is down here points somewhere else. Follow it, world by world, and find out where that face is leading you.',
];

export const ROOMS = [
  {
    id: 'dantooine',
    sound: 'ruins',   // the first and last rooms share one bed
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
      title: 'The Ruin Answers',
      text: 'The floor splits along a seam you had not seen. Something rises out of it, old and patient, and for a heartbeat it looks straight through you. Then you are somewhere else.',
      clue: 'The echo shows you a world of twin suns and endless sand, where water is worth more than credits and the Sand People take what they want.',
    },
  },
  {
    id: 'tatooine',
    sound: 'tatooine',
    name: 'Tatooine — The Dune Sea',
    scene: SCENES.tatooine,
    puzzle: tatooine,
    item: 'map_tatooine',
    blastOnSolve: true,   // the mines go off in the tunnel: the bookend to the cave-in
    rewardDelay: 2400,
    intro: 'The ruin has shown you what it knows, but Czerka’s mines just brought it down around you. There are more of them in the tunnel out.',
    caption: 'A chamber under the Dune Sea. Whatever was waiting here has said its piece. Now the ceiling is giving way.',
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
      text: 'Out on the sand, the Czerka tech springs an electric trap. Sparks arc everywhere, detonating the mines behind you in a deafening chain of explosions. In the confusion, you lose track of the tech. Through the dust, the krayt dragon waddles away, looking considerably fuller than before.',
      clue: 'The echo you carry out shows you a world of giant trees, where the ground is a long way down and the people who live in the branches are not free. Czerka has been there too.',
    },
  },
  {
    id: 'kashyyyk',
    sound: 'kashyyyk',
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
      title: 'The Machine Answers',
      text: 'The hologram flickers out. Panels along the dome slide back one after another, and something inside turns its attention to you. For a moment, the whole clearing feels familiar.',
      clue: 'The echo: no land at all, only ocean, where the Selkath keep the peace and something huge moves in the deep water.',
    },
  },
  {
    id: 'manaan',
    sound: 'manaan',
    name: 'Manaan — The Rift',
    scene: SCENES.manaan,
    puzzle: manaan,
    item: 'map_manaan',
    rewardDelay: 500,
    caption: 'Hundreds of metres under Manaan’s endless ocean, the rift drops away into the dark. At the bottom, a sunken ruin with an old dock.',
    hotspots: [
      { x: 14, y: 28, w: 26, h: 20, label: 'Your submersible', action: 'puzzle' },
      { x: 38, y: 55, w: 18, h: 27, label: 'The sharks’ nest', action: 'flavour',
        text: 'A hollow rock arch, and firaxan sharks circling it, slow and patient. Every so often one turns and looks at the sub as if measuring it.' },
      { x: 57, y: 64, w: 7, h: 18, label: 'A Selkath survey beacon', action: 'flavour',
        text: 'Selkath markings, a slow yellow blink. It is counting the sharks and watching the ruin, and it would notice anything loud happening down here.' },
      { x: 64, y: 42, w: 26, h: 40, label: 'The sunken ruin', action: 'flavour',
        text: 'Older than the Selkath cities overhead. The dock ring on its side is still the right size for your sub, which is not a comforting thought.' },
    ],
    reward: {
      title: 'The Deep Answers',
      text: 'The dock clamps on with a long groan. Behind the hatch the air is dry and cold, and something in the dark has been waiting for you.',
      clue: 'It shows you a dead red world of tombs, where the Sith buried their lords and their academy still trains new ones.',
    },
  },
  {
    id: 'korriban',
    sound: 'korriban',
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
      title: 'The Tomb Answers',
      text: 'The seal splits down the middle and the door grinds back into the cliff. Past five stone lords and one empty plinth, something is waiting in the dark. The Jedi student goes in first.',
      clue: 'Five echoes, and every one of them was pointing at the same place, somewhere no chart has ever shown. Lay them on the star.',
    },
  },
  {
    id: 'forge',
    sound: 'ruins',   // the first and last rooms share one bed
    name: 'The Station — Control Chamber',
    scene: SCENES.forge,
    puzzle: forge,
    caption: 'All five echoes lead here, to a station that has been silent for ages. The hull is dark, the consoles are dead, and a ring of empty seats waits around them. Someone got here first.',
    needsAll: true,
    hotspots: [
      { x: 34, y: 44, w: 32, h: 36, label: 'The dead consoles', action: 'puzzle' },
      { x: 1, y: 78, w: 30, h: 10, label: 'A dead Selkath', action: 'panel', panel: selkathDatapad },
      { x: 79, y: 57, w: 10, h: 31, label: 'Jedi Student', action: 'flavour',
        text: 'He walks the edge of the chamber and touches nothing. “Five worlds, and every one of them was pointing here. Somebody wanted it found, and somebody else wanted it lost.” He looks at the seats for a long time.' },
    ],
  },
];

export const roomById = (id) => ROOMS.find((r) => r.id === id);
export const roomIndex = (id) => ROOMS.findIndex((r) => r.id === id);
