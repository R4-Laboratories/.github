# Governance evidence snapshots

The
[2026-11-22 root-document inventory](2026-11-22-root-document-inventory.json) is
the first Foundation-wide, read-only repository observation.

The
[2026-11-22 tier and file control snapshot](2026-11-22-tier-and-file-controls.json)
extends the first inventory with live GitHub topic search, more root document
paths, recognized license variants, and code-owner coverage. All 42 accessible
repositories are represented without disclosing private names.

The expanded scan found **11 repositories without required tier and status
topics**, and **five currently Tier 1/2 repositories without a CODEOWNERS file**
in any of GitHub's supported locations. Nine public repositories with no root
LICENSE have existing MIT and Apache license texts, so they must not be marked
unlicensed or automatically relicensed.

GitHub can inherit default community health files from the Foundation's public
`.github` repository, whereas license files cannot be inherited. The snapshot
reports direct file presence separately from effective inherited policy,
qualified Qortara runtime checks, and GitHub branch-protection evidence.

The
[2026-11-22 ruleset and branch-control snapshot](2026-11-22-ruleset-discovery.json)
reads all 35 non-archived public repositories' ruleset lists, all 38 listed
ruleset details, and current main-branch protection metadata. Private
repositories appear only as an aggregate. Of 23 classified Tier 1-3 public
repositories, **12** expose a required CI context through an active ruleset or
enabled classic branch protection; **11** do not. Six public main branches are
currently unprotected. These are configuration findings, not proof of Qortara
host acceptance, successful product behavior, or measured ROI. See
[required CI remediation #28](https://github.com/UOR-Foundation/.github/issues/28).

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

The initial document-only inventory did not read branch rulesets. The later
ruleset report records their configured names and conditions, but cannot prove
that each required check has executed successfully, that Qortara approved an
operation, or that a deployment works. Measured financial ROI remains unknown.

Use [Conformance Reporting](../CONFORMANCE_REPORTING.md) to interpret
observations and [Change Impact](../CHANGE_IMPACT_TEMPLATE.md) to record
verified before/after benefits. Track the remaining organization-wide audit in
[issue #19](https://github.com/UOR-Foundation/.github/issues/19).
