# Crownbound releases

For each completed game code change, deploy the website, the Chrome and Edge desktop app, and the Windows download together. They all use the same production build. Keep guest saves on their existing origins and preserve the separate main and test worlds.

- Build with `npm run build` and test with `npm run check:highstrand`. The production entry point is `highstrand/index.html`.
- Publish the source on `main` and the complete contents of the clean `dist/` directory on `gh-pages`. Include the regenerated `desktop-release.json`, `play.mjs`, both Windows launchers and `.nojekyll`. Never publish a local update cache.
- Check the GitHub Pages deployment and verify the published manifest matches the release files before reporting success. Report any failed or unverified target.
