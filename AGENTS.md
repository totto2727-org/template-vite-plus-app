# template-vite-plus-app initialization

## CI and publication policy

Keep `.github/workflows/ci.yml`, `publish.yml.disabled`, and `flakehub-publish-rolling.yml.disabled` unchanged by default. Preserve existing triggers (do not replace `main`-push publication with tag triggers, and keep existing tag triggers). Change workflows only for an explicit user request or demonstrated project requirement, keep `totto2727-org/monorepo` actions on `@main`, and retain this policy in the generated `AGENTS.md`.

## 1. Establish the project and environment

- Confirm repository name, command name, purpose, license, and publication targets (npm / FlakeHub) with the user.
- Enter `nix develop` from the copied repository root and run `vp install --frozen-lockfile`. Review `.envrc` before running `direnv allow`.

## 2. Replace starter code, metadata, and packaging

- Update identity, repository URL, `bin` mapping, and license in `package.json`, `flake.nix`, `package.nix`, `vite.config.ts` (`exe.fileName`), and `LICENSE`, replacing `project` and `username/project`.
- Replace `src/main.ts`, `src/greet.ts`, and `src/greet.test.ts` with the requested CLI; keep Node.js 26+ (`.node-version`), `bin` script (`vp exec node src/main.ts`), `vp pack` dual output (`build/<cmd>` native SEA + `dist/main.mjs` npm launcher), and `files: ["dist"]`.
- Retain Vite+ formatting/linting (`@totto2727/oxlint/preset/application`), `@totto2727/gitignore-patterns`, `@tsconfig/strictest` + `@tsconfig/node-ts`, and `pnpm-workspace.yaml` (`minimumReleaseAge: 1440`, `minimumReleaseAgeStrict: true`, pinned `vite-plus` catalog and `vite`/`vitest` overrides).
- Keep `package.nix` (`fetchPnpmDeps` with `fetcherVersion = 4`, `pnpmConfigHook`, `dontFixup = true`) and flake package/overlay outputs; refresh `pnpmDeps.hash` after dependency changes. Do not create `CLAUDE.md`.

## 3. Promote project documentation

- Customize `README_TEMPLATE.md` for end-user usage, supported installation paths, API, and license.
- Customize `AGENTS_TEMPLATE.md` keeping it slim (overview, non-obvious constraints, commands, and `specs/*.fsl` / `docs/` pointer for specifications).
- Replace the template docs and remove the `*_TEMPLATE.md` files:

```bash
rm README.md AGENTS.md
mv README_TEMPLATE.md README.md
mv AGENTS_TEMPLATE.md AGENTS.md
```

## 4. Configure optional publication

Keep `private: true` and both `*.disabled` workflows disabled until explicitly requested (delete any unwanted workflow):

- **npm (`publish.yml.disabled`)**: Configure npm [Trusted Publishing](https://docs.npmjs.com/trusted-publishers/) for the repo and `publish.yml` (job-scoped `id-token: write`, no tokens), protect release tags, verify `vp run npm:check` and an actual `vp pm pack --pack-destination tmp` tarball, remove `private: true`, and rename to `publish.yml` (publishes on `v<version>` tags).
- **FlakeHub (`flakehub-publish-rolling.yml.disabled`)**: Verify public visibility and trusted org binding via [flakehub.com/new](https://flakehub.com/new), review action pins, protect `main`, and rename to `flakehub-publish-rolling.yml` (publishes on pushes to `main`).

## 5. Validate and hand off

- Run `vp run fix` and `vp run ci`.
- Separately verify the compiled executable with an empty `PATH`: `env -i PATH= "$PWD/build/<cmd>"`. Keep Nix package builds outside regular CI.
- Remove temporary files under `tmp/`, review final docs for leftover placeholders, and commit.
