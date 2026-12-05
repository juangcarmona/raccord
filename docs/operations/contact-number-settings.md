# Contact numbering

Open **Contact numbering** in the application navigation. The page requires the existing Workspace organization configuration permission; users without it cannot read or change the settings through the page or API.

The optional prefix is fixed text. The current number is the last value considered used, so saving prefix `C-` and current number `104` makes the next automatic identifier `C-105`, or the next available value if that identifier is already assigned. Counters have no zero padding. Existing contacts retain their numbers, including custom identifiers, and unique custom numbers remain available when creating or editing contacts.

A fresh installation starts with an empty prefix and current number `0`. The additive database migration initializes an existing installation from its largest entirely numeric contact identifier. It preserves contact identifiers, IDs and references, and retains the historical sequence. Very large counters travel as decimal strings to preserve their exact value. Prefix and number together must fit the existing 64-character contact-number capacity; reaching that limit produces an explicit error and rolls back creation.

Saving also records an audit event. Another settings save or an automatic allocation can make an open form stale. A rejected stale save preserves the typed values: use **Reload settings** to load the actual configuration before trying again. Configuration changes affect future contact assignments only; they do not change project or invoice numbering.

The real browser journey `ContactNumberSeriesJourney_Should_ConfigureFutureContactNumbers` covers saving, reloading, future allocation and existing-number preservation, with desktop and mobile captures. API regressions also cover permission denial, optimistic concurrency, occupied identifiers, concurrent creation, exact large counters, failed-write rollback, upgrade preservation and repeatable demo initialization.
