# Highstrand release

Run `npm ci`, `npm run build`, and `npm run check:highstrand` at the repository root. Serve `dist` with `npm run preview`. The main game and Proving Ground use the same build.

| Address | Save slot | Starting point |
| --- | --- | --- |
| `/` | `crownbound_save` | Regular game |
| `/?test=1` | `crownbound_test_save` | Proving Ground, using its saved travel location |
| `/?test=campus` | `crownbound_test_save` | Last position on campus, or Highstrand Commons if you were off campus |

Each world remembers your last grounded position and facing direction. If you leave during a jump, swim or journey, you resume from the last safe spot. Older saves start at their usual regional arrival point. The opening and exhaustion still take you home.

The realistic body is the default for new browser profiles. Existing appearance preferences take precedence. Append `&hero=real` or `&hero=classic` to a test URL to try a body for one session.

The realistic hero walks by default. Press **R** to toggle jogging and hold **Shift** to sprint. The realistic hero always wears the Field Hand outfit with its warm wool hood. Older outfit preferences are ignored.

## Practice sheets

At the Library under the Falls, go through the east door into the Quiet Rooms. Press **E** at a tutor’s table and choose **Make me a practice sheet**. You can use your own problems even before starting a class. Paste text or open a text file or PDF with selectable text, then review up to 6,000 characters. The file stays on your device. Making a sheet can send the reviewed text to the game's AI tutor.

For a Highstrand class, choose homework, a journal task or your last practice test. New hand-ins keep question IDs so the tutor can preselect misses. If an older save has only a test score, take a practice test to make its questions available. Tutors never use the final test as a source.

Check answers, ask about the current problem, or choose **Walk me through it** for one step at a time. Extra practice is ungraded. Your work stays at the table until you close it. **Save to Papers** keeps a blank copy of the sheet. Live questions and most outside material need the AI service. The lesson notes and basic arithmetic, percentage and linear equation exercises also work offline.

## Crownbound Journal for iPhone

