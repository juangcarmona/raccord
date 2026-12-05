<!-- pdac-scope: cited -->

# Contact-number settings

## ADDED Requirements

### Requirement: Authorized users can configure future contact numbering

The application SHALL expose the approved prefix and current-number configuration through the existing Workspace configuration permission in API and browser UI. Invalid or stale saves SHALL leave the active setting unchanged and tell the user to reload after a conflict.

#### Scenario: An administrator saves a series

- **WHEN** an authorized administrator changes the prefix and current number with the current version
- **THEN** the setting and its audit event are persisted atomically and later automatic contacts use that series
- **AND** existing contact numbers remain byte-for-byte unchanged

#### Scenario: A stale or unauthorized save is attempted

- **WHEN** another operation changed the series after loading, or the actor lacks configuration permission
- **THEN** the save is rejected without changing the series or persisting an audit success

### Requirement: Allocation preserves unique contact identifiers

All Contacts creation routes SHALL allocate the next unused unpadded decimal value with the configured static prefix when a number is omitted, support unique supplied values and prevent duplicate assignment under concurrent creation. Migration SHALL initialize from the highest numeric existing identifier without renumbering records.

#### Scenario: Concurrent contacts are created with an occupied next value

- **GIVEN** prefix C-, current value104 and an existing C-105 identifier
- **WHEN** two contacts are created concurrently without supplied numbers
- **THEN** distinct available values after104 are assigned and C-105 is skipped
- **AND** existing contact identifiers and issued document snapshots remain unchanged

#### Scenario: A pre-existing installation upgrades

- **WHEN** the additive migration runs over numeric and custom contact identifiers
- **THEN** the current value is the highest numeric identifier, or zero if none exists, with an empty prefix
- **AND** original identifiers and document references remain unchanged

### Requirement: Settings retain accessible bilingual browser evidence

The form SHALL use shared components and Spanish/English messages, preserve a clear reload path after conflicts, and have a selected real browser journey covering settings, future allocation and prior-number continuity.

#### Scenario: The administrator configures the next contacts

- **WHEN** the browser journey saves the series and creates a synthetic contact
- **THEN** the new identifier follows the setting, a prior identifier remains unchanged and real candidate screenshots are retained

<!-- pdac:cite id="UC-WSP-CONFIGURE-CONTACT-NUMBER-SERIES" digest="sha256:d7b20b9fb1594516f238f61f81bdee41d519563ca44b9b56dd5a9030b4904004" -->
<!-- pdac:cite id="FR-WSP-030" digest="sha256:3106f257093a9439e1653c31c1876a6945d04ea9e4880be382388d0a9c41253d" -->
<!-- pdac:cite id="BR-WSP-CONTACT-NUMBER-SERIES-CONFIGURATION" digest="sha256:d6491901cbe82003e5ce323b7a979d0a2a6c33be2383d97e5db0f65920206371" -->
<!-- pdac:cite id="SB-WSP-CONTACT-NUMBER-SERIES-ALLOCATION" digest="sha256:1c6c3ce42e36bc172f3b6e66bc595e0223a0673b03bfe62dba9978176a0f21f7" -->
