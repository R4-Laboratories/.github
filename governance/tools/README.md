# Read-only Foundation lint ruleset proposal

This tool prepares the first enforcement repair from
[governance issue #28](https://github.com/UOR-Foundation/.github/issues/28). It
targets only the active Foundation `.github`
[governance-6.2-t3 ruleset](https://github.com/UOR-Foundation/.github/rules/27250390).
It proposes the existing GitHub Actions `lint / markdown` job as a required
check. It **does not** write GitHub settings, create another CI workflow,
alter required review counts, change owner authority, or bypass protection.

## Qualification

The current workflow runs on every ordinary pull request and on pushes to
`main`. The check has been verified at two previously merged PR heads,
[#27](https://github.com/UOR-Foundation/.github/pull/27) and
[#29](https://github.com/UOR-Foundation/.github/pull/29), with the GitHub
Actions app identity 15368. These are evidence of observed execution, not a
substitute for a post-application negative test.

## Operator procedure

Use Node.js 22 or newer and an authenticated GitHub CLI account with read
access to `UOR-Foundation/.github`. The connected ChatGPT GitHub app cannot
perform administrator-only settings changes.

1. Run a read-only proposal:

   ```bash
   node governance/tools/require-foundation-lint.mjs
   ```

2. Review the current ruleset, its `expectedUpdatedAt`, existing PR
   protection, bypass actors, and proposed required check. Obtain the
   accountable owner's authorization. The old CLI `--apply` operation is now
   **refused**, even with a matching reviewed revision: GET followed by REST
   PUT is not a proven atomic conditional update.
3. Use the GitHub ruleset UI for a separately authorized settings action,
   after rechecking the live protections. Stop if they have changed.
   [Foundation ruleset #27250390](https://github.com/UOR-Foundation/.github/rules/27250390)
4. Verify the live readback and effective merge gate. A normal valid PR
   must qualify; a controlled PR with malformed Markdown must fail;
   missing, cancelled, stale, or wrong-app checks must not qualify.
   Confirm zero mandatory approving reviews, bypass scope, PR and
   non-fast-forward protection are unchanged.
5. Record the revision, owner decision, and positive and negative results
   under [issue #28](https://github.com/UOR-Foundation/.github/issues/28).
   Measure runner minutes and merge latency only from comparable PRs.

No settings update was made by this code change. The GitHub UI requires
independent authorization and live review; it is not an atomicity guarantee.

## Fail-closed boundaries

The tool refuses changed ruleset scope, unexpected rules or bypass actors,
unrecognized reviewer settings, missing or wrong-app historical checks,
all write-mode flags, and unknown CLI options. It is read-only in every
mode and uses the authenticated `gh` client; no token or secret is stored.
Do not assume that a ruleset REST PUT provides atomic revision protection.

This is a deliberately **single-repository** owner operation. Do not reapply it
across the remaining ten repositories by search-and-replace. Their checks, skip
conditions, merge queues and model-owned SDK contracts must be qualified
independently. In particular, a green check on an older PR does not establish
reliable delivery on all later PR revisions.

A settings readback is necessary but not sufficient: the acceptance boundary
includes a negative-case PR and the effective GitHub merge gate. If the
API responds with a different ruleset representation, the tool refuses success
rather than silently downgrading assurance.
