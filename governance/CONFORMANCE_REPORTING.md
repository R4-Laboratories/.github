# UOR Foundation: Governance Conformance Reporting

**Protocol v0.1 | 2026-11-22 | Status: proposed reporting protocol, not a
certified organization audit.**

This report complements the authoritative
[Foundation Framework v2.2](GOVERNANCE.md) and the
[governance operating model](OPERATING_MODEL.md). Its purpose is to answer two
different questions: **What governance do we intend to apply?** and **Which
requirements are demonstrated to be in force, on what repository revision?**
Reference the
[governance inventory and rollout tracker](https://github.com/UOR-Foundation/.github/issues/19)
for remaining work.

## Evidence boundaries

Report the policy source, observed configuration, executed validation,
authorized acceptance, and deployment as **separate stages**. Never extrapolate
a sample across the whole organization.

| State                 | Meaning                                                                       | Minimum evidence                                                                      |
| --------------------- | ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| `UNKNOWN`             | Not inspected or source/authority unavailable                                 | State why no determination is possible                                                |
| `NOT_APPLICABLE`      | Control does not apply to the confirmed tier/profile                          | Exact policy/tier rule and recorded reason                                            |
| `DOCUMENTED`          | Requirement appears in policy or instructions                                 | Accepted policy source and revision; not equivalent to enforcement                    |
| `CONFIGURED`          | Live control settings match the accepted obligation                           | Timestamped effective GitHub ruleset/required contexts or local runtime configuration |
| `EXECUTED`            | Applicable qualification ran at exact current revision                        | Check IDs, commit SHA, logs/receipts, negative tests where required                   |
| `ACCEPTED`            | Authenticated accountable owner accepted the resulting change                 | Owner-accepted, revision-bound approval/evidence, not an edited Markdown claim        |
| `MERGED_AND_VERIFIED` | Change landed and intended default-branch or published behavior was read back | Merge commit, readback, current protection/qualification and representative behavior  |
| `BLOCKED`             | Required control is absent/failing, conflicting or lacks authority            | Exact failure and accountable remediation action                                      |
| `EXCEPTION`           | Specific accepted, time-/scope-bound deviation                                | Authenticated owner decision, rule, scope, expiry and compensating control            |

Stages are **not** automatically cumulative: a correctly configured check may
fail execution; a merged doc may not have been accepted as authority. Show
evidence for each claimed stage. An old green CI run or a completed pull request
is not proof of actual operational benefit.

## Published evidence snapshots

The [snapshot index](reports/README.md) links dated, source-bound observations,
starting with the [2026-11-22 root-document inventory](reports/2026-11-22-root-document-inventory.json).
The inventory is not a certification of effective controls or Qortara adoption.

## Snapshot: initial discovery (2026-11-22)

GitHub repository discovery returned **42 repository records: 39 non-archived
and 3 archived**, within the linked integration's accessible UOR-Foundation
scope. The archived names observed were `research`, `atlas-12288` and
`5-levels-of-uor`. **No Foundation-wide compliance percentage is available**;
repository topics/tiers, GitHub rulesets, all Qortara runtime checks and active
owner attestations have not been verified for all 42.

| Example                                                                 | Source-verified observation                                                                                                                                                                            | What is _not_ established                                                                                                        |
| ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------- |
| [Foundation .github](https://github.com/UOR-Foundation/.github)         | Published v2.2 baseline: 4 repository tiers; tier 1–3 PR/status checks; 0 mandatory approving reviews; minimum-file matrix                                                                             | Whether each of the 42 repositories has effective settings conforming to it                                                      |
| [UOR template](https://github.com/UOR-Foundation/template)              | Qortara managed AGENTS/CLAUDE routing, root governance and security drafts, mandatory genesis paths and Qortara pin JSON exist; root policies say `NOT_ESTABLISHED`; external lock owner-action exists | Owner acceptance of those drafts, completion of the independent lock reconciliation, and operational qualification in all clones |
| [UORust](https://github.com/UOR-Foundation/UORust)                      | Root GOVERNANCE.md names afflom as accountable owner and requires owner approval plus pinned-SDK acceptance; AGENTS.md includes Qortara routing                                                        | A current authenticated owner decision for each open change or effective GitHub branch-setting readback                          |
| [Compression](https://github.com/UOR-Foundation/compression/issues/170) | Existing standards PR #171 reported passing job executions but two expected required status checks blocked merge                                                                                       | Whether settings have since been repaired; exact current effective ruleset remains to be read back                               |
| [Foundry Web](https://github.com/UOR-Foundation/foundry-web/issues/49)  | A known reported mismatch between `bootstrap/acceptance` required contexts and `acceptance` actual contexts                                                                                            | That a ruleset administrator has corrected and independently verified the new contexts                                           |

**Sampling is not certification.** Do not convert the five examples above into a
foundation-wide pass count. Any repo outside this connected installation also
requires independent discovery before claiming the scope is complete.

## Required inventory fields for each repository

Store one evidence-bound row per repo and report revision. Minimum fields:

| Field              | Record                                                                                                                                                                         |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Identity           | `organization/repository`, visibility, archived flag, default branch, inventory timestamp and discovery scope                                                                  |
| Applicability      | Tier, lifecycle, contribution policy, technology profile, Prism template contract applicability and rationale                                                                  |
| Source authority   | Foundation policy revision, accepted owner/repo governance revision, accepted security decision, exceptions/expiry                                                             |
| Qortara            | Version/qualified host, root documents, agent routing, architecture owner register, mandatory local check receipts, ledger/shadow genesis integrity, outstanding owner actions |
| GitHub enforcement | Effective branch/ruleset IDs, required job _exact strings_, PR/review/force-push rules, merge queue scope, CODEOWNERS coverage and access/permissions used to inspect          |
| Assurance          | Jobs actually selected and executed at exact head/base; change-class tests, planted-defect evidence, security checks, freshness, release/merge-group policy                    |
| Delivery           | PR ID/head, merge commit, default-branch readback, publication/production evidence where applicable                                                                            |
| Evaluation         | Status **per control domain**, evidence URI + SHA + observation time, owner, severity, exception, remediation issue and next verification                                      |

Never put credentials or secret audit data into the report. Separate
confidential evidence references from public summaries.

## Reporting algorithm

1. **Inventory:** retrieve all accessible repositories, archive/lifecycle
   status, topics and default branches. Compare to the previous snapshot;
   missing visibility is `UNKNOWN`, not a deleted repo. Check the completeness
   of the installation scope.
2. **Applicability:** read Foundation policies and accepted repository-specific
   owner documents at exact commits. Determine tier/profile, governed operations
   and any legitimate exception.
3. **Qortara baseline:** use the installed, qualified native/host implementation
   when available. Check repository documents, architecture index and evidence
   genesis. Remote MCP evaluators inspect only the caller-supplied inputs and
   **do not attest the repository checkout**. Mark unsupported host capabilities
   `UNKNOWN`.
4. **Platform control:** inspect effective GitHub rulesets or branch protections
   using authorized admin/read access; compare named contexts to check runs
   actually emitted for the PR, base, main and merge-group paths. A passing job
   under a different name does not satisfy a required context.
5. **Behavioral replay:** test benign docs-only, source, security-sensitive,
   generated-output, merge-group and release changes where relevant. Demonstrate
   required checks fail for representative planted defects; confirm
   deduplication without losing distinct obligations.
6. **Evidence and result:** record exact SHA, ruleset ID/version, job/run IDs
   and timestamp, missing privileges, owner acceptance or outstanding action.
   Summarize as compliant, blocked, excepted or unknown **per control**, never
   as a single unsupported score.
7. **After change:** record the before/after in the
   [impact template](CHANGE_IMPACT_TEMPLATE.md), verify the merged revision and
   quantify outcome with an apples-to-apples measurement window.

## Aggregate reporting contract

A foundation-wide report should publish:

- Inventory: number discovered, audited, active, archived, tier-classified,
  outside observation permissions, new/retired since previous report.
- Coverage **per domain**: compliant and evidenced / in remediation / accepted
  exception / unknown / not applicable, with the denominator stated. Do **not**
  label mere file presence as Qortara acceptance.
- Top control gaps by risk and affected repos: stale or unenforced contexts,
  unsafe security gaps, ambiguous ownership, unresolved Qortara actions,
  provenance breaks, excess CI cost.
- Changes since prior snapshot: new merged control, version and owner; before
  and after values, baseline comparability, residual regressions, reverted work.
- ROI: measured CI savings, duplicate-run removal, median PR qualification
  latency, false-failure reduction, security coverage retained and governance
  audit effort; mark unknown numbers explicitly.
- Next actions: link owner-controlled issues and PRs; distinguish ability to
  author code from platform ruleset-admin privileges.

A point-in-time report is useful only if it can be reproduced. Every positive
conclusion needs a frozen observation boundary and enough references for another
person to rerun or dispute it.

## Reuse on new repositories

1. Follow
   [Operating Model: Replicating](OPERATING_MODEL.md#replicating-into-a-new-repository).
2. Complete this inventory schema with `UNKNOWN` for genuinely unavailable
   facts; attach policy version, template lock and owner-decision references.
3. Record a _baseline before change_ using
   [Change Impact](CHANGE_IMPACT_TEMPLATE.md).
4. Perform authorized onboarding and inspect actual enforcement and
   representative negative cases.
5. Publish the post-merge report only after default-branch and application/CI
   acceptance evidence exists.

**Report ownership:** Foundation organization owners decide policy and accepted
exceptions; repository maintainers supply local evidence. Qortara can evaluate
supported checks; a generated report is not an authenticated policy acceptance
or a substitute for an owner.
