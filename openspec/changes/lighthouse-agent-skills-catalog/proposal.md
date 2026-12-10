<!-- pdac-scope: none reason="Repository tooling, agent guidance and CI pins only; no product behavior or canonical product-model changes." -->

# Proposal

## Why

Raccord's repository baseline and worker workflow sources still referenced the Lighthouse packages that predate the published 18-method skill catalog. The reviewed catalog release is now available, so the repository can adopt its exact package lineage and give contributors clear, repository-specific guidance without changing product behavior.

## What Changes

- Pin the published Lighthouse CLI, SDLC and compatible UI versions, and install the catalog's skills, resources, licenses and two Lighthouse compositions from the exact selected package release.
- Refresh existing SDLC workflow sources through the package-owned installer and regenerate their lock files with the installed `gh aw` compiler, preserving existing route opt-ins, pauses, permissions and consumption caps.
- Document which methods apply to implementation, interface design, agent instructions, human prose and repository preparation, while keeping lifecycle commands and review closure contracts authoritative.
- Record the current ProductShape and ArcShape Lighthouse-integration gap without creating or changing product or architecture models.

## Capabilities

### New Capabilities

None. This change only updates repository tooling, documentation and workflow package references; no product or delivery behavior contract is introduced.

### Modified Capabilities

None.

## Impact

This changes exact development-tool dependencies, Lighthouse-managed repository projections, catalog files under `.agents/skills/`, SDLC workflow source and compiler-generated lock files, and repository-local development guidance. It does not change application code, APIs, persistence, runtime product behavior, ProductShape model files, ArcShape architecture decisions, credentials, workflow activation or deployments. The root package is tooling-only and the selected published packages share the reviewed Lighthouse release lineage.
