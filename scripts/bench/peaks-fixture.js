// THE FIXTURE PEAK: a peak defined only for the benches (peaks-node.mjs walks it, peaks.html photographs it with
// peak=fixture), to prove the kit beyond what any one campus uses. Not part of the game.
import { createPeak } from '../../src/scene/peaks/kit.js';

// ======================================================================================
// THE FIXTURE: a peak defined here, to prove the kit beyond what any one campus uses —
// a hall of one room; one of four rooms on a floor; one of eight rooms on two floors with
// labs, exhibits, people and a large room; every roof style; every arcade; every face.
// ======================================================================================

export function buildFixture({ clock = () => new Date(2026, 5, 1, 13) } = {}) {
  const teacher = (name, woman) => ({ name: `Professor ${name}`, short: `Professor ${name}`, woman });
  const room = (id, floor = 0, extra = {}) => ({ id, name: `the ${id[0].toUpperCase()}${id.slice(1)} Room`, floor, stations: ['the demonstration table'], teacher: teacher(id, id.length % 2 === 0), ...extra });
  const lab = (id, floor, lab, extra = {}) => room(id, floor, {
    lab,
    labNote: `a ${lab} lab`,
    stations: ['the demonstration table', `the ${lab} bench`, `the ${lab} wall`],
    exhibits: [
      { name: `the ${lab} case`, text: 'Something shown in a case.' },
      { name: `the ${lab} board`, text: 'Something written up on a board.' },
      { name: `the ${lab} model`, text: 'Something on a plinth.' },
    ],
    people: [
      { name: 'Ada', title: 'the lab assistant', woman: true, at: 1, lines: ['I keep the bench.', 'Ask me anything.'] },
      { name: 'Bo', title: 'the technician', woman: false, at: 2, lines: ['I watch the wall.'] },
    ],
    ...extra,
  });
  const HALLS = [
    { hall: { id: 'fx-one', name: 'the One-Room Hall', subject: 'One Subject', rooms: [room('fxsolo')] }, style: { roof: 'gable', arcade: 'post', windows: 'square' } },
    { hall: { id: 'fx-row', name: 'the Row', subject: 'Four Subjects', rooms: ['fxa', 'fxb', 'fxc', 'fxd'].map((r) => room(r)) }, style: { roof: 'hip', arcade: 'column', windows: 'round' } },
    {
      hall: {
        id: 'fx-big', name: 'the Great Hall', subject: 'Every Lab',
        rooms: [lab('fxchem', 0, 'chem'), lab('fxshop', 0, 'workshop'), room('fxplain'), lab('fxwide', 0, 'data', { large: true }),
          lab('fxup1', 1, 'circuits'), room('fxup2', 1), lab('fxup3', 1, 'servers'), room('fxup4', 1)],
      },
      style: { roof: 'flat', arcade: 'arch', windows: 'arch' },
    },
    { hall: { id: 'fx-dome', name: 'the Domed Hall', rooms: [room('fxdome'), room('fxdome2', 1)] }, style: { roof: 'dome', arcade: 'none', stair: 'left' } },
    { hall: { id: 'fx-pagoda', name: 'the Pagoda', rooms: [room('fxpagoda')] }, style: { roof: 'pagoda', arcade: 'post' } },
    { hall: { id: 'fx-onion', name: 'the Onion Hall', rooms: [room('fxonion'), room('fxonion2')] }, style: { roof: 'onion', arcade: 'arch', windows: 'round' } },
    { hall: { id: 'fx-saw', name: 'the Workshop', rooms: [lab('fxsaw', 0, 'workshop'), room('fxsaw2')] }, style: { roof: 'sawtooth', arcade: 'none' } },
    { hall: { id: 'fx-glass', name: 'the Glasshouse', rooms: [lab('fxglass', 0, 'bio')] }, style: { roof: 'glass', arcade: 'column' } },
    { hall: { id: 'fx-thatch', name: 'the Thatched Hall', rooms: [room('fxthatch')] }, style: { roof: 'thatch', arcade: 'post', windows: 'square' } },
    { hall: { id: 'fx-shell', name: 'the Shell', rooms: [room('fxshell')] }, style: { shell: true, arcade: 'none' } },
  ];
  const P = createPeak({ id: 'fixture', clock, neighbors: ['law', 'sports'], palette: undefined });
  // the summit: a great court, a raised dais up a stair, a south terrace down a stair with a pool, the dock below it
  P.pad('court', [-90, 90, -70, 28], 0, { ground: 'paving' });
  P.pad('dais', [-90, -55, -100, -76], 2.4, { ground: 'lawn', rail: 'balustrade' });
  P.stair('dais-up', [-68, -62, -76, -70], 'z', 2.4, 0);
  P.pad('terrace', [-40, 40, 34, 52], -3, { ground: 'gravel', rail: 'fence', face: 'rock' });
  P.stair('terrace-down', [-4, 4, 28, 34], 'z', 0, -3);
  P.pad('pool', [16, 30, 38, 48], -3, { ground: 'water', depth: 2.2, steps: 'w' });
  // halls: a row facing south along the north, a row facing north along the south, one facing east, one west
  const placed = [];
  const row = (list, z, face) => {
    let x = -84;
    for (const h of list) {
      const s = P.hallSize(h.hall, h.style);
      const at = x + s.left;
      placed.push(P.hallFrom(h.hall, { x: at, z, face }, h.style));
      x = at + s.right + 4;
    }
  };
  row(HALLS.slice(0, 3), -48, 's');
  row(HALLS.slice(3, 8), 6, 'n');
  // two more turned: the thatch facing east, the shell facing west
  placed.push(P.hallFrom(HALLS[8].hall, { x: 62, z: -12, face: 'e' }, HALLS[8].style));
  placed.push(P.hallFrom(HALLS[9].hall, { x: 76, z: -12, face: 'w' }, HALLS[9].style));
  // the shell gets a plain roof of the peak's own, as a builder would
  // the dock, the bridges, the advisor, the signs
  P.dock({ x: -12, z: 52, face: 's' });
  P.bridge('west', { z: -20 });
  P.bridge('east', { z: -40 });
  P.advisor({ x: -6, z: 46, facing: Math.PI });
  P.sign({ x: 6, z: 26, title: 'The Fixture', lines: ['Every hall of the kit'] });
  P.view({ id: 'south', label: 'look out south', x: 30, z: 51, at: [30, -20, 200] });
  P.exhibit({ x: 0, z: -10, label: 'the orrery', text: 'A thing outdoors to read.' });
  P.place('court', 0, 0, -10, Math.PI);
  P.place('dais', -72, 2.4, -85, 0);
  P.place('pool', 24, -3.22, 44, 0, { water: true });
  const place = P.finish();
  const rooms = HALLS.flatMap((h) => h.hall.rooms.map((r) => r.id));
  return { place, rooms };
}
