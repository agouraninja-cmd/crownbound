// BROKEN ON PURPOSE (the checker's fixtures — see ./index.js): the sound class
// with its final test left out. A class file exports EXAM.
import { renamed } from './index.js';

export const { LESSONS } = renamed('sample102');
