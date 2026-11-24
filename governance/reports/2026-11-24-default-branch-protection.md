# Foundation default-branch protection census: 2026-11-24

Source: live authenticated GitHub `GET
/repos/UOR-Foundation/{repo}/branches/main` responses inspected on 2026-11-24.
This versioned snapshot records API-observed branch status, not independently
proven enforcement of every required check or review rule.

-  **40 non-archived repositories** were listed by GitHub; **39** have
  initialized `main` branches and **1** (`standards`) is empty.
-  **29/39** initialized `main` branches reported `protected:true`; **10/39**
  reported `protected:false`.
-  Nested branch API `required_status_checks.enforcement_level` was `non_admins`
  for **3/39**, and `off` for **36/39**. This limited branch payload does
  **not** capture all effective ruleset requirements.
-  These results do **not** imply the other 29 repos comply fully with
  Foundation CI, review or owner-appointment policies.

## Individual branch readback

```text
Repository           Protection    Required checks
.github              protected     off
calculator-example   protected     off
community            protected     off
compression          protected     off
f1                   protected     off
foundry              protected     off
foundry-web          protected     off
Governance           unprotected   off
grimoirelab-discord  unprotected   off
holo-search          protected     off
kappa-distribution   protected     off
kappa-registry       protected     non_admins
lexlean              protected     off
lexlean-mcp          protected     non_admins
malachite-usdc       protected     off
mcp                  protected     off
mnist                protected     off
nest-uor             protected     off
ooo                  protected     off
prism                protected     off
prism-code           protected     off
prismpm              protected     off
PrismZED             unprotected   off
q                    unprotected   off
standards            no main       not applicable
talos                unprotected   off
template             protected     non_admins
The-Foundry          unprotected   off
uor-addr             protected     off
uor-comms            unprotected   off
uor-conformance      unprotected   off
uor-foundry          protected     off
uor-framework        protected     off
uor-jcs-nfc          protected     off
uor-matmul           protected     off
uor-nanda            unprotected   off
uor-r4               protected     off
uor-vv               unprotected   off
UORust               protected     off
website              protected     off
```

## Interpretation and validation

-  No root branch exists on empty `standards`; owner must decide initialization
  or retirement rather than treating it as an unprotected, initialized branch.
-  Some repositories use repository or organization rulesets. `protected:true`
  is not evidence that all required test, reviewer, bypass and tier-specific
  controls are effective.
-  In an independent readback, 9 of the 10 unprotected repositories had no
  reported repository ruleset; `uor-comms` had a disabled `Default Main`
  ruleset.
-  No org ruleset creation, activation, repository settings change or Discord
  mapping was done by this read-only census.

## Proposed owner-controlled Tier 0 rollout acceptance

1.  Confirm authenticated organization Owner acceptance, plan eligibility, and
   exact target/exclusion scope.
2.  Create the proposed Tier 0 ruleset **disabled**, using owner-controlled
   administration; read back configuration and target set.
3.  Separately authorize activation only after disposable-repository positive
   and negative testing (force push, delete, normal update).
4.  Confirm representative pre-existing Tier 1–3 CI/reviewer protections remain
   intact and one exposed default branch acquires the intended safety floor.
5.  Repeat this census after activation with observed branch changes, false
   blocks, bypass behavior and unexpected exclusions.

## ROI baseline

-  Primary protection baseline: **10 exposed initialized default branches**.
-  Record merge latency, CI runner minutes, exceptions, owner interventions and
  false-positive blocks before and after rollout.
-  Cost savings and time improvements: **NOT_MEASURED**; proposed Tier 0 itself
  adds no universal CI job.