Open [Crownbound Journal](https://agouraninja-cmd.github.io/crownbound/journal.html) in Safari. Tap **Share → Add to Home Screen**, enable **Open as Web App** if shown, then tap **Add**. Launch from the new icon and log in with your Crownbound account. The app needs a connection to start. It opens Daily Journal and includes Deeds, Sleep and The Vow without the 3D world. Use `journal.html?test=1` for the separate Proving Ground.

Use the same account on your phone and desktop. Wait for **Saved to your account** before switching devices. Reopen the journal or game to load the latest save. Guest progress stays in that browser or installed app.

## Desktop releases

Chrome and Edge apps installed from [Crownbound](https://agouraninja-cmd.github.io/crownbound/) check for the latest release when reopened. The opening screen shows the first seven characters of the published commit. If a previous version predates this check, press **Ctrl+Shift+R** once. Keep the same browser profile and site data to retain guest progress.

For contact shadows on the ground and around buildings, choose **Esc → Settings → Display → Rich** and apply the change. Supported graphics cards keep this effect through 4K. Classic lighting remains available for slower machines.

For the portable Windows launcher, [download the current desktop ZIP](https://github.com/agouraninja-cmd/crownbound/archive/refs/heads/gh-pages.zip) and extract the whole folder. Use Node.js 18 or newer. Open **Play Crownbound.cmd** for the main world or **Play Highstrand.cmd** for campus. Keep the launcher running during play.

Older downloads need this ZIP once. The new launcher checks for game updates each time it starts. It repairs missing or damaged scenery and character assets, verifies changed files before activating them and falls back to the last complete build when offline. Use `node play.mjs --offline` to skip the check. Launcher code itself ships only with new downloads. To see an existing local guest save, use the same browser profile at `http://127.0.0.1:48260/` and select the same world.

### Publishing

A push to `main` runs **Release web and desktop** in GitHub Actions. It builds once, checks both worlds, and publishes the complete `dist/` tree to `gh-pages`. That branch supplies the Windows ZIP and GitHub Pages. The workflow waits for Pages and verifies the live manifest, startup files and changed downloads against the build. The manifest's `source` field identifies the commit on `main`.

To retry, run the workflow on `main`. For a local deployment, use a clean checkout of the latest `origin/main` with Node 24, Bash, Git and authenticated GitHub CLI. Run `npm ci` followed by `npm run deploy`.

## Player accounts

Use **Create account** or **Log in** on the opening screen or from **Esc → Settings → Account & saves**. Usernames use 3–24 letters, digits or underscores. Keep the password in a password manager. Save a recovery code when prompted, or generate one under **Settings → Account & saves → Recovery code** in the game or **Account → Recovery code** in the journal. Replacing a code invalidates the previous one. Keep it private.

On either device, choose **Log in → Forgot username or password?** and enter the code to see your username. A password reset consumes the code and signs out all sessions. Log in again and generate a new code. If you never set up recovery, use a signed-in device to generate a code or check your password manager. Without either credential the encrypted saves cannot be recovered.

Logging out ends the current session. A new tab may ask you to log in again.

The storage keys above are for guest play. When an account has no save in the current world, you can copy the guest save, including the journal and any vow. The original stays in the browser. Repeat in the other world if needed. **Save now** flushes pending changes. Wait for **Saved to your account** before switching devices. If another session saved first, reload to choose which progress to keep.

The GitHub Pages client uses the Crownbound Player Saves service. The password derives separate login and AES-GCM encryption keys in the browser. Only encrypted world data, including bookmarks and the test clock, is uploaded. Display preferences remain local. The service accepts browser requests from the GitHub Pages origin and the desktop launcher at http://127.0.0.1:48260. Local development supports guest play.

## Editing the release

The private Highstrand project was built from a hosted game. Its world and game loop are maintained as editable JavaScript modules under `highstrand/src`. Some modules retain generated names and short internal identifiers. Their companion assets are in `highstrand/assets`. Campus textures, library texts, fonts and the journal live under `public`, with credits and licenses alongside them.

The production build first runs Vite to produce the lessons, speech worker, WebAssembly and public files. Then `highstrand/build.mjs` installs the Highstrand entry point, compiles the edited world modules and builds the Character sheet from `src/ui/character.js`. The sheet uses the running game's save, Three.js renderer classes, hero rig and combat systems. Its practice yard runs on a separate canvas. The adapter is in `highstrand/shared-three.js` and the `createSheet` call in `highstrand/src/index-DcG1RE13.js`.

Brackenley, the east road and Martia run from the Vite entry built from `src/main.js`. The production shell in `highstrand/src/start.js` loads this entry or the mountain according to the selected save. Travel across the mountain pass saves the destination and reloads the page to release the previous scene. Both sides share the account module, game menu, save slots and asset versions. Test the packaged game with `npm run preview`. The standalone development build has its own older campus.

### Lighting and motion

Both sides of the pass use the sky, daylight, clouds and colour grading in `src/scene`. The Rich setting also uses `src/scene/landscape.js` for contact shadows. The mountain build bundles these modules against its own Three.js instance. Keep the export mapping in `highstrand/shared-three.js` in sync with any new Three.js types used here.

The Field Hand uses `src/player/heroMotion.js` for facial animation, grip and cloth movement on both sides of the pass. Highstrand’s lake, cascades and Great Lawn jets use `highstrand/src/water.js`. Check the entrance, fountain and lake with `?test=campus`. Use `&hour=13` for daylight and `&hour=22` for night.

### Editing the walk and outfit

From the repository root, run the following with Blender 4.3 to regenerate the Field Hand mesh, the shared walk clip and an editable scene. The source meshes in `scripts/realhero/source` are build inputs only. The game samples the walk by distance and adjusts the feet to the terrain.

```sh
blender -b --factory-startup --python-exit-code 1 -P scripts/realhero/peasant.py -- /tmp/Fieldhand.blend
```

### Brackenley and Brackenwood

Both game builds use `src/scene/bracken.js` for the vegetation, cottage materials and ground cover. The game supplies tree locations, walking surfaces and house footprints. `Brackenwood.blend` contains the tree and understory models, botanical studies, thatching and door hardware.

The exported assets are included in `public/bracken`, so a normal build needs no Blender installation. To regenerate the Blender file, indexed meshes and both Cycles texture atlases, edit `scripts/bracken/build.py` and run `blender -b -t 4 --python-exit-code 1 -P scripts/bracken/build.py` from the repository root with Blender 4.3. This overwrites `Brackenwood.blend`. Surface map sources are listed in `public/bracken/CREDITS.txt`.

### Blender characters

Open `Crownbound-Folk.blend` for four editable, rigged examples. The hidden Portraits, Hair and headdresses, and Garments and footwear collections contain the interchangeable source meshes. Both game builds use the same exports under `public/folk`. The site and portable launcher need only those exports.

To regenerate the scene and assets with Blender 4.3, point this command at the [MakeHuman data directory](https://github.com/makehumancommunity/makehuman/tree/a8bc2d54ff0ac92e78ff71431b1023eda42bf482/makehuman/data) containing `3dobjs/base.obj` and `targets/macrodetails`. Save any manual edits separately first.

```sh
blender -b --factory-startup -t 4 --python-exit-code 1 -P scripts/folk/build.py -- /path/to/makehuman/data
```

The exporter writes one atlas and one indexed mesh library. `src/folk/wardrobe.js` selects pieces and dyes from each character's look, and binds them to the existing animation joints. The miller and clerk keep their own gestures and routes. The village lectern has been removed. Open the Chronicle under **Esc → Character** or from the rest menu.
