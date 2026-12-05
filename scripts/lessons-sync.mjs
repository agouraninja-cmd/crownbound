// Writes the lessons' manifest (src/school/lessons/manifest.js): which classes
// have their lessons on the shelf, and how many lessons each file holds. The
// catalogue takes its lesson counts from it and the loader
// (src/school/lessonLoader.js) knows from it which classes can be fetched —
// both without loading a single lesson. So: run this whenever a class file is
// added, removed, or gains or loses a lesson.
//   node scripts/lessons-sync.mjs            scan the folder, write the manifest (only if it changed)
//   node scripts/lessons-sync.mjs --check    write nothing: exit 1 if the manifest on disk is stale
//
// It scans src/school/lessons/*.js (all but index.js and manifest.js), loads
// each file in plain node and counts its lessons. A file that will not load,
// or holds no lessons, is named on the way and LEFT OUT — the rest are still
// written, so one class half written by somebody else never holds up the
// others (lessons-check.mjs is the judge of what is in a file; this only
// counts). With --check such a file fails the check too.
//
// Imported (lessons-check.mjs does, for the scan), it writes nothing by
// itself: only run as a script.
import { existsSync, readdirSync, readFileSync, realpathSync, renameSync, writeFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
export const LESSONS_DIR = `${root}src/school/lessons/`;
export const MANIFEST_FILE = `${LESSONS_DIR}manifest.js`;

// the two files in the folder that are not a class's lessons
const NOT_A_CLASS = new Set(['index.js', 'manifest.js']);
// a class id is its code in lower case with the space taken out: 'MATH 201' → 'math201'
export const CLASS_ID = /^[a-z]+[0-9]+$/;

// What a class's file holds. A new file exports LESSONS (and EXAM, its final
// test); the first 26 classes export their own name — CS101, ENG203 … — and no
// EXAM. ⚠ The loader reads a file by the same rule (lessonLoader.js lessonsIn):
// keep the two in step.
export function lessonsIn(mod, id) {
  if (mod?.LESSONS !== undefined) return Array.isArray(mod.LESSONS) ? mod.LESSONS : null;
  const own = mod?.[String(id).toUpperCase()];
  if (Array.isArray(own)) return own;
  const arrays = Object.entries(mod ?? {}).filter(([k, v]) => k !== 'EXAM' && Array.isArray(v));
  return arrays.length === 1 ? arrays[0][1] : null;
}

// the class ids that have a file in the folder (or in another folder: the checker's fixtures), sorted
export function classFiles(dir = LESSONS_DIR) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((f) => f.endsWith('.js') && !NOT_A_CLASS.has(f))
    .map((f) => f.slice(0, -3))
    .sort();
}

// One class file loaded: { id, file, mod, lessons, exam, error }.
// error: why it could not be read (then mod, lessons and exam are null).
export async function readClassFile(id, dir = LESSONS_DIR) {
  const file = `${dir}${id}.js`;
  const out = { id, file, mod: null, lessons: null, exam: null, error: null };
  if (!existsSync(file)) return { ...out, error: `no file ${file}` };
  try {
    out.mod = await import(pathToFileURL(file).href);
  } catch (e) {
    return { ...out, error: `the file will not load — ${String(e?.message ?? e).split('\n')[0]}` };
  }
  out.lessons = lessonsIn(out.mod, id);
  out.exam = out.mod.EXAM ?? null;
  return out;
}

// Every class file counted: { counts: { id: n }, skipped: [{ id, why }] }
export async function scanLessons(dir = LESSONS_DIR) {
  const counts = {};
  const skipped = [];
  const read = await Promise.all(classFiles(dir).map((id) => readClassFile(id, dir)));
  for (const r of read) {
    if (!CLASS_ID.test(r.id)) skipped.push({ id: r.id, why: `${r.id}.js is not named for a class (a class id is letters then a number, like math201)` });
    else if (r.error) skipped.push({ id: r.id, why: r.error });
    else if (!Array.isArray(r.lessons)) skipped.push({ id: r.id, why: 'it exports no array of lessons (a class file exports LESSONS)' });
    else if (!r.lessons.length) skipped.push({ id: r.id, why: 'it holds no lessons yet' });
    else counts[r.id] = r.lessons.length;
  }
  return { counts, skipped };
}

