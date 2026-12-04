<!-- pdac-scope: cited -->

# Verification

- Reviewed the actual source-bound CI44407320873 E2E job135165993390 log: 43 cases with zero errors, failed, skipped or not-run cases, plus two separate metadata cases. Recent nightly47257698493 skipped every test job and supplies no new runtime proof.
- Generated 20 actual ProductShape inspection reports and the linked 19-claim matrix across all ten contexts. No accepted product artifact changed.
- The new public claim/interface regression initially failed against the old product map (9 existing tests passed, one new test failed). All 11 current static tests now pass, including source, canonical report and selected-manifest bindings.
- Actual Chromium rendering and navigation pass for Spanish and English at1280x900 and375x812: ten visible contexts, no horizontal overflow, keyboard-operable evidence details, correct locale route preservation and no page errors. Four candidate documentation screenshots are retained under docs/research/issue-338/; these are not application runtime screenshots or human acceptance.
- Local frontend lint, all68 tests and production build pass with react-router8.5.3/cross-spawn7.1.2. The real strict audit reports zero high/critical findings and eight moderate findings; no exception is active. Twelve targeted audit-gate regressions pass.
- Strict validation of this OpenSpec change, current ProductShape citations, Markdown and diff checks pass. Required Lighthouse foundation checks pass; existing recommended unconfigured integrations are unchanged.
- Exact-head remote CI remains a delivery gate. No production deployment, global automation activation, native passed-stage receipt, merge approval or fluent-human translation acceptance is claimed.

<!-- pdac:cite id="QR-LOCALIZATION" digest="sha256:defb01ff947a5d42bdc3b6b2fe7d58c7d3aead62e91f759c0118f40749654ddf" -->

<!-- pdac:cite id="CON-NO-COMPLIANCE-CLAIM" digest="sha256:a5035db4daaf71d39067c492306313089d3916634c536c81b4b91e41c7452492" -->

The first exact-head CI47364912242 correctly failed the existing filesystem security scan on root tooling DOMPurify3.4.17 (CVE-2026-144292); the original failed receipt is retained. The root audit also identified vulnerable cross-spawn/ws transitive packages. Compatible exact root overrides patch those transitive dependencies without upgrading the pinned Lighthouse/OpenSpec providers or changing audit thresholds. A fresh exact-head CI must qualify this correction.
