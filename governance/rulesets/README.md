# Proposed Tier 0 organization ruleset

**Status:** Disabled candidate; not deployed or owner-accepted.

Tier 0 is a safety floor, not a new repository class.

## Ruleset proposal

- Payload: [Tier 0 JSON](tier0-default-branch.json).
- Target: default branch in every organization repository.
- Includes public, private and archived repositories.
- Enforcement: `disabled`.
- Block branch deletion.
- Block non-fast-forward updates and force pushes.
- No broad bypass actors.
- No universal required CI context.
- No new mandatory approvals.
- No global PR requirement in the initial candidate.

## Existing governance obligations

- Tier 1-3 PR and CI requirements remain unchanged.
- Tier 4 currently recommends PRs.
- Local rulesets can add stronger requirements.
- Local rulesets cannot weaken the organization floor.
- Do not require universal bootstrap for all repositories.

## Owner-controlled rollout

1. Verify GitHub Team or Enterprise organization eligibility.
2. Obtain authenticated Foundation Owner acceptance.
3. Verify the target repository and automation inventory.
4. Test a disposable repository with positive and negative cases.
5. Create the ruleset in disabled mode using owner authority.
6. Read back its configuration and target membership.
7. Separately approve and activate the ruleset.
8. Verify protection on Tier 1-4 representative repositories.
9. Record runner minutes, false blocks and merge latency.

## Scope and evidence

- This JSON follows GitHub's organization ruleset API shape.
- The GitHub UI import path is not independently validated.
- The connected GitHub app cannot change organization rulesets.
- No organization ruleset was installed through this PR.
- Six public default branches were confirmed unprotected.
- Their last live check was 2026-11-23.
- No private repository names are published here.
- Measured financial and CI ROI: `NOT_MEASURED`.
