// The library's tutors (The Tutors and the Quiet Rooms, 2026-12-13): three graduate
// students of the Graduate College who stand at their tables in the Tutors' Room of
// the Quiet Rooms, the closed-off wing of the Library under the Falls. Each takes
// the classes of one broad field, by the hall that teaches them (the Commons) or
// the peak (the other nine), so that between the three of them every class at
// Highstrand has its tutor. Words only: plain node (the benches read it).
//
//   TUTORS[i] = { id, name, short, woman, field, about, halls, campuses, table }
//     id        'ines' | 'theo' | 'hana' — met as school.met['tutor:<id>'], the
//               building's spot 'tutor:<id>' and look scholars.js LOOKS[id]
//     field     what they tutor, as said ("math, the sciences, engineering …")
//     about     who they are, in a line of their own (≤ 118 letters)
//     halls     the Commons' halls whose classes are theirs
//     campuses  the peaks whose classes are theirs (every hall there)
//     table     which table in the Tutors' Room is theirs, from the west (0, 1, 2)
//
//   tutorById(id) · tutorOfClass(classId) → a tutor or null · classesOfTutor(id, ids)

import { classById, hallOfClass, campusOfClass } from './catalogue.js';

export const TUTORS = [
  {
    id: 'ines',
    name: 'Ines Duarte',
    short: 'Ines',
    woman: true,
    field: 'math, the sciences, engineering, technology, health and farming',
    about: 'I’m a graduate student in physics. I tutor the numbers-and-nature classes, from Coppercrown to Greenmantle.',
    halls: ['math', 'alembic'],
    campuses: ['tech', 'engineering', 'health', 'farming'],
    table: 0,
  },
  {
    id: 'theo',
    name: 'Theo Lindqvist',
    short: 'Theo',
    woman: false,
    field: 'writing, languages, history, communication and the arts',
    about: 'I’m writing a thesis on old letters. I tutor English, the languages, history and the arts — and theses.',
    halls: ['en', 'atheneum', 'herald', 'theater', 'grad'],
    campuses: ['languages'],
    table: 1,
  },
  {
    id: 'hana',
    name: 'Hana Mensah',
    short: 'Hana',
    woman: true,
    field: 'psychology and society, law, business, building and sports',
    about: 'I’m in the law program. I tutor the people-and-practice classes: the Agora, Gavelrock, Goldmark and more.',
    halls: ['agora'],
    campuses: ['law', 'business', 'construction', 'sports'],
    table: 2,
  },
];

export const tutorById = (id) => TUTORS.find((t) => t.id === id) ?? null;

// the tutor whose field a class is in (every class of the catalogue has one)
export function tutorOfClass(classId) {
  if (!classById(classId)) return null;
  const hall = hallOfClass(classId);
  const campus = campusOfClass(classId);
  return TUTORS.find((t) => t.halls.includes(hall)) ?? TUTORS.find((t) => t.campuses.includes(campus)) ?? null;
}

// of these classes, the ones this tutor takes (in the order given)
export const classesOfTutor = (id, ids) => ids.filter((c) => tutorOfClass(c)?.id === id);
