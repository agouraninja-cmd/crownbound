// BROKEN ON PURPOSE (the checker's fixtures — see ./index.js): a new class
// that exports its lessons under its own name, as only the first 26 classes
// may. A class file exports LESSONS.
import { renamed } from './index.js';

const made = renamed('sample103');
export const SAMPLE103 = made.LESSONS;
export const EXAM = made.EXAM;
