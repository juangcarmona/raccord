<!-- pdac-scope: cited -->

# Configure future contact numbering

## Why

Issue #397 needs a bounded runtime slice for the already approved and provider-applied CHG-CONTACT-NUMBER-SERIES-397 in PR447. Administrators need to set the prefix and current number while existing contact identifiers remain stable.

## What Changes

Add permission-checked Workspace settings, an accessible localized browser form, optimistic settings concurrency, installation migration and concurrency-safe allocation for all Contacts creation routes. Existing custom values remain supported; occupied numbers are skipped. No accepted product artifact changes.

## Capabilities

### New Capabilities

- `contact-number-settings`: Configure the contact series and allocate future unique numbers without rewriting existing contacts.

### Modified Capabilities

None.

## Impact

Workspace owns the setting and persistence port; Contacts uses the existing infrastructure adapter to allocate numbers within its transaction. The new additive migration initializes from the highest numeric existing contact. Contracts/OpenAPI, both supported UI locales, domain/API/migration/authorization/concurrency tests and one manifest-selected Workspace/Contacts browser journey are included. No production dependency, real credential action, deployment, other numbering series or bulk renumbering. Definition integration precedes runtime activation; global automation and periodic monitoring stay disabled.

<!-- pdac:cite id="UC-WSP-CONFIGURE-CONTACT-NUMBER-SERIES" digest="sha256:d7b20b9fb1594516f238f61f81bdee41d519563ca44b9b56dd5a9030b4904004" -->
<!-- pdac:cite id="FR-WSP-030" digest="sha256:3106f257093a9439e1653c31c1876a6945d04ea9e4880be382388d0a9c41253d" -->
<!-- pdac:cite id="BR-WSP-CONTACT-NUMBER-SERIES-CONFIGURATION" digest="sha256:d6491901cbe82003e5ce323b7a979d0a2a6c33be2383d97e5db0f65920206371" -->
<!-- pdac:cite id="SB-WSP-CONTACT-NUMBER-SERIES-ALLOCATION" digest="sha256:1c6c3ce42e36bc172f3b6e66bc595e0223a0673b03bfe62dba9978176a0f21f7" -->
