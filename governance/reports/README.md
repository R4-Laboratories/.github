# Governance evidence snapshots

The
[2026-11-22 root-document inventory](2026-11-22-root-document-inventory.json) is
the first Foundation-wide, read-only repository observation.

It covers 39 non-archived repositories visible to the connected account: 35
public repositories, reported individually, and four private repositories,
reported only as an aggregate. Three archived public repositories are identified
but were not checked for document presence.

In the 39 non-archived repositories, direct root-path checks found:

- **3** root `GOVERNANCE.md` files, including one empty file and one containing
  unresolved owner decisions. **36** did not have that root path.
- **10** root `SECURITY.md` files, including one with unresolved owner
  decisions. **29** did not have that root path.
- The Foundation's own governing document is at
  [`governance/GOVERNANCE.md`](../GOVERNANCE.md), not a root file.

These are **file-presence observations**, not compliance judgments. The
Foundation v2.2 minimum-file matrix differs from Qortara's mandatory
repository-onboarding requirements. Applying the stricter baseline requires the
applicable owner decision and actual runtime qualification.

Known Qortara-managed entrypoints and initialized journals were examined in the
Template and UORust repositories. File presence alone does not authenticate
owner acceptance or demonstrate completed runtime checks.

Neither current branch rulesets nor effective required check names were
independently read back for the full organization. All platform enforcement,
complete Qortara qualification and measurable financial ROI remain unknown.

Use [Conformance Reporting](../CONFORMANCE_REPORTING.md) to interpret
observations and [Change Impact](../CHANGE_IMPACT_TEMPLATE.md) to record
verified before/after benefits. Track the remaining organization-wide audit in
[issue #19](https://github.com/UOR-Foundation/.github/issues/19).
