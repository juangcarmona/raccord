<!-- pdac-scope: none reason="Verification of a repository-tooling and workflow update with no product-semantic changes." -->

# Tasks

## 1. Pin and install the catalog

- [x] 1.1 Pin the exact published Lighthouse CLI `0.15.1`, SDLC `0.33.0` and compatible UI `0.2.2` versions; verify `npm ci` resolves the published dependency graph.
- [x] 1.2 Apply the Lighthouse all-scope upgrade; verify the `juangcarmona/skills` revision, 18 methods, all 70 files and ownership hashes, the two compositions and 18 MIT license files.
- [x] 1.3 Run Lighthouse verification and a second all-scope dry run; verify the second dry run reports no changes.

## 2. Refresh workflow package references

- [x] 2.1 Update installed SDLC workflow sources with the package-owned installer; review opt-ins, pauses, permissions, timeouts, run caps, Raccord's `plan` profile and package-introduced retention/schedule changes.
- [x] 2.2 Compile the workflow sources with the installed `gh aw` compiler; verify all nine generated locks compile and contain no stale SDLC pin.

## 3. Document repository guidance and validate

- [x] 3.1 Document method selection, repository canonical paths and ProductShape/ArcShape integration gaps; verify no product or architecture model was created or changed.
- [x] 3.2 Run the repository's Lighthouse, OpenSpec, .NET, frontend and dependency-license checks; record the moderate NuGet audit blocker, two unrelated E2E failures, four low root npm advisories, unavailable local actionlint and pending external CI separately.
