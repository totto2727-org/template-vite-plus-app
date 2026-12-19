# username/project

Replace this line with a one-sentence summary of what the CLI application does.

## Scope and commands

- Run commands from the repository root inside `nix develop` (pins Vite+ and `nixfmt`; Node.js 26+ and pnpm follow `.node-version` and `packageManager`), then run `vp install --frozen-lockfile`.
- `vp run bin`: Run the CLI from source (`vp exec node src/main.ts`).
- `vp run fix`: Apply Vite+ formatting and supported lint fixes (`vp check --fix`).
- `vp run check`: Run formatting, Oxlint (`@totto2727/oxlint/preset/application`), and TypeScript type checks.
- `vp run test`: Run unit tests once (`@effect/vitest`).
- `vp run build`: Build both the native Node.js SEA (`build/project`) and portable npm launcher (`dist/main.mjs`) via `vp pack`.
- `vp run npm:check` / `vp run ci`: Verify npm package contents (`vp pm pack -- --dry-run`) or run `check`, `test`, `build`, and `npm:check`.
- Standalone verification (keep outside regular CI): `env -i PATH= "$PWD/build/project"`, `nixfmt flake.nix package.nix`, `nix build .#project`, and `vp pm pack --pack-destination tmp`.

## Principles and constraints

- Keep requirements, state transitions, invariants, and protocol specifications in `specs/*.fsl` (FSL) or `docs/`, not in `AGENTS.md`.
- Keep `AGENTS.md` canonical; do not create `CLAUDE.md`.
- Keep process I/O in `src/main.ts` and pure logic in focused modules. Keep `files: ["dist"]` and `bin` aligned with `dist/main.mjs`; never ship native `build/` artifacts to npm.
- Keep formatter/linter exclusions synchronized with `.gitignore` via `@totto2727/gitignore-patterns`, and preserve `@tsconfig/strictest` + `@tsconfig/node-ts`.
- Use `pnpm` only; keep `minimumReleaseAge: 1440`, `minimumReleaseAgeStrict: true`, and the pinned `vite-plus` catalog with matching `vite`/`vitest` overrides in `pnpm-workspace.yaml`.
- In `package.nix`, keep `fetchPnpmDeps` (`fetcherVersion = 4`), `pnpmConfigHook`, and `dontFixup = true` (stripping damages the embedded SEA); refresh `pnpmDeps.hash` after dependency updates. The Nix binary retains its Nix runtime closure and is not a static executable.
- Keep CI and publication workflows unchanged unless explicitly requested; preserve existing triggers (`publish.yml.disabled` on `v<version>` tags via npm OIDC, `flakehub-publish-rolling.yml.disabled` on `main` pushes). Keep `private: true` and disabled workflows until configured.
