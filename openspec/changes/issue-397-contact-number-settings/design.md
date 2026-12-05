<!-- pdac-scope: cited -->

# Design

## Ownership and persistence

Use the existing installation database boundary and Workspace configuration permission. A singleton Workspace series holds a static prefix and canonical unpadded decimal counter; initialize it from the maximum numeric Contacts identifier, or zero when none exists. Retain all original contacts and the historical legacy sequence for migration/rollback compatibility.

Represent the counter as a decimal string in HTTP and storage, validating with bounded BigInteger parsing and using PostgreSQL numeric arithmetic for incrementing. Contact identifiers already allow 64 characters, so reject settings or exhaustion beyond that existing capacity. This preserves existing numeric identifiers larger than Int64 and avoids JavaScript precision loss. Prefixes are trimmed, bounded by the contact-number capacity and reject control characters; no template expansion or padding is added.

## Allocation and concurrency

Use the existing Contacts transaction unit of work for create/update and legacy customer registration. Lock the singleton series row before any number assignment, advance its counter atomically, and skip already assigned contact values. Spreadsheet imports call this atomic create operation once per row, and fictional demo initialization uses the same transaction boundary. Manual and automatic number writes share that lock; the existing unique contact-number index remains the final database guard. Failed saves roll back this operation without partial contact writes.

Workspace updates use the existing PostgreSQL xmin optimistic-concurrency pattern. Include its version in GET/PUT, reject a stale save with the existing conflict response, and persist the setting and audit event in one existing unit-of-work save. An allocation after a form load also invalidates a stale counter update. Reload/retry remains explicit in the form.

## API and interface

GET and PUT `/api/organization/contact-number-series` use the existing organization configuration edit permission. The form at `/settings/contact-numbers` uses shared controls/tokens, Spanish and English labels, current prefix/counter, save status, a preserved-value explanation and an explicit reload action for stale data. Hide the navigation and guard the route when configuration access is absent; the server remains authoritative. Regenerate the OpenAPI client with the repository script.

## Verification

Start with failing API tests for missing settings and configured allocation, then verify invalid/stale updates, authorization, custom numbers, occupied-number skipping, concurrent automatic/custom creation, future-only changes, audit persistence and migration from existing numeric/non-numeric identifiers. Verify very large decimal counters and controlled exhaustion. Add frontend behavior tests and one selected Aspire browser journey that edits the configuration, creates a contact and confirms a prior identifier remains unchanged. Run the entire required selection and current-head CI; preserve failed receipts. No human acceptance, production publication or native passed stage is inferred.

<!-- pdac:cite id="UC-WSP-CONFIGURE-CONTACT-NUMBER-SERIES" digest="sha256:d7b20b9fb1594516f238f61f81bdee41d519563ca44b9b56dd5a9030b4904004" -->
<!-- pdac:cite id="FR-WSP-030" digest="sha256:3106f257093a9439e1653c31c1876a6945d04ea9e4880be382388d0a9c41253d" -->
<!-- pdac:cite id="BR-WSP-CONTACT-NUMBER-SERIES-CONFIGURATION" digest="sha256:d6491901cbe82003e5ce323b7a979d0a2a6c33be2383d97e5db0f65920206371" -->
<!-- pdac:cite id="SB-WSP-CONTACT-NUMBER-SERIES-ALLOCATION" digest="sha256:1c6c3ce42e36bc172f3b6e66bc595e0223a0673b03bfe62dba9978176a0f21f7" -->
