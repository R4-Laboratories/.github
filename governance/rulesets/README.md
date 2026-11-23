# Proposed Foundation Tier 0 ruleset

**Status:** Candidate only. Not deployed or owner-accepted.

The Foundation minimum is an **organization-level safety floor**, not another
repository tier. Its rules stack with the existing Tier 1-4 policies.
[GitHub documents this layering][org-rulesets].

## Candidate payload

See [tier0-default-branch.json](tier0-default-branch.json).

The JSON models a GitHub organization ruleset creation request with:

- Target: default branch in every organization repository.
- Enforcement: `disabled` until explicit authorized activation.
- Rules: block deletion and non-fast-forward updates.
- Bypass actors: none declared.
- Required CI contexts: none, because job identities differ by repository.
- Mandatory PR approvals: none.
- Mandatory PR requirement: not part of this initial safety-floor candidate.

Blocking branch deletion or force pushes is independent of whether CI exists.
This all-repository targeting includes archived and private repositories.
Archived branches remain read-only in ordinary GitHub operation.
No private repository names or custom permissions are exposed by this file.

## Applicability and policy interaction

- The current Foundation framework remains authoritative until amended.
- Tier 1-3 PR and CI requirements remain obligations of their local rulesets.
- Tier 4 currently recommends PRs; this Tier 0 payload does not silently
  elevate that recommendation to an organization mandate.
- Additional tier-specific rules may be stricter but cannot relax Tier 0.
- A later PR-required baseline needs a separately accepted owner decision.
- Do not require one universal bootstrap job or a status-check context that
  is absent from some repositories.
- Repository topics are descriptive; for durable tier targeting, prefer
  accepted GitHub custom repository properties where the plan permits them.

## Activation and verification

1. Verify the organization is on GitHub Team or Enterprise and an actual
   organization owner approves the exact candidate revision.
2. Recheck the current effective rules for all targeted repositories,
   including private results through authorized private channels.
3. Test repository creation, PR merge, attempted force push, and branch
   deletion on a disposable sandbox repository before broad activation.
4. Verify the proposed rules do not block authorized existing automations,
   merge queues or emergency response. Record any accepted break-glass path.
5. An authorized owner may create the **disabled** ruleset with:

   `gh api -X POST orgs/UOR-Foundation/rulesets --input governance/rulesets/tier0-default-branch.json`

6. Read back the created organization ruleset, verify target membership and
   disabled status, then approve a separately controlled activation.
7. After activation, confirm effective rules on representative Tier 1-4
   repositories and deliberately verify rejection of forbidden operations.
8. Record before/change/after for protected repositories, blocked actions,
   false blocks, review/merge latency and Actions consumption.

The authenticated GitHub app used for this report has no organization
ruleset-write action. Adding this file does **not** create, activate or
configure any ruleset. The ruleset payload is a proposed API shape, not a
verified GitHub UI import or a completed policy migration.

**Known earlier snapshot:** Six active public default branches were
unprotected; the live check repeated on 2026-11-23 confirmed all six. This
payload has no effect until the organization owner actually installs and
activates it. Measured financial, Actions-minute and latency ROI are
`NOT_MEASURED`.

[org-rulesets]: https://docs.github.com/en/organizations/managing-organization-settings/creating-rulesets-for-repositories-in-your-organization
