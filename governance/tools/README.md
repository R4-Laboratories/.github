# Guarded Foundation lint ruleset activation

This tool prepares the first enforcement repair from
[governance issue #28](https://github.com/UOR-Foundation/.github/issues/28). It
targets only the active Foundation `.github`
[governance-6.2-t3 ruleset](https://github.com/UOR-Foundation/.github/rules/27250390).
It produces a **read-only proposal** to make the existing GitHub Actions
`lint / markdown` job a required check. It does **not** write settings,
create another CI workflow, alter required review counts, change owner
authority, or bypass existing protection.

## Qualification

The current workflow runs on every ordinary pull request and on pushes to
`main`. The check has been verified at two previously merged PR heads,
[#27](https://github.com/UOR-Foundation/.github/pull/27) and
[#29](https://github.com/UOR-Foundation/.github/pull/29), with the GitHub
Actions app identity 15368. These are evidence of observed execution, not a
substitute for a post-application negative test.

## Owner procedure (no automation-based mutation)

Use Node.js 22 or newer and an authenticated GitHub CLI account with read access
to `UOR-Foundation/.github`. The connected ChatGPT GitHub app cannot perform
repository administration.

1. Generate the **read-only proposal** and review the exact live ruleset:

   ```bash
   node governance/tools/require-foundation-lint.mjs
   ```

2. Obtain authorized owner approval for the **current** ruleset and proposed
   `lint / markdown` status identity, retaining the accepted **zero mandatory
   approving reviews**, non-fast-forward and pull-request restrictions, existing
   scope, and bypass actors. Because GitHub's ruleset GET followed by REST PUT
   does not give this tool a proven atomic conditional update, the historical
   `--apply --expected-updated-at` command is now **permanently refused**.
3. An authorized administrator can instead use the [GitHub ruleset UI]
   (https://github.com/UOR-Foundation/.github/rules/27250390), review **live**
   controls again, and add the required GitHub Actions check only after a
   separately accepted settings decision. If the live ruleset has changed,
   stop and requalify; never overwrite unknown controls.
4. Independently re-read the active ruleset and test the actual merge gate:
   a good PR must qualify; a controlled PR with malformed Markdown must
   fail; missing, cancelled, stale or wrong-app checks must not satisfy the
   required context. Confirm zero mandatory reviews and original PR,
   non-fast-forward, bypass and branch scope are retained.
5. Record revision, actor/authority, post-change and negative-case receipts
   in [Foundation issue #28](https://github.com/UOR-Foundation/.github/issues/28).
   Compare runner minutes and merge latency only for comparable PRs; do not
   invent savings.

The UI route is a separately authorized human settings action, **not** an
automated or atomic transaction guarantee. No ruleset activation was performed
by this repository change.

## Fail-closed boundaries

The tool refuses changed ruleset scope, unexpected rules or bypass actors,
unrecognized reviewer settings, missing or wrong-app historical checks, **all
write-mode flags**, and unknown CLI arguments. It is read-only in every mode
and uses the authenticated `gh` client at runtime; no token or repository
secret is stored. The GitHub ruleset API must not be treated as an atomic
compare-and-swap without an independently proven conditional-write contract.

This is a deliberately **single-repository** owner operation. Do not reapply it
across the remaining ten repositories by search-and-replace. Their checks, skip
conditions, merge queues and model-owned SDK contracts must be qualified
independently. In particular, a green check on an older PR does not establish
reliable delivery on all later PR revisions.

The script's readback is necessary but not sufficient: the true acceptance
boundary includes a negative-case PR and the effective GitHub merge gate. If the
API responds with a different ruleset representation, the tool refuses success
rather than silently downgrading assurance.
