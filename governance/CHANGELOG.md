# Governance Framework Changelog

All source-verified changes to the UOR Foundation Governance Framework are
documented here. The active [Framework v2.2](GOVERNANCE.md) remains the policy
authority; this history is not a substitute for an accepted owner decision.

## [2.2] — 2026-11-15

### Changed

- Approval requirements changed from Tier 1: two reviews; Tiers 2 and 3: one
  review each; Tier 4: optional review, to **zero mandatory approving reviews at
  every tier**.
- A pull request and passing required CI remain the normal merge boundary.
  Sections 3, 6.2, 7.1, 7.4, and 9 were aligned to that distinction.
- Emergency hotfixes no longer demand a separate human approval in the
  Foundation-wide minimum, but must still pass CI.

### Provenance and measurable impact

- The
  [exact version-change commit](https://github.com/UOR-Foundation/.github/commit/733e954f11d07c4ba984ba107e10ffcf73096034)
  records the move from v2.1 to v2.2 and attributes the direction to Alex. The
  commit supports the policy diff; it does not independently prove that every
  repository's effective GitHub ruleset was updated.
- **Before:** mandatory approval counts were 2 / 1 / 1 / optional by tier.
  **After:** zero required approving reviews for every tier, while required CI
  and pull-request rules remain.
- **Expected benefit:** fewer approval-only merge delays, without waiving
  required checks. **Measured cost, time and ROI: NOT_MEASURED.** Verify
  comparable before/after merge latency and runner usage before assigning
  financial value. See the [change-impact template](CHANGE_IMPACT_TEMPLATE.md).

### Historical limitation

- v2.1 is directly attested as the predecessor in the v2.2 commit, but its
  original acceptance date and amendment history have not been independently
  established in this changelog. Do not infer or invent them.

## [2.0] — 2026-02

### Added

- Complete 17-section governance framework with appendices A–D.
- Four-tier repository classification system.
- Principle-to-Section traceability matrix.
- Structured escalation and dispute resolution procedures.
- Implementation roadmap (phased deployment).
- Repository compliance checklist (Appendix A).
- Pull request review checklist (Appendix B).
- Current repository inventory with tier assignments (Appendix C).
- Template repository file manifest (Appendix D).

### Changed

- Supersedes v1.0. Complete rewrite for clarity, enforceability, and
  OpenContainers-aligned structure.

## [1.0] — 2026-02

### Added

- Initial governance framework.
