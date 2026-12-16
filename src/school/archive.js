// The librarian gives directions to the same bookcases the scene draws.
// Each row is one floor of the archive, left to right along its rear wall.
export const ARCHIVE_SHELVES = [
  ['languages', 'law', 'business', 'commons'],
  ['engineering', 'tech', 'construction'],
  ['health', 'sports', 'farming'],
];

export function archiveFloor(college) {
  return ['ground', 'middle', 'top'][ARCHIVE_SHELVES.findIndex((row) => row.includes(college))];
}
