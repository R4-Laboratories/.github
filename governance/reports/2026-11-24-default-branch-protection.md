# Foundation default-branch census

Observed on November 24, 2026.

## Coverage

GitHub listed 40 non-archived Foundation repositories.

Thirty-nine had a main branch. One was empty: standards.

Twenty-nine main branches reported protected.
Ten main branches reported unprotected.

Three branch responses reported non-admin required-check enforcement.
The other 36 reported required-check enforcement off.

The branch API does not reveal every effective repository ruleset.
Protection status alone does not prove governance compliance.

## Repository observations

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

## Release gate

Tier 0 requires authenticated owner approval before deployment.

Deploy in disabled mode first. Verify scope and bypass settings.

Test allowed updates and rejected force-push and deletion attempts.

Activate only after separate approval and negative verification.

Recheck the ten exposed branches and existing stronger protections.

## Measurements

Baseline exposed branches: 10.

Financial and runner-minute ROI: not measured.
