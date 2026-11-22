## Description

<!-- What changed and why. Link the originating Issue. -->

Closes #

## Governance / CI / Repository-Policy Changes (if applicable)

When this PR changes governance, required checks, branch rules, or template enforcement, link a [before/after change-impact record](https://github.com/UOR-Foundation/.github/blob/main/governance/CHANGE_IMPACT_TEMPLATE.md): prior failure mode, intended improvement, exact-head and merged evidence, distinct assurance retained, and measured value or `NOT_MEASURED`. A passing PR alone is not deployment verification. For non-governance changes, this section is not required.

## Review Checklist

- [ ] **Linked Issue** — This PR references an Issue (`Closes #___`)
- [ ] **Description** — PR description explains what changed and why
- [ ] **Tests** — New/updated tests cover changes; all tests pass
- [ ] **CI Passing** — All automated checks green
- [ ] **Documentation** — Public API changes documented; README updated if
      needed
- [ ] **CHANGELOG** — Entry added for this change (Tier 1–2)
- [ ] **Compatibility** — No breaking changes, or `BREAKING CHANGE` documented
- [ ] **Security** — No new secrets committed; dependencies audited
- [ ] **Proof Verification** — Lean 4 / Coq compiles with zero sorrys (Tier 1
      proofs only)
- [ ] **Commit History** — Conventional Commits followed; history clean
