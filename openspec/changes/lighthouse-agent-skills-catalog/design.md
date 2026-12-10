<!-- pdac-scope: none reason="Repository tooling and workflow migration only; product semantics and canonical models are unchanged." -->

# Design

## Decisions

- Use the exact published Lighthouse CLI `0.15.1` and SDLC `0.33.0` pair because its package metadata and verified tarballs contain the catalog migration; pin the compatible UI `0.2.2` required by the CLI release. Do not silently use `latest`, source checkouts or temporary package tarballs.
- Let the Lighthouse upgrade command own managed projections and skill ownership hashes. Let the SDLC package installer own workflow sources, and let `gh aw compile` own generated workflow locks.
- Keep the 18 upstream skills and their references/resources/licenses at the catalog's recorded immutable skills revision. Do not load or restore material from the prohibited `juangcarmona/agent-toolkit` source.
- Preserve existing lifecycle routes and gates, command contracts, profile selection, ProductShape source-of-truth, ArcShape architecture authority, product models and architecture decisions. Do not adopt new labels, enable optional capabilities or activate repository automation.
- Use repository-local documentation for the method-selection map and adoption-gap report instead of editing the Lighthouse-generated `LIGHTHOUSE.md` or inventing a tracked `AGENTS.md` absent from the current main branch.

## Workflow reconciliation

The package-owned update changes worker package pins to the published SDLC version, lengthens retained evidence artifacts to 90 days and moves router reconciliation from five-minute to thirty-minute scheduling. It adds separately gated budget inputs and an owner-only manual-recovery path, while retaining automation and feature-specific opt-ins, `future` pauses, owner checks, permissions and existing run-budget configuration. These upstream behavior changes must be reviewed as source changes; installing the files does not enable any repository variable or run a workflow.

The implementation workflow has a Raccord-specific `LIGHTHOUSE_MODEL_PROFILE: plan` override recorded in the process ledger. Restore that source-level setting after package installation and regenerate its compiler lock; do not treat it as a generated-file edit.

## Verification findings

`dotnet tool restore`, CSharpier, the dependency-license policy and all non-E2E solution test assemblies passed; the package-audit override was local-only. The required restore without that override is blocked because the unchanged main baseline treats GHSA-47j5-f64q-w7xc for Identity packages `10.0.13` as a warning-as-error. After building the public site, the full 43-case E2E assembly reported 41 passed and two failures in unchanged contact-tag filtering and role-journey navigation. Root `npm audit` reports four low findings through the existing ArcShape/Mermaid dependency; no moderate, high or critical root npm findings were reported. The workflow compiler built all nine locks and the GitHub workflow AST lint passed with existing warnings; its default actionlint phase could not run because the actionlint binary is unavailable. External PR CI is pending and must be assessed on the pushed candidate head.

The package dependency requires Lighthouse UI `0.2.2`; update the selected UI declaration to match the package's exact compatibility dependency. Keep the existing ProductShape and ArcShape integration pins unset because local package installation and canonical files do not establish Lighthouse provider adoption.

## Authority gap

Raccord has `.product/config.yaml`, a `docs/product/` model and ProductShape tooling available through the selected Lighthouse package dependencies; it also has the ArcShape CLI package and canonical architecture material under `docs/architecture/`. The `lighthouse.json` integrations remain null, so Lighthouse does not declare or verify those providers as adopted. This update records that gap and leaves provider adoption, model acceptance and architecture authority unchanged.
