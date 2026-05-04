# Secrets handling pattern (M0)

This is the baseline pattern for how secrets and configuration enter the Applyz codebase. It is intentionally simple — M1 will pick a production secret store once we know the real deploy target.

## Three buckets

Every value used by the app falls into one of three buckets. Pick the bucket first; the storage location follows from the bucket.

### 1. Public (browser) values

Anything safe to ship to the user's browser.

- **Examples**: app name, public site URL, public feature flags, analytics IDs that are designed to be public, public API base URLs.
- **Storage**: documented in `.env.example` with the `VITE_` prefix, set via local `.env` (gitignored) or via the build environment in CI.
- **Vite contract**: only variables with the `VITE_` prefix are exposed to client code. This is enforced by Vite at build time.
- **Rule**: never put a secret here. Anything `VITE_`-prefixed is effectively published.

### 2. Build-time-only values (private)

Values used while building the artifact, but never bundled into client code.

- **Examples**: a private NPM registry token, a Sentry source-map upload token, a private package auth token.
- **Storage**: GitHub Actions repo secrets, exposed to the build step via `env:` in the workflow.
- **Local dev**: declared in `.env.example` _without_ the `VITE_` prefix; developers copy values into a local `.env` (gitignored).
- **Rule**: never reference these from source files that get bundled to the client. Use them only in build scripts or workflow steps.

### 3. Runtime server-side values

Secrets the server reads at runtime — DB connection strings, model provider API keys, signing keys.

- **At M0**: there is no server. We deliberately have no runtime secrets to store.
- **At M1+**: the deploy target will dictate the secret store (e.g., Vercel/Cloudflare/Fly env vars, or a managed store like Doppler / 1Password Connect / a cloud secret manager). Document the choice in the M1 architecture doc.
- **Rule**: never bake runtime secrets into the build artifact. The browser-side bundle must not contain server-side keys.

## What lives in `.env.example`

`.env.example` is a _template_, not a secret. It is committed and shows every variable the app may consume locally, with placeholder values. Two principles:

1. Every variable used in code or CI **must** appear here so a new contributor can `cp .env.example .env` and run.
2. **Never put real values in `.env.example`.** It is committed.

## What lives in `.env`

`.env` (and `.env.local`, `.env.*.local`) are _gitignored_ — see `.gitignore`. Only on a developer machine. Real values for local dev go here.

## What lives in GitHub Actions secrets

CI/build secrets — anything CI needs that should not leak — live in **`Settings → Secrets and variables → Actions`** on the GitHub repo. They are accessed in workflows via `${{ secrets.NAME }}` and surfaced into a step via `env:`.

Currently the only CI secret in use is the `GITHUB_TOKEN` automatically provided to workflows. The Pages deploy uses OIDC, no custom token required.

## How to add a new secret

1. Decide which bucket it belongs to (above).
2. Add a placeholder line to `.env.example` (and the README if it changes the dev setup).
3. Set the real value:
   - bucket 1 / 2 locally → in your `.env`
   - bucket 2 in CI → in the repo's Actions secrets
   - bucket 3 → revisit when M1 picks a runtime secret store
4. Reference it from code (`import.meta.env.VITE_FOO` for client, `process.env.FOO` for build scripts) or from the workflow (`env: FOO: ${{ secrets.FOO }}`).

## Things that must never happen

- Committing `.env`. The `.gitignore` blocks the common names; do not work around it.
- Logging a secret value. If you need to log "this thing is set", log a boolean or a hash prefix.
- Putting a real key in `.env.example` "just to test" — it ends up in git history.
- Pasting secrets into Paperclip / Slack / chat. Use the GitHub UI or `gh secret set`.

## Operational hooks (M1 work)

These are tracked as M1 deferrals, not M0 gaps:

- Pre-commit secret scanning (e.g., `gitleaks`).
- Required CI secret review on PR before deploy.
- Production secret rotation policy.
- A real runtime secret store, once the M1 deploy target is chosen.
