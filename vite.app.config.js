// The phone's Quest Board built BY ITSELF, for the iOS app (`npm run ios`):
// Capacitor wraps a folder with an index.html at its top, so the board is built
// with app/ as its root into dist-app/ (its icon, manifest and service worker
// come from public/app/). The web's own copy of the board is built with the game
// by vite.config.js, to dist/app/.
import { defineConfig } from 'vite';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  root: path.join(here, 'app'),
  base: './',
  publicDir: path.join(here, 'public/app'),
  build: {
    outDir: path.join(here, 'dist-app'),
    emptyOutDir: true,
  },
});
