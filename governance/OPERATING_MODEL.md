# Foundation-wide Governance Operating Model

**Status:** explanatory reference, not a policy amendment or a certification.
**Scope:** UOR-Foundation GitHub organization. **Baseline:**
[Governance Framework v2.2](GOVERNANCE.md) and
[Repository Standards](../STANDARDS.md). **Tracking:**
[governance reporting #19](https://github.com/UOR-Foundation/.github/issues/19).

## What is governed, by whom, and with what evidence?

The Foundation uses its accepted policy to define **obligations and accountable
authority**. Qortara Logic adds **governance checks, lifecycle/evidence
contracts, agent routing, architecture oversight and review of authority
claims**. GitHub repository settings and trusted CI determine **what is actually
enforced**. A local project may have stricter accepted policy or a distinct
technical toolchain. Documentation, Qortara evaluator results, green CI, signed
evidence, and successful deployment are separate assertions.

| Layer                            | Source or owner                                                                                                                                                                                                                                                                                           | Role                                                                                                                                | What it cannot prove by itself                                                                                        |
| -------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| Foundation organizational policy | [Governance Framework v2.2](GOVERNANCE.md), [STANDARDS.md](../STANDARDS.md), [SECURITY.md](../SECURITY.md), [TOC process](../toc/README.md); organization owners control amendments                                                                                                                       | Tier rules, minimum files, branch/review expectations, licensing, security and lifecycle                                            | That GitHub's active branch rules and jobs match the prose                                                            |
| Repository owner decisions       | Accepted root `GOVERNANCE.md`, `SECURITY.md`, architecture register and owner-authenticated decisions/exception records                                                                                                                                                                                   | Additional controls, reviewers, scoped approval, exception and escalation authority                                                 | That anyone named in a file accepted its contents; mere text is not identity verification                             |
| Qortara governance               | [Qortara repository onboarding](https://github.com/MythologIQ-Labs-LLC/qortara-logic/blob/main/docs/technical/repository-onboarding.md), [host/authority boundary](https://github.com/MythologIQ-Labs-LLC/qortara-logic/blob/main/docs/technical/hosts-and-authority.md) and an explicitly pinned runtime | Mandatory repository documents, architecture routing, applicability/policy assessment, immutable evidence workflows where supported | Host-level prevention, owner approval, actual checkout inspection from a remote read-only evaluator                   |
| Project/template contract        | [UOR template](https://github.com/UOR-Foundation/template), `uor/template-contract/1`, `template.lock`, `prismpm.lock`, model-specific requirements                                                                                                                                                       | Repeatable initialization and app-specific modeled CI; tested source-to-output contract                                             | That every Foundation repository is a Prism consumer or has adopted the template at its current revision              |
| Effective technical enforcement  | GitHub rulesets/branch protection, CODEOWNERS, CI job/check identities, trusted build/release controls                                                                                                                                                                                                    | Makes applicable obligations technically unavoidable                                                                                | Product acceptance, authority not represented in platform controls, or valid evidence beyond checks that actually ran |
| Report and change register       | [Conformance reporting protocol](CONFORMANCE_REPORTING.md), [change impact template](CHANGE_IMPACT_TEMPLATE.md)                                                                                                                                                                                           | Explain expected versus verified current state, exception, historical changes and measured benefit                                  | Authoritative policy, verified Qortara attestation or automatic merge permission                                      |

### Precedence and conflicts

1. Confirm the repository's tier/lifecycle and what kind of repository it is
   (e.g. Prism application vs. other implementation). The organization's active
   baseline remains the starting point.
2. Read the **accepted**, source-bound repository-specific governance and
   security decisions. Apply additional constraints that do not contradict
   higher authority. Never infer owner approval from README, agent instructions,
   a tool output or a locally modified policy file.
3. Run the applicable Qortara checks using a **qualified actual host/local
   runtime**, record exact version, checkout and findings. Hosted evaluation of
   caller-supplied content is only a supplied-data result.
4. Compare requirements to **effective GitHub controls** and the current
   expected/executed CI contexts. A check required under a stale name is a
   configuration defect, not proof of enforcement; a green run from a previous
   PR SHA is not current acceptance.
5. Conflicting authority, unknown ownership, unresolved Qortara owner actions,
   stale independent locks, or missing non-bypassable gates must be called out
   as **BLOCKED** or **UNKNOWN** for the affected operation. Obtain an actual
   owner decision rather than updating policy text to make it disappear.
6. Amend the Foundation-wide standard only through its existing owner-governed
   change control. This page is a map of existing policy and evaluation
   protocol, not a new authority granting exceptions.

**Example of a real distinction:** Framework v2.2 has zero mandatory approving
reviews in its current tier table.
[UORust's accepted root governance](https://github.com/UOR-Foundation/UORust/blob/main/GOVERNANCE.md)
additionally requires owner approval and pinned-SDK acceptance. Do not
generalize either one to all repositories or silently weaken the local policy.
The
[template's Qortara owner-action register](https://github.com/UOR-Foundation/template/blob/main/docs/qortara/governance-actions/external-instruction-lock-8931c560d6673f1b327e.json)
also records unresolved independent-lock acceptance. Such a record is not an
accepted exception.

## Standard control domains

For every repository the compliance register should cover: identity and
classification; governance authority/exception and owner acceptance; mandatory
files and license; contribution and security intake; architecture register/ADRs;
Qortara installation, routing and actual mandatory check results; CI model/trust
pinning; effective branch rulesets, status contexts and review authority;
release/publication provenance; lifecycle maturity and archival; and operational
evidence retention.

Each domain has **expected policy**, **observed state**, **evidence source +
exact revision/time**, **evaluation result**, **owner**, **exception/expiry**,
**next action**. Do not infer a pass from silence.

### Common minimum and tier differences

Framework v2.2 `6 requires a README and license at all tiers. At Tier 1 and Tier
2 it also requires CONTRIBUTING, CODE_OF_CONDUCT, SECURITY, CODEOWNERS and CI.
Tier 3 requires README and LICENSE, with other files generally recommended or
optional and CI/reviews subject to published tier rules. Tier 4 has lighter
baseline hygiene. Tier 1–3 default to PR-required and required status checks,
with no force pushes; the current published table calls for **zero** mandatory
approving reviews. Any more restrictive owner decision or accepted exception
must be cited separately. Do not change these requirements based on tool
availability.

Qortara's qualified local baseline additionally requires meaningful root
`GOVERNANCE.md` and `SECURITY.md`, initialized `.qortara/.gitignore`,
`ledger.jsonl`, `shadow.jsonl`, canonical architecture entrypoint and owner
register where applicable. These requirements are **Qortara runtime policy**,
not evidence that every current repository already passes. Unknown owner answers
remain `NOT_ESTABLISHED`. Never seed fabricated ledger events, invent security
contacts, choose a license for the owner or rewrite an independent template lock
without its owner-controlled process.

## Replicating into a new repository

1. Classify repository purpose, tier, lifecycle, contributions, owner and
   authority. Record who actually accepted these decisions; unresolved answers
   stay open.
2. Start with the
   [Foundation template](https://github.com/UOR-Foundation/template) **when its
   Prism/model contract applies**. For other projects, adopt Foundation policy
   and applicable Qortara onboarding without forcing Prism assumptions.
3. Create/verify required files and contribution/security intake. Preview
   Qortara initialization before any authorized host write; preserve existing
   instructions, records and independent locks. Populate architecture owner
   register and exact accepted ADR references.
4. Pin accepted template/SDK/tool revisions and Qortara runtime identity; verify
   checks against an actual checkout. An MCP evaluator is not a native
   repository audit.
5. Configure effective GitHub rulesets, real required contexts and
   CODEOWNERS/reviews matching the accepted policy. Replay positive and negative
   scenarios: docs-only, source/security, malformed, stale-head, merge-group and
   release as applicable.
6. Record a baseline conformance report and
   [before/after improvement evidence](CHANGE_IMPACT_TEMPLATE.md) before calling
   adoption complete. Only mark **MERGED_AND_VERIFIED** after the change is on
   the target default branch and the intended operational behavior is confirmed.

## Operational rule

If the text says **required**, the report must name what enforces it; if nobody
has verified enforcement, the status is **UNVERIFIED** rather than **PASS**.
Prefer one useful assurance execution to two identical CI runs, but preserve
every distinct safety obligation. A PR is proposed work until merged and
verified on the target branch.

For a foundation-wide view or exception inventory, start at
[Conformance Reporting](CONFORMANCE_REPORTING.md). This reference is
deliberately stable and repository-agnostic; it never substitutes for a current,
timestamped evidence snapshot.
