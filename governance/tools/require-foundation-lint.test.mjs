import test from 'node:test';
import assert from 'node:assert/strict';
import { prepare, verifyCheckEvidence, verifyResult, REQUIRED } from './require-foundation-lint.mjs';

const baseline = () => ({
  id: 27250390,
  name: 'governance-6.2-t3', target: 'branch', source_type: 'Repository',
  source: 'UOR-Foundation/.github', enforcement: 'active',
  updated_at: '2026-11-15T03:44:28.864-05:00',
  conditions: { ref_name: { exclude: [], include: ['~DEFAULT_BRANCH'] } },
  bypass_actors: [{ actor_id: null, actor_type: 'OrganizationAdmin', bypass_mode: 'always' }],
  rules: [
    { type: 'pull_request', parameters: {
      required_approving_review_count: 0,
      require_code_owner_review: false,
      required_review_thread_resolution: false,
    } },
    { type: 'non_fast_forward' },
  ],
});
const mutate = cb => { const s = baseline(); cb(s); return s; };

test('preserves PR, bypass, branch conditions and adds exactly one required check', () => {
  const p = prepare(baseline());
  assert.equal(p.alreadyConfigured, false);
  assert.deepEqual(p.payload.rules.slice(0, 2), baseline().rules);
  assert.deepEqual(p.payload.bypass_actors, baseline().bypass_actors);
  assert.deepEqual(p.payload.rules[2].parameters.required_status_checks, [REQUIRED]);
  assert.equal(p.payload.rules[2].parameters.strict_required_status_checks_policy, false);
});
test('already-tightened ruleset is idempotent', () => {
  const a = baseline();
  a.rules = prepare(a).payload.rules;
  assert.equal(prepare(a).alreadyConfigured, true);
  verifyResult(baseline(), a);
});
test('rejects different target, bypass, reviewer policy and unsupported rules', () => {
  for (const changed of [
    mutate(x => { x.name = 'unexpected'; }),
    mutate(x => { x.conditions.ref_name.include = ['~ALL']; }),
    mutate(x => { x.bypass_actors.push({ actor_id: 3, actor_type: 'Team', bypass_mode: 'always' }); }),
    mutate(x => { x.bypass_actors = []; }),
    mutate(x => { x.rules[0].parameters.required_approving_review_count = 1; }),
    mutate(x => { x.rules.push({ type: 'deletion' }); }),
  ]) assert.throws(() => prepare(changed), /REFUSED/);
});
test('rejects mismatched existing required checks', () => {
  const a = baseline();
  a.rules.push({ type: 'required_status_checks', parameters: {
    strict_required_status_checks_policy: true,
    required_status_checks: [{ context: 'other', integration_id: 15368 }],
  } });
  assert.throws(() => prepare(a), /REFUSED/);
});
test('rejects nonexistent, wrong-app and failed required-check proofs', () => {
  const sha = 'a'.repeat(40);
  const success = { name: REQUIRED.context, head_sha: sha,
    app: { id: 15368 }, status: 'completed', conclusion: 'success' };
  verifyCheckEvidence({ total_count: 1, check_runs: [success] }, sha);
  for (const checks of [
    [],
    [{ ...success, app: { id: 7 } }],
    [{ ...success, conclusion: 'failure' }],
  ]) assert.throws(() => verifyCheckEvidence({
    total_count: checks.length, check_runs: checks,
  }, sha), /REFUSED/);
});
test('rejects readback losing PR protection', () => {
  const p = prepare(baseline()).payload;
  const a = { ...baseline(), rules: p.rules.slice(1) };
  assert.throws(() => verifyResult(baseline(), a), /REFUSED/);
});
