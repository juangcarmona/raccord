<!-- pdac-scope: cited -->

# Verified public capability inventory

## ADDED Requirements

### Requirement: Claims distinguish available interfaces from remaining work

The public product page SHALL group reviewed capability slices under all ten existing contexts in both locales, label each implemented slice as browser or API-only, and list an explicit remaining gap without presenting that gap as implemented.

#### Scenario: An API-only capability is inspected

- **WHEN** a visitor reads an equipment, warehouse or crew capability verified through API requests
- **THEN** its interface is labeled API-only and its pending browser/catalog/planning scope is visible

### Requirement: Every claim retains source and successful verification

Each listed capability SHALL reference its existing canonical product artifact, implementation source, selected test and an immutable successful synthetic execution with no skipped test cases. The evidence SHALL retain the inspected source revision and verification date; a skipped workflow SHALL NOT count as a successful test execution.

#### Scenario: A reviewer follows a public capability

- **WHEN** the reviewer expands its evidence details
- **THEN** the canonical definition, source test and actual successful execution are reachable and the review matrix describes the bounded claim

### Requirement: Existing publication and maturity boundaries remain visible

The site SHALL preserve its synthetic-image provenance, self-hosting, authentication, no-hosted-demo and legal/tax maturity disclosures in Spanish and English. Producing a PR or preview SHALL NOT publish to production or establish owner or fluent-human acceptance.

#### Scenario: A preview is qualified

- **WHEN** the candidate pages pass static and desktop/mobile browser checks
- **THEN** a reviewable candidate is available while production publication remains owner-gated

### Requirement: Architecture qualification uses the maintained provider

The repository SHALL build architecture evidence with the installed pinned ArcShape provider from its canonical section-directory Markdown layout, retain shared canonical visual tokens and accessible diagrams, and contain no executable copy or independent dependency lock for the retired architecture-docs tool. Pull-request qualification SHALL retain browser captures without deploying to production.

#### Scenario: An architecture snapshot is qualified

- **WHEN** a pull request changes the architecture source, theme integration or provider dependency lock
- **THEN** the workflow validates the source, builds with ArcShape, checks the canonical theme and retains actual browser evidence while the existing publication conditions remain intact

<!-- pdac:cite id="QR-LOCALIZATION" digest="sha256:defb01ff947a5d42bdc3b6b2fe7d58c7d3aead62e91f759c0118f40749654ddf" -->
<!-- pdac:cite id="CON-NO-COMPLIANCE-CLAIM" digest="sha256:a5035db4daaf71d39067c492306313089d3916634c536c81b4b91e41c7452492" -->
