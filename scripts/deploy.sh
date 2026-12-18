#!/usr/bin/env bash
# One release tree backs Pages, the installed browser apps and the Windows ZIP.
set -euo pipefail
repo=agouraninja-cmd/crownbound
RELEASE_COMMIT=$(git rev-parse HEAD)
export RELEASE_COMMIT
require_main() {
  if [[ $(git ls-remote origin refs/heads/main | cut -f1) != "$RELEASE_COMMIT" ]]; then
    echo "Only the current origin/main can be published." >&2
    exit 1
  fi
}
require_main
if [[ -n $(git status --porcelain) ]]; then
  echo "Deploy from a clean checkout of main." >&2
  exit 1
fi
# Vite builds the full lesson catalogue in one pass. Some hosted runners
# give Node a default heap below the peak needed for that step.
NODE_OPTIONS="${NODE_OPTIONS:---max-old-space-size=6144}" npm run build
npm run check:highstrand

# Stage only dist, with a fresh index. No branch switch, force push or stale
# files carried over from the last release. Keep the .cmd line endings intact.
if [[ "${GITHUB_ACTIONS:-}" == true ]]; then
  git fetch --depth=1 origin refs/heads/gh-pages
else
  git fetch origin refs/heads/gh-pages
fi
previous=$(git rev-parse FETCH_HEAD)
scratch=$(mktemp -d)
trap 'rm -f "$scratch/index" "$scratch/previous.json"; rmdir "$scratch"' EXIT
git show "$previous:desktop-release.json" > "$scratch/previous.json"
tree=$(
  export GIT_INDEX_FILE="$scratch/index"
  export GIT_WORK_TREE="$PWD/dist"
  GIT_DIR=$(git rev-parse --absolute-git-dir)
  export GIT_DIR
  cd dist
  git -c core.autocrlf=false add -f -- .
  git write-tree
)
if [[ "${GITHUB_ACTIONS:-}" == true ]]; then
  git config user.name 'github-actions[bot]'
  git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
fi
require_main
release=$previous
if [[ $tree != $(git rev-parse "$previous^{tree}") ]]; then
  release=$(git commit-tree "$tree" -p "$previous" -m "Release web and desktop from $RELEASE_COMMIT")
  git push origin "$release:refs/heads/gh-pages"
fi

# Give the branch trigger time to start. If GitHub suppresses it for a
# token-based push, request a build explicitly. Also recover a failed build.
for attempt in {1..60}; do
  build=$(gh api "repos/$repo/pages/builds/latest" --jq '.commit + " " + .status')
  if [[ $build == "$release built" ]]; then
    node highstrand/checks/published.mjs "$scratch/previous.json"
    exit 0
  fi
  if [[ $attempt == 4 && ( $build != "$release "* || $build == "$release errored" ) ]]; then
    gh api --method POST "repos/$repo/pages/builds" --silent
  fi
  sleep 5
done
echo "Could not confirm GitHub Pages release $release (last build: $build)." >&2
exit 1
