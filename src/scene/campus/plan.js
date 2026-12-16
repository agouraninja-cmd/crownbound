// One coordinate system for the walking map, residences, old save destinations
// and consoles. Each court has two rows of halls facing a pedestrian garden.
// A dash in the plan is a place for that college's residence.
export const COURTS = [
  ['languages', 156, -49, 164,
    'spanish french italian portuguese german russian', 'japanese chinese korean - hindi arabic'],
  ['tech', 115, -1, 82, 'cs vault lattice', 'coil foundry -'],
  ['engineering', 197, -1, 82, 'forge crucible survey', 'works beacon -'],
  ['business', 115, 47, 82, 'exchange countinghouse -', 'guildhall launchyard'],
  ['construction', 197, 47, 82, 'landoffice builders', 'sawtooth -'],
  ['health', -129, -39, 94, 'infirmary anatomy', 'apothecary commonweal -'],
  ['law', -206, -39, 60, 'courthouse chancery', '-'],
  ['sports', -117, 9, 70, 'fieldhouse trainers', '-'],
  ['farming', -194, 9, 84, 'barn glass', '-'],
].map(([id, x, z, width, north, south]) => ({
  id, x, z, width, y: x < 0 ? 3 : 0, rows: [north.split(' '), south.split(' ')],
}));

export const SWING_HALLS = { mill: 'farming', clubhouse: 'sports' };
export const districtAt = ({ x, z }) => {
  const court = COURTS.find(c => Math.abs(x - c.x) <= c.width / 2 && Math.abs(z - c.z) <= 24);
  if (court) return court.id;
  if (z > 33 && z <= 70 && x < -82) return x < -152 ? 'farming' : 'sports';
  return 'commons';
};

export const LANDMARKS = [
  ['gate', 2.7, -6, 44.8, 'University gate', 'Maren • South stairs'],
  ['commons', 0, 0, -11, 'Great Lawn', 'Arts & sciences • Fountain'],
  ['center', -10, -6, 54, 'Student Center', 'Orientation • Stage bouts'],
  ['lake', -14, 0, -23.8, 'Waterfall lake', 'Swim to the library • Café'],
  ['row', 40, -3, 88, 'House Row', 'Fraternities & sororities'],
  ['residence', 6.5, -3, 72, 'South Lodge', 'Commons residence'],
  ['summit', -6, 172, -222, 'Summit', 'Lookout • Hiking trail'],
].map(([id, x, y, z, name, hint]) => ({ id, x, y, z, name, hint }));

export function wayToHall(hall, catalogue) {
  const def = catalogue[hall];
  const court = COURTS.find(c => c.id === def?.campus);
  if (!court) return def?.where;
  if (SWING_HALLS[hall]) return 'across the rope swing at the south end of the court';
  const side = court.rows[0].includes(hall) ? 'north' : 'south';
  return 'on the ' + side + ' side of the college garden';
}
