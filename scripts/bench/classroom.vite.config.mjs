// The classroom bench's dev server (scripts/bench/classroom.mjs):
//   npx vite --config scripts/bench/classroom.vite.config.mjs --port 5232 --strictPort
// It serves the GAME itself, with one thing added for the bench: the sound
// fixture class (scripts/fixtures/lessons/sample101.js — a Spanish class with a
// lab, problems, the four language steps and a final test) is on the shelf as
// if it were a class of the university. The manifest is told it has four
// lessons, and the loader fetches its file from the fixtures. Nothing on disk
// is changed, and the game served by any other server never sees it.
// (The page itself puts the class in a room's catalogue: classroom.mjs.)
import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

function sampleOnTheShelf() {
  return {
    name: 'crownbound-classroom-bench',
    enforce: 'pre',
    transform(code, id) {
      const file = id.split('?')[0].replace(/\\/g, '/');
      if (file.endsWith('/src/school/lessons/manifest.js')) return `${code}\nMANIFEST.sample101 = 4;\n`;
      if (file.endsWith('/src/school/lessonLoader.js')) {
        const was = 'const fetchFile = (classId) => (';
        if (!code.includes(was)) throw new Error('classroom bench: lessonLoader.js no longer has its fetchFile line');
        return code.replace(was, "const fetchFile = (classId) => classId === 'sample101' ? import('/scripts/fixtures/lessons/sample101.js') : (");
      }
      return null;
    },
  };
}

export default defineConfig({
  root,
  base: './',
  plugins: [sampleOnTheShelf()],
  // no reloads under the bench's feet: other work in the checkout must not reload the page mid-lesson (no HMR),
  // and every dependency is found at the start, not on the campus's first import (a reload too)
  server: { fs: { allow: [root] }, hmr: false, watch: { ignored: ['**/*'] } },
  optimizeDeps: { entries: ['index.html', 'src/**/*.js'] },
  logLevel: 'warn',
});
