# Warnings

Known gotchas that have cost time. Read before touching the related area.

## Build / tooling

- **Tailwind 4.3.5 + tracked `.antigravitycli/*.json` symlink.** `next build` (and the husky pre-commit build) panics in Turbopack PostCSS with `FileSystemPath("").join("../../../../.gemini/config/projects/<uuid>.json") leaves the filesystem root` when that symlink points outside the repo. 4.3.3 was unaffected; CI is unaffected. Locally, move `.antigravitycli` aside for build/e2e/commit. `git add -A` while it is aside records its deletion: restore it with `git update-index --add --cacheinfo <mode>,<blob>,<path>` before committing.
- **Stale `.next`** can cause a bogus Google-font (`@vercel/turbopack-next/internal/font/google/font`) build failure. `rm -rf .next` and rebuild.
- **`eslint-plugin-react-hooks` is held at exact `7.0.1`.** 7.1.1 adds ~22 new errors (`set-state-in-effect`, `immutability`) across `app/` and `lib/`. Upgrading needs a dedicated change.

## Git / workflow

- **Do not rebase a change branch after its proposal commit is pushed.** The rewrite makes the push non-fast-forward and force-push is banned. Reset to the pushed tip, `git merge origin/main`, re-apply bumps, and regenerate `package-lock.json` with `npm install` (never hand-merge it).

## Tests

- **Known local baseline failures on untouched `main`:** `tests/e2e/dice-roll-animation.spec.ts` and `tests/e2e/adventure-import-guide.spec.ts` fail locally (chromium and firefox). The `adventureImport` integration suite is flaky in full runs but passes in isolation, as does `campaign-combat-linking.spec.ts` on firefox.
