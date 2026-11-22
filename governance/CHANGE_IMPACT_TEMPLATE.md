# Governance Change Impact Record

**Template v0.1.** Copy this section into a governance PR or dated impact
record. It is a **measurement and accountability format**, not a Qortara gate
receipt or owner signature. Read the [operating model](OPERATING_MODEL.md) and
[conformance reporting protocol](CONFORMANCE_REPORTING.md) first.

## Identity and authorization

| Field                          | Evidence / value                                                                                |
| ------------------------------ | ----------------------------------------------------------------------------------------------- |
| Change ID, issue and PR        | TBD; link exact issue, current PR SHA                                                           |
| Repository, tier and lifecycle | TBD; source-bound classification                                                                |
| Standard and control ID        | Foundation v2.2 `X, applicable Qortara policy/contract, repository accepted policy and revision |
| Decision authority             | Named owner or delegate with verified acceptance evidence; `NOT_ESTABLISHED` until verified     |
| Baseline snapshot              | Timestamp, Git SHA, effective ruleset/check identities and observation method                   |
| Implementation version         | Exact merged commit, configuration version, template/SDK/Qortara pins                           |
| Assurance                      | Planted defect or negative-case results, required security gates, full merge/release evidence   |
| Exception or residual          | Link accepted scope/expiry, or mark unresolved; no implied waiver                               |

## Before → after

| Dimension                        | Before (observed)                                                                   | Expected improvement (hypothesis)                         | After (observed at same scope)                              | Status and links         |
| -------------------------------- | ----------------------------------------------------------------------------------- | --------------------------------------------------------- | ----------------------------------------------------------- | ------------------------ |
| Governed behavior                | Current outcome/control, with failure mode                                          | Precise new enforcement or assurance property             | Merged default branch and tested result                     | `UNKNOWN` until verified |
| CI selection                     | Jobs/checks triggered for representative docs, source, security and release changes | No duplicate execution; same relevant failure detection   | Actual jobs and matching check IDs                          | `UNKNOWN`                |
| Qualification latency            | P50/P90 from comparable sample or individual scenario                               | Shorter wall clock without missing obligations            | P50/P90 or exact replay duration                            | `UNKNOWN`                |
| Runner cost                      | Minutes, billable multipliers and executions from comparable before window          | Reduced run volume and spend                              | Measured after window and calculated cost                   | `UNKNOWN`                |
| PR merge blocking                | Failed/stale/unbound required checks and incidents                                  | Required contexts match jobs; unauthorized bypass refused | Ruleset readback + successful safe merge and negative tests | `UNKNOWN`                |
| Security and governance coverage | Tests/branches and policy requirements verified                                     | No decrease in distinct obligation coverage               | Exact positive + planted-negative scenarios                 | `UNKNOWN`                |
| Developer maintenance            | Setup/triage steps and minutes, if tracked                                          | Fewer manual interventions                                | Reproducible observed change                                | `UNKNOWN`                |

Use `NOT_MEASURED` when a value was not captured, `NOT_COMPARABLE` when cohorts
differ, and `ZERO` only for an actual observed zero. Link the baseline input and
preserve a repeatable collection recipe.

## ROI calculation

The intended outcome is **governance effectiveness per unit of effort**, not
maximum CI removal.

- **Measured runner saving:**
  `(baseline billable minutes × rate) − (after billable minutes × rate)` over
  equivalent workflows, commit classes, runner types and observation windows. If
  rate unavailable, publish runner minutes, **not dollars**.
- **Measured time saving:**
  `baseline qualification time − after qualification time` over a comparable
  distribution, with sample count and latency percentiles. Do not turn latency
  saved into developer labor savings without observed developer effort.
- **Measured staff savings:** observed manual interventions × evidenced time per
  intervention × approved loaded rate, if all inputs exist. Otherwise report
  interventions/time only.
- **Gross benefit:** sum _non-overlapping_ measured cost and value categories.
  Avoid counting the same reduced wait once as runtime, again as staff work and
  again as a release benefit.
- **Net benefit:** gross benefit minus one-time implementation/review/migration
  cost minus recurring maintenance.
- **ROI percentage:** `(net benefit / total change investment) × 100` when
  investment > 0 and both sides are measured on a comparable window. Otherwise
  report **ROI not yet established**, with a forecast clearly labeled as an
  estimate.

### Value not reducible to dollars

Record observable assurance gains too: previously missing mandatory check now
enforced; unauthorized route reliably blocked; false-green documentation link
prevented; security finding preserved; audit reproduction time reduced; new
repository setup shown to work with accepted owner policy. Identify **risk
severity**, evidence confidence and any new costs rather than inventing a
monetary incident-avoidance figure.

## Delivery and follow-through

- [ ] Before snapshot, defect, classification and controls captured before
      implementation.
- [ ] Change is linked to an accepted policy/owner decision; any exception
      remains narrowly scoped.
- [ ] Negative cases prove the intended failure detection and do not disable
      security/release controls.
- [ ] Exact-head qualification and independent review policy satisfied.
- [ ] Change merged and confirmed on target branch with active effective ruleset
      and applicable runtime.
- [ ] After window is comparable and recorded; regressions/tradeoffs documented.
- [ ] Affected documentation, template and repository inventory links updated.
- [ ] Post-change owner action and outstanding unknowns remain tracked, not
      silently closed.

**Example (not completed):** If a workflow requires `bootstrap/acceptance` but
the runner emits `acceptance`, the pre-change symptom is a blocked merge even
though the job ran. The proposed benefit of reconciling the contexts is reliable
enforced qualification. Its **after** result and ROI remain unmeasured until
ruleset readback, a qualifying PR and observed run cost prove the improvement.
See [Foundry Web #49](https://github.com/UOR-Foundation/foundry-web/issues/49).

Do not mark a governance improvement finished because its PR is green. Verified
integration and correct operational behavior are the acceptance boundary.
