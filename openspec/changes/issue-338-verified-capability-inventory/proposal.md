<!-- pdac-scope: cited -->

# Verified public capability inventory

## Why

Issue #338 refinement stopped because the worker lacked a current claim-to-behavior and successful-evidence matrix. Audit #277 is closed, but closure alone does not establish a public claim. Materialize the relevant provider reports and map bounded claims to actual source, selected tests and a completed non-skipped suite.

## What Changes

- Present the verified slice of all ten contexts in Spanish and English, distinguishing browser workflows from API-only workflows and naming explicit remaining gaps.
- Link each claim to its canonical definition, test and immutable successful execution. Keep the existing reviewed synthetic invoice screenshot and its original provenance.
- Retain source/review dates and a reviewer evidence matrix, including the actual 43-case suite at unchanged main58c3cf4.
- Verify the static site, reference integrity and actual desktop/mobile rendering. Produce a tested PR and preview; production publication and fluent-human translation acceptance remain separate owner gates.

## Capabilities

### New Capabilities

- `verified-public-capability-inventory`: evidence-bound public information about the implemented slice of each context.

### Modified Capabilities

None. Application behavior, APIs, persistence and accepted product artifacts are unchanged.

## Impact

`src/public-site/`, a source-linked report under `docs/research/`, and this OpenSpec change. No new production dependency, workflow activation, credential action or deployment. The existing public-information scope in #338 needs no new application Product Change.

## Product definition review

The full graph was compiled read-only. The attached provider inspection report materializes each claim's canonical ID, digest, path and direct incoming/outgoing neighbors. The matrix names narrow supported slices; a referenced use case does not imply all its modeled flows exist. QR-LOCALIZATION and CON-NO-COMPLIANCE-CLAIM constrain every public page. Numbering settings, full planning/catalog screens, general invitations, quote acceptance and authority submission stay in their existing follow-ups. No model file is modified.

<!-- pdac:cite id="QR-LOCALIZATION" digest="sha256:defb01ff947a5d42bdc3b6b2fe7d58c7d3aead62e91f759c0118f40749654ddf" -->
<!-- pdac:cite id="CON-NO-COMPLIANCE-CLAIM" digest="sha256:a5035db4daaf71d39067c492306313089d3916634c536c81b4b91e41c7452492" -->

## Required security maintenance discovered during qualification

The full audit on 2026-12-04 reports cross-spawn critical/high advisories and react-router high advisories; the historical picomatch approval expired on 2026-11-24 and is not extended. Update the existing dependencies to patched compatible releases, retire the expired configuration, retain the raw report and restore an unconditional high/critical gate. Regression tests must show that neither the former advisory nor a malformed or understated report can pass. Application contracts and the accepted product model remain unchanged; full candidate CI requalifies the updated dependencies.

## Owner-approved architecture tooling migration

On 2026-12-04 the owner explicitly approved replacing the retired architecture-docs tool as the remaining qualification prerequisite. Use the already installed ArcShape 0.4.0, its twelve section-directory Markdown layout and the root patched dependency graph. Retire the local renderer copy and its independent lock, migrate every active workflow caller, and retain an original small canonical-token theme integration with drift tests and real browser captures. Preserve authored diagram semantics, rendering sanitization, accessibility, workflow publication conditions and historical evidence; no production execution is authorized.