// the manifest file's text, for these counts (sorted by id, one class a line)
export function renderManifest(counts) {
  const ids = Object.keys(counts).sort();
  return [
    '// GENERATED — never edited by hand. `node scripts/lessons-sync.mjs` writes this',
    '// file from what is in this folder: each class that has its lessons on the',
    '// shelf, and how many lessons its file (./<class id>.js) holds. The catalogue',
    '// reads its lesson counts from here, and the loader (../lessonLoader.js) knows',
    '// from it which classes can be fetched — neither loads a lesson to know. A',
    '// class that is not listed has no lessons yet.',
    'export const MANIFEST = {',
    ...ids.map((id) => `  ${id}: ${counts[id]},`),
    '};',
    '',
  ].join('\n');
}

// the counts a manifest file's text holds (read as text: a stale or broken file must not stop its own repair)
export function readManifest(file = MANIFEST_FILE) {
  if (!existsSync(file)) return null;
  const counts = {};
  for (const m of readFileSync(file, 'utf8').matchAll(/^\s*([a-z]+[0-9]+):\s*(\d+),\s*$/gm)) counts[m[1]] = Number(m[2]);
  return counts;
}

// how two sets of counts differ, in words (for --check, and for the checker)
export function manifestDrift(onDisk, wanted) {
  const out = [];
  for (const id of Object.keys(wanted)) {
    if (!(id in onDisk)) out.push(`${id}: its file has ${wanted[id]} lessons, the manifest does not list it`);
    else if (onDisk[id] !== wanted[id]) out.push(`${id}: its file has ${wanted[id]} lessons, the manifest says ${onDisk[id]}`);
  }
  for (const id of Object.keys(onDisk)) if (!(id in wanted)) out.push(`${id}: the manifest lists it (${onDisk[id]} lessons), but no file holds its lessons`);
  return out;
}

async function main() {
  const check = process.argv.includes('--check');
  const { counts, skipped } = await scanLessons();
  for (const s of skipped) console.warn(`left out — ${s.id}: ${s.why}`);
  const text = renderManifest(counts);
  const classes = Object.keys(counts).length;
  const lessons = Object.values(counts).reduce((n, k) => n + k, 0);
  const was = existsSync(MANIFEST_FILE) ? readFileSync(MANIFEST_FILE, 'utf8') : null;
  if (check) {
    const drift = manifestDrift(readManifest() ?? {}, counts);
    if (was === text && !skipped.length) return console.log(`the manifest is in step: ${classes} classes, ${lessons} lessons`);
    for (const d of drift) console.log(` - ${d}`);
    if (was !== text) console.log(`the manifest is stale${drift.length ? '' : ' (its text is not what the generator writes)'}: run node scripts/lessons-sync.mjs`);
    if (skipped.length) console.log(`${skipped.length} file(s) could not be counted (above)`);
    process.exitCode = 1;
    return;
  }
  if (was === text) return console.log(`manifest unchanged: ${classes} classes, ${lessons} lessons`);
  // (written beside it and moved into place, so nobody ever reads half a manifest)
  const tmp = `${MANIFEST_FILE}.${process.pid}.tmp`;
  writeFileSync(tmp, text);
  renameSync(tmp, MANIFEST_FILE);
  console.log(`manifest written: ${classes} classes, ${lessons} lessons`);
}

// run as a script (not when imported by the checker)
const asScript = (() => {
  try {
    return !!process.argv[1] && realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url));
  } catch {
    return false;
  }
})();
if (asScript) await main();
