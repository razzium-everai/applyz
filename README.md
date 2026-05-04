# Applyz

> Engineering foundation (M0) — a deliberately throwaway hello-world that proves we can ship code end-to-end.

This repo is the seed of Applyz' codebase. Right now it serves a single page so we can prove the pipeline (repo → CI → deploy → public URL) works. The real product stack is decided in M1; expect this scaffold to be replaced.

- **Stack**: [Vite](https://vitejs.dev/) + TypeScript (vanilla — no framework)
- **Tests**: [Vitest](https://vitest.dev/)
- **Format**: [Prettier](https://prettier.io/)
- **CI**: GitHub Actions (`.github/workflows/ci.yml`)
- **Deploy target**: [GitHub Pages](https://docs.github.com/en/pages) (auto-deploys from `main`)

## Prerequisites

- Node.js **20.11+** (recommended via [nvm](https://github.com/nvm-sh/nvm))
- pnpm **9** — `corepack enable && corepack prepare pnpm@9.12.3 --activate`

## Quick start

```bash
git clone https://github.com/razzium-everai/applyz.git
cd applyz
pnpm install
pnpm dev          # http://localhost:5173
```

## Common scripts

| Command             | What it does                                                               |
| ------------------- | -------------------------------------------------------------------------- |
| `pnpm dev`          | Start the Vite dev server with HMR.                                        |
| `pnpm build`        | Type-check, then build the static site to `dist/`.                         |
| `pnpm preview`      | Serve the built site locally to spot-check the deploy artifact.            |
| `pnpm typecheck`    | Run `tsc --noEmit`.                                                        |
| `pnpm test`         | Run the Vitest suite once.                                                 |
| `pnpm test:watch`   | Run Vitest in watch mode.                                                  |
| `pnpm format`       | Apply Prettier formatting.                                                 |
| `pnpm format:check` | Verify formatting (used by CI).                                            |
| `pnpm ci`           | Run the full CI pipeline locally: typecheck + format:check + test + build. |

If you're about to push a change, run `pnpm ci` first — it mirrors what the GitHub Actions workflow runs.

## CI

Every push to any branch and every PR to `main` runs `.github/workflows/ci.yml`:

1. Install dependencies (`pnpm install --frozen-lockfile`)
2. Typecheck (`pnpm run typecheck`)
3. Format check (`pnpm run format:check`)
4. Test (`pnpm run test`)
5. Build (`pnpm run build`)

On `main`, the workflow also uploads the build artifact and deploys it to GitHub Pages.

## Deployment

`main` auto-deploys to GitHub Pages via the `deploy` job in `.github/workflows/ci.yml`. The public URL is set by GitHub once Pages is enabled on the repo (`Settings → Pages → Source: GitHub Actions`).

Expected URL pattern: `https://razzium-everai.github.io/applyz/`

To force a redeploy without a code change, run the `CI` workflow manually from the Actions tab (`workflow_dispatch`).

## Secrets

See [`docs/secrets.md`](docs/secrets.md) for the secrets-handling pattern. TL;DR:

- Local dev: copy `.env.example` to `.env` (gitignored). Browser-exposed vars must be prefixed `VITE_`.
- CI/deploy: secrets live in **GitHub Actions repo secrets**, never in `.env` or in the repo.
- Never commit `.env`, API keys, or tokens. The default `.gitignore` keeps `.env*` out except the example.

## Repo conventions (M0 baseline)

- TypeScript `strict` is on; do not loosen it without justification in the PR.
- Prettier is the only formatter; ESLint is intentionally not configured at M0.
- Tests live next to source as `*.test.ts`.
- Keep dependencies minimal until M1 picks the real stack.

## Trade-offs deferred to M1

This scaffold is intentionally minimal. The following are _known gaps_, tracked in the M0 plan document on the Applyz issue board (`APP-2`), and will be closed in M1:

- Repo is **public** so GitHub Pages works on the free plan; the real product code repo will be private.
- Repo is owned by `razzium-everai` (CTO's GitHub identity); a real Applyz GitHub org will be created and ownership transferred.
- No ESLint, no Husky, no commit hooks, no branch protection.
- No real backend, auth, data layer, observability, or model providers.
- Secrets pattern is documented but no production secret store is wired up — that's a deploy-target-specific decision deferred to M1.

## License

Unlicensed for now (private internal use). M1 will set a license once distribution is decided.
