# Highstrand release

Run `npm ci`, `npm run build`, and `npm run check:highstrand` at the repository root. Serve `dist` with `npm run preview`. The main game and Proving Ground use the same build.

| Address | Save slot | Starting point |
| --- | --- | --- |
| `/` | `crownbound_save` | Regular game |
| `/?test=1` | `crownbound_test_save` | Proving Ground, using its saved travel location |
| `/?test=campus` | `crownbound_test_save` | Highstrand Commons |

The realistic body is the default for new browser profiles. Existing appearance preferences take precedence. Append `&hero=real` or `&hero=classic` to a test URL to try a body for one session.

The realistic hero walks by default. Press **R** to toggle jogging and hold **Shift** to sprint. Choose **Settings → Display → Outfit → Field Hand** to try the new default outfit on an existing profile.

### Editing the walk and outfit

From the repository root, run the following with Blender 4.3 to regenerate the Field Hand mesh, the shared walk clip and an editable scene. The game samples the walk by distance and adjusts the feet to the terrain.

```sh
blender -b --factory-startup --python-exit-code 1 -P scripts/realhero/peasant.py -- /tmp/Fieldhand.blend
```

## Editing the release

The private Highstrand project was built from a hosted game. Its world and game loop are maintained as editable JavaScript modules under `highstrand/src`. Some modules retain generated names and short internal identifiers. Their companion assets are in `highstrand/assets`. Campus textures, library texts, fonts and the journal live under `public`, with credits and licenses alongside them.

The production build first runs Vite to produce the lessons, speech worker, WebAssembly and public files. Then `highstrand/build.mjs` installs the Highstrand entry point, compiles the edited world modules and builds the Character sheet from `src/ui/character.js`. The sheet uses the running game's save, Three.js renderer classes, hero rig and combat systems. Its practice yard runs on a separate canvas. The adapter is in `highstrand/shared-three.js` and the `createSheet` call in `highstrand/src/index-DcG1RE13.js`.

The original Vite entry point remains available with `npm run dev` and `npm run build:base`. Changes to that entry point alone will not change the Highstrand game loop. Test the production build after editing either project, especially when changing shared lesson or voice assets.
