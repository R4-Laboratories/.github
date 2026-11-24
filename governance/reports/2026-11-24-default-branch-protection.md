# Foundation default-branch protection census: 2026-11-24

Source: live authenticated GitHub `GET /repos/UOR-Foundation/{repo}/branches/main` responses inspected on 2026-11-24. This versioned snapshot records API-observed branch status, not independently proven enforcement of every required check or review rule.

- **40 non-archived repositories** were listed by GitHub; **39** have initialized `main` branches and **1** (`standards`) is empty.
- **29/39** initialized `main` branches reported `protected:true`; **10/39** reported `protected:false`.
- Nested branch API `required_status_checks.enforcement_level` was `non_admins` for **3/39**, and `off` for **36/39**. This limited branch payload does **not** capture all effective ruleset requirements.
- These results do **not** imply the other 29 repos comply fully with Foundation CI, review or owner-appointment policies.

## Individual branch readback

| Repository                                                                   | Reported main protection | Nested required checks |
| ---------------------------------------------------------------------------- | ------------------------ | ---------------------- |
| [.github](https://github.com/UOR-Foundation/.github)                         | protected                | off                    |
| [calculator-example](https://github.com/UOR-Foundation/calculator-example)   | protected                | off                    |
| [community](https://github.com/UOR-Foundation/community)                     | protected                | off                    |
| [compression](https://github.com/UOR-Foundation/compression)                 | protected                | off                    |
| [f1](https://github.com/UOR-Foundation/f1)                                   | protected                | off                    |
| [foundry](https://github.com/UOR-Foundation/foundry)                         | protected                | off                    |
| [foundry-web](https://github.com/UOR-Foundation/foundry-web)                 | protected                | off                    |
| [Governance](https://github.com/UOR-Foundation/Governance)                   | unprotected              | off                    |
| [grimoirelab-discord](https://github.com/UOR-Foundation/grimoirelab-discord) | unprotected              | off                    |
| [holo-search](https://github.com/UOR-Foundation/holo-search)                 | protected                | off                    |
| [kappa-distribution](https://github.com/UOR-Foundation/kappa-distribution)   | protected                | off                    |
| [kappa-registry](https://github.com/UOR-Foundation/kappa-registry)           | protected                | non_admins             |
| [lexlean](https://github.com/UOR-Foundation/lexlean)                         | protected                | off                    |
| [lexlean-mcp](https://github.com/UOR-Foundation/lexlean-mcp)                 | protected                | non_admins             |
| [malachite-usdc](https://github.com/UOR-Foundation/malachite-usdc)           | protected                | off                    |
| [mcp](https://github.com/UOR-Foundation/mcp)                                 | protected                | off                    |
| [mnist](https://github.com/UOR-Foundation/mnist)                             | protected                | off                    |
| [nest-uor](https://github.com/UOR-Foundation/nest-uor)                       | protected                | off                    |
| [ooo](https://github.com/UOR-Foundation/ooo)                                 | protected                | off                    |
| [prism](https://github.com/UOR-Foundation/prism)                             | protected                | off                    |
| [prism-code](https://github.com/UOR-Foundation/prism-code)                   | protected                | off                    |
| [prismpm](https://github.com/UOR-Foundation/prismpm)                         | protected                | off                    |
| [PrismZED](https://github.com/UOR-Foundation/PrismZED)                       | unprotected              | off                    |
| [q](https://github.com/UOR-Foundation/q)                                     | unprotected              | off                    |
| [standards](https://github.com/UOR-Foundation/standards)                     | no main                  | not applicable         |
| [talos](https://github.com/UOR-Foundation/talos)                             | unprotected              | off                    |
| [template](https://github.com/UOR-Foundation/template)                       | protected                | non_admins             |
| [The-Foundry](https://github.com/UOR-Foundation/The-Foundry)                 | unprotected              | off                    |
| [uor-addr](https://github.com/UOR-Foundation/uor-addr)                       | protected                | off                    |
| [uor-comms](https://github.com/UOR-Foundation/uor-comms)                     | unprotected              | off                    |
| [uor-conformance](https://github.com/UOR-Foundation/uor-conformance)         | unprotected              | off                    |
| [uor-foundry](https://github.com/UOR-Foundation/uor-foundry)                 | protected                | off                    |
| [uor-framework](https://github.com/UOR-Foundation/uor-framework)             | protected                | off                    |
| [uor-jcs-nfc](https://github.com/UOR-Foundation/uor-jcs-nfc)                 | protected                | off                    |
| [uor-matmul](https://github.com/UOR-Foundation/uor-matmul)                   | protected                | off                    |
| [uor-nanda](https://github.com/UOR-Foundation/uor-nanda)                     | unprotected              | off                    |
| [uor-r4](https://github.com/UOR-Foundation/uor-r4)                           | protected                | off                    |
| [uor-vv](https://github.com/UOR-Foundation/uor-vv)                           | unprotected              | off                    |
| [UORust](https://github.com/UOR-Foundation/UORust)                           | protected                | off                    |
| [website](https://github.com/UOR-Foundation/website)                         | protected                | off                    |

## Interpretation and validation

- No root branch exists on empty `standards`; owner must decide initialization or retirement rather than treating it as an unprotected, initialized branch.
- Some repositories use repository or organization rulesets. `protected:true` is not evidence that all required test, reviewer, bypass and tier-specific controls are effective.
- In an independent readback, 9 of the 10 unprotected repositories had no reported repository ruleset; `uor-comms` had a disabled `Default Main` ruleset.
- No org ruleset creation, activation, repository settings change or Discord mapping was done by this read-only census.

## Proposed owner-controlled Tier 0 rollout acceptance

1. Confirm authenticated organization Owner acceptance, plan eligibility, and exact target/exclusion scope.
2. Create the proposed Tier 0 ruleset **disabled**, using owner-controlled administration; read back configuration and target set.
3. Separately authorize activation only after disposable-repository positive and negative testing (force push, delete, normal update).
4. Confirm representative pre-existing Tier 1–3 CI/reviewer protections remain intact and one exposed default branch acquires the intended safety floor.
5. Repeat this census after activation with observed branch changes, false blocks, bypass behavior and unexpected exclusions.

## ROI baseline

- Primary protection baseline: **10 exposed initialized default branches**.
- Record merge latency, CI runner minutes, exceptions, owner interventions and false-positive blocks before and after rollout.
- Cost savings and time improvements: **NOT_MEASURED**; proposed Tier 0 itself adds no universal CI job.
