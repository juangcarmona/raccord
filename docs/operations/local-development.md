# Local development

## Prerequisites

- .NET SDK 10.0.100 or newer feature band (see `global.json`)
- Node.js ≥ 24.15 (or ≥ 22.22.2) and npm
- Docker (for PostgreSQL, Azurite and integration tests)

## Run everything with .NET Aspire

```bash
dotnet run --project src/Raccord.Aspire --launch-profile http
```

The AppHost starts PostgreSQL and Azurite (with volumes), runs the `migrations` resource (`migrate --seed-demo`, fictional demo data), then the API and the Vite dev server. Open the dashboard link printed in the console to reach the frontend, logs and traces. The `http` profile sets `ASPIRE_ALLOW_UNSECURED_TRANSPORT` for local use only.

## Run with Docker Compose

See [self-hosting](self-hosting.md). Useful to test the production image locally.

## Run pieces individually

```bash
dotnet run --project src/root/Raccord.Web -- migrate --seed-demo
```

```bash
dotnet run --project src/root/Raccord.Web
```

Both need `ConnectionStrings__raccord` (for example via `dotnet user-secrets` or an environment variable). Then, in `src/Raccord.Frontend`:

```bash
npm ci
```

```bash
npm run dev
```

Vite proxies `/api` and `/health` to `RACCORD_API_URL` (default `http://localhost:5194`).

On a fresh installation, the migration/setup flow creates an editable VAT scheme for the `General` class with a dated 21% reference value and its official source. Manage VAT classes and schemes at `/settings/vat`; per-class schemes must contain a mapping for the class selected on a project line, and saved lines retain their effective-rate snapshot. Verify the treatment for each transaction; the initial value does not classify all operations, imply tax compliance, or set a discount.

## Tests and checks

```bash
dotnet test Raccord.slnx
```

Integration tests start a PostgreSQL container through Testcontainers and create one database per test, released when its API fixture is disposed. In an isolated worker, RACCORD_TEST_DATABASE may point to its disposable test server instead; fixture initialization verifies the connection and does not fall back or skip failed checks. Never set this variable to a production or shared application database.

Formatting is enforced by CSharpier (C#) and Prettier (frontend code and configuration) — no `dotnet format`. Markdown is linted, not reformatted, by markdownlint-cli2 with the repository-root `.markdownlint-cli2.jsonc`: write each prose paragraph and list item on one source line, never hard-wrapped (custom rule `no-hard-wrapped-prose` in `.markdownlint-rules.cjs`).

```bash
dotnet tool restore
dotnet csharpier check .
```

In `src/Raccord.Frontend`: `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`, `npm run format:check`. From the repository root: `npx -y markdownlint-cli2@0.23.3` (add `--fix` to apply the automatic fixes). It runs pinned through `npx`, like `@prodshape/cli` and OpenSpec, rather than from `package.json`.

### Git hooks (auto-installed on build)

The first `dotnet build` after cloning installs husky hooks (`git config core.hooksPath .husky`):

- **pre-commit**: CSharpier on staged `.cs` files, then lint-staged (ESLint `--fix` + Prettier for code and configuration, `markdownlint-cli2 --fix` for Markdown).
- **commit-msg**: [conventional commits](https://www.conventionalcommits.org/) with types `feat, fix, chore, docs, refactor, test, ci`.

Every commit-time gate is mirrored in CI's `lint` job, so bypassing locally (`HUSKY=0 git commit ...` or `--no-verify`) still produces a red build before merge.

### End-to-end journeys

`tests/Raccord.EndToEndTests` boots the whole Aspire AppHost (fresh session Postgres) and drives the real SPA with Playwright. Docker must be running:

```bash
node src/public-site/build.mjs
dotnet test tests/Raccord.EndToEndTests/Raccord.EndToEndTests.csproj -c Release --filter "Quarantine!=true"
```

Build the public homepage first so the E2E project can copy `src/public-site/dist/` into its output directory before the AppHost starts.

When RACCORD_TEST_DATABASE is supplied, the browser fixture creates its own database and document directory and configures the real AppHost in Testing mode with an external connection and FileSystem document storage. The test process removes both after the run; normal development keeps the PostgreSQL/Azurite containers. CHROMIUM_PATH may select an already installed Chromium executable instead of downloading a second browser. The worker environment and disposable server are provisioned by Lighthouse, with no workload access to the Docker socket.

The PR-blocking selection is pinned by `tests/Raccord.EndToEndTests/per-pr-selection.txt`; regenerate it after adding or renaming journeys:

```bash
bash .github/scripts/check-e2e-selection.sh --update
```

Set `PLAYWRIGHT_CAPTURE_EVIDENCE=true` when running the E2E assembly directly to save a success checkpoint and a video for browser journeys alongside the normal trace/failure evidence under `playwright-artifacts/`. API-only journeys retain their result and trace without unrelated screenshots or video. Both PR CI and the hosted evidence workflow enable capture and upload the artifacts grouped by bounded context.

### Security and license gates

The CI `security` job runs TruffleHog (secrets in history since the base), Semgrep (`.semgrep/` in-repo rules + OWASP/secrets registry sets) and Trivy; the `sbom` job Trivy-scans the built image, publishes the Syft SPDX SBOM, and enforces the license allowlist via `tools/dependency-licenses`. To run the license check locally:

```bash
dotnet run --project tools/dependency-licenses/dependency-licenses.csproj -- --check
```

### OpenSpec changes

Every meaningful change ships an OpenSpec change under `openspec/changes/` (proposal, tasks, capability deltas). PDaC (`docs/product/`) stays the product-model source of truth. Validate locally:

```bash
npx -y @fission-ai/openspec@1.15.0 validate --all --no-interactive
```

### Lighthouse skills and repository preparation

The selected Lighthouse catalog is pinned in `lighthouse.json`, `package.json` and `.lighthouse/skills.json`; the latter records all 18 methods, their resources and the upstream revision. Select `write-maintainable-code` for implementation, `design-interfaces` for interface work, `write-for-llms` for agent-facing instructions and `write-like-human` for human-facing prose; use `review-pr` for candidate review while retaining the existing `/review` delivery-closure contract. Lifecycle commands remain wrappers that compose applicable skills rather than replacing their gates.

Use the Lighthouse repository-preparation composition for repository guidance. Product authority remains ProductShape's configured `docs/product/` model, and architecture authority remains the installed ArcShape tooling plus canonical material under `docs/architecture/arc42/` and `docs/architecture/architecture-rules.md`; do not create substitute models or documents from absent Lighthouse pins. The Lighthouse manifest currently leaves `integrations.productShape` and `integrations.arcShape` unset, so these repository authorities are not registered as Lighthouse integrations even though ProductShape configuration/model files and the ArcShape CLI package are present. Package installation and local verification do not establish worker adoption or operational activation.

## Changing the API contract

After changing endpoints or contracts, regenerate the OpenAPI document and TypeScript types and commit both (CI checks drift):

```bash
npm run api:generate --prefix src/Raccord.Frontend
```

## Changing the database model

```bash
dotnet tool restore
```

```bash
dotnet ef migrations add <Name> --project src/modules/Invoicing/Raccord.Modules.Invoicing --startup-project src/root/Raccord.Web --output-dir Persistence/Migrations
```

Review the generated migration; keep the append-only triggers intact; add data backfills when adding constraints to existing tables.
