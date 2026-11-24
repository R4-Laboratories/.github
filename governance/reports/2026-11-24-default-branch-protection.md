# Foundation default-branch protection census: 2026-11-24

Source: authenticated GitHub branch API readback on 2026-11-24.
This is a snapshot, not proof of effective review and CI enforcement.

- 40 non-archived repositories were listed by GitHub.
- 39 initialized `main` branches; one empty repository (`standards`).
- 29 initialized branches reported `protected:true`.
- 10 initialized branches reported `protected:false`.
- The branch payload reported required checks `non_admins` for three branches.
- It reported required checks `off` for the other 36 initialized branches.
- This nested field does not capture all effective ruleset requirements.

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

- `standards` has no branch. An owner must decide initialization or retirement.
- `protected:true` does not prove all tier-specific rules are effective.
- Nine unprotected repos had no reported rulesets; `uor-comms` had a
  disabled `Default Main` ruleset.
- This census did not change settings, permissions or Discord mappings.

## Owner-controlled Tier 0 rollout acceptance

1. Obtain authenticated Owner approval, plan eligibility and exact scope.
2. Install the Tier 0 ruleset disabled and read back its configuration.
3. Approve activation separately after disposable-repository negative tests.
4. Prove force-push and branch-deletion refusal without blocking normal writes.
5. Recheck Tier 1–3 CI and reviews and one previously exposed branch.
6. Repeat this census and record unexpected exclusions and false blocks.

## ROI baseline

- Ten initialized default branches were exposed at baseline.
- Measure merge latency, CI minutes, interventions and false blocks.
- Financial benefit and time saved: **NOT_MEASURED**.
- Proposed Tier 0 adds no universal CI job.
