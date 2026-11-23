import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const file = new URL('../rulesets/tier0-default-branch.json', import.meta.url);
const candidate = JSON.parse(readFileSync(file, 'utf8'));

function verifyTier0(input) {
  assert.equal(input?.target, 'branch');
  assert.equal(input?.enforcement, 'disabled');
  assert.equal(typeof input.name, 'string');
  assert.ok(input.name.includes('Tier 0'));

  assert.deepEqual(input.bypass_actors, []);
  assert.deepEqual(input.conditions, {
    ref_name: { include: ['~DEFAULT_BRANCH'], exclude: [] },
    repository_name: { include: ['~ALL'], exclude: [] },
  });
  assert.deepEqual(input.rules, [
    { type: 'deletion' },
    { type: 'non_fast_forward' },
  ]);

  assert.deepEqual(Object.keys(input).sort(), [
    'bypass_actors', 'conditions', 'enforcement', 'name',
    'rules', 'target',
  ]);
}

const altered = (apply) => {
  const copy = structuredClone(candidate);
  apply(copy);
  return copy;
};

test('Tier 0 source is a disabled default-branch safety proposal', () => {
  verifyTier0(candidate);
});

test('Tier 0 refuses accidental activation in versioned candidate', () => {
  assert.throws(() => verifyTier0(altered(x => {
    x.enforcement = 'active';
  })));
});

test('Tier 0 refuses silently narrower repository or branch scope', () => {
  assert.throws(() => verifyTier0(altered(x => {
    x.conditions.repository_name.include = ['sample'];
  })));
  assert.throws(() => verifyTier0(altered(x => {
    x.conditions.ref_name.include = ['refs/heads/main'];
  })));
});

test('Tier 0 refuses bypasses, omitted safety rules or weakened rules', () => {
  assert.throws(() => verifyTier0(altered(x => {
    x.bypass_actors = [{ actor_type: 'OrganizationAdmin', bypass_mode: 'always' }];
  })));
  assert.throws(() => verifyTier0(altered(x => {
    x.rules.pop();
  })));
  assert.throws(() => verifyTier0(altered(x => {
    x.rules = [{ type: 'non_fast_forward' }];
  })));
});

test('Tier 0 refuses universal CI or mandatory approval additions', () => {
  assert.throws(() => verifyTier0(altered(x => {
    x.rules.push({ type: 'required_status_checks', parameters: {
      required_status_checks: [{ context: 'bootstrap' }],
    } });
  })));
  assert.throws(() => verifyTier0(altered(x => {
    x.rules.push({ type: 'pull_request', parameters: {
      required_approving_review_count: 1,
    } });
  })));
});

test('Tier 0 refuses unreviewed API request fields', () => {
  assert.throws(() => verifyTier0(altered(x => {
    x.extra = 'unexpected';
  })));
});
