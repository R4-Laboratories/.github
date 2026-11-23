# Proposed Tier 0 organization ruleset

**Status:** Candidate only. Disabled, not deployed or owner-accepted.

This is a Foundation-wide safety floor, not a new repository class.
Tier 1-4 requirements remain in force.

## Candidate

See [the JSON payload](tier0-default-branch.json).

- Organization-level branch ruleset.
- Target: default branch in every repository.
- Applies to public and private repositories, including archived ones.
- Enforcement: `disabled` until separately authorized.
- Rules: block deletion and non-fast-forward updates.
- Bypass actors: none.
- Required CI contexts: none.
- Mandatory approving reviews: none.
- Global PR requirement: none in this candidate.

Existing Tier 1-3 PR and CI obligations remain unchanged.
Tier 4 currently recommends PRs rather than requiring them.
Do not silently elevate Tier 4 or require universal bootstrap.

## Authorization and deployment

1. Verify GitHub Team or Enterprise organization eligibility.
2. Obtain authenticated Foundation Owner acceptance.
3. Recheck effective rules and automation dependencies.
4. Qualify a disposable test repository and negative controls.
5. Create the disabled ruleset using an authorized owner token.
6. Read back organization settings and repository targeting.
7. Separately approve activation and verify the new controls.
8. Record false blocks, coverage, CI cost and merge latency.

To create the candidate in **disabled** state, an authorized owner
may run:

```bash
gh api -X POST orgs/UOR-Foundation/rulesets \
  --input governance/rulesets/tier0-default-branch.json
```

Do not run this before verifying authority, plan and target scope.
The connected GitHub integration cannot mutate organization settings.

## Boundaries and evidence

- The payload models the documented organization ruleset API.
- GitHub UI import compatibility is not independently qualified.
- Rulesets stack: local rules may strengthen, not weaken the floor.
- No GitHub organization ruleset has been installed by this PR.
- All repo-level status checks remain separately applicable.
- No private repository identities are published here.
- No privileged exceptions are implicitly authorized.
- Six previously unprotected public default branches were
  rechecked and confirmed on 2026-11-23.
- Actions minutes, merge latency and financial ROI: `NOT_MEASURED`.

See [GitHub organization ruleset documentation][docs].

[docs]: https://docs.github.com/en/organizations/managing-organization-settings/creating-rulesets-for-repositories-in-your-organization
