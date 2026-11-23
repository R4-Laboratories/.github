# Guarded Foundation lint ruleset activation

This tool prepares the first enforcement repair from
[governance issue #28](https://github.com/UOR-Foundation/.github/issues/28). It
targets only the active Foundation `.github`
[governance-6.2-t3 ruleset](https://github.com/UOR-Foundation/.github/rules/27250390).
It adds the existing GitHub Actions `lint / markdown` job as an actually
required check. It **does not** create another CI workflow, alter required
review counts, change owner authority, or bypass existing protection.

## Qualification

The current workflow runs on every ordinary pull request and on pushes to
`main`. The check has been verified at two previously merged PR heads,
[#27](https://github.com/UOR-Foundation/.github/pull/27) and
[#29](https://github.com/UOR-Foundation/.github/pull/29), with the GitHub
Actions app identity 15368. These are evidence of observed execution, not a
substitute for a post-application negative test.

## Operator procedure

Use Node.js 22 or newer and an authenticated GitHub CLI account with
**Administration: write** permission for `UOR-Foundation/.github`. The connected
ChatGPT GitHub app cannot perform this administrator-only change.

1. Run a read-only proposal:

   ```bash
   node governance/tools/require-foundation-lint.mjs
   ```

2. Review the live ruleset, its exact `expectedUpdatedAt`, existing PR
   protection, bypass actors, and the proposed required check. Obtain the
   appropriate accountable-owner authorization. When approved, apply **only that
   exact revision**:

   ```bash
   node governance/tools/require-foundation-lint.mjs --apply --expected-updated-at "VALUE_FROM_REVIEWED_DRY_RUN"
   ```

3. Verify the script's live readback and independently inspect the
   [ruleset](https://github.com/UOR-Foundation/.github/rules/27250390) in
   GitHub. A normal valid PR must qualify; a controlled PR with malformed
   Markdown must fail; an absent or cancelled lint run must not qualify. Confirm
   that the zero-mandatory-review setting and the existing PR/non-fast-forward
   rules remain unchanged.
4. Record exact ruleset revision and positive/negative results under
   [issue #28](https://github.com/UOR-Foundation/.github/issues/28). Measure
   before/after workflow minutes and qualification latency only from comparable
   PRs. Do not invent monetary ROI.

## Fail-closed boundaries

The tool refuses changed ruleset scope, unexpected rules or bypass actors,
unrecognized reviewer settings, missing or wrong-app historical checks, an
expired owner-approved revision, or a concurrent ruleset update. It is dry-run
by default and uses the authenticated `gh` client at runtime; no token or
repository secret is stored.

This is a deliberately **single-repository** owner operation. Do not reapply it
across the remaining ten repositories by search-and-replace. Their checks, skip
conditions, merge queues and model-owned SDK contracts must be qualified
independently. In particular, a green check on an older PR does not establish
reliable delivery on all later PR revisions.

The script's readback is necessary but not sufficient: the true acceptance
boundary includes a negative-case PR and the effective GitHub merge gate. If the
API responds with a different ruleset representation, the tool refuses success
rather than silently downgrading assurance.
