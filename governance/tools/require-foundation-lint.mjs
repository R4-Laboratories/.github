#!/usr/bin/env node
/**
 * Owner-operated, narrowly scoped repair for Foundation ruleset 27250390.
 * Default is READ-ONLY. An explicit --apply and exact ruleset revision are needed to write.
 * This is not a Qortara authority decision or a general-purpose ruleset updater.
 */
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

export const RULESET_PATH = 'repos/UOR-Foundation/.github/rulesets/27250390';
export const REQUIRED = { context: 'lint / markdown', integration_id: 15368 };
const PROOFS = [
  { pr: 27, sha: '4bf9aa2db1102eaf8b2ccec3e0f488c1f453ad87' },
  { pr: 29, sha: '095229e0fb52ef3ab561745f11171acdda034e84' },
];
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const refuse = (why) => { throw new Error('REFUSED: ' + why); };

export function prepare(current) {
  if (current?.id !== 27250390 || current.name !== 'governance-6.2-t3' ||
      current.source !== 'UOR-Foundation/.github' || current.source_type !== 'Repository' ||
      current.enforcement !== 'active' || current.target !== 'branch' ||
      !same(current.conditions?.ref_name, { exclude: [], include: ['~DEFAULT_BRANCH'] })) {
    refuse('unexpected target, source, branch scope, or enforcement');
  }
  const actors = current.bypass_actors;
  if (!Array.isArray(actors) || actors.length !== 1 ||
      actors[0].actor_type !== 'OrganizationAdmin' ||
      actors[0].bypass_mode !== 'always' ||
      ![null, 1].includes(actors[0].actor_id)) {
    refuse('bypass configuration unknown or different; requires owner review');
  }
  const rules = current.rules;
  if (!Array.isArray(rules)) refuse('rules are unavailable');
  const types = rules.map(r => r.type).sort();
  const baseTypes = ['non_fast_forward', 'pull_request'];
  const withCheck = [...baseTypes, 'required_status_checks'].sort();
  const existing = same(types, withCheck);
  if (!same(types, baseTypes) && !existing) {
    refuse('additional or unexpected rule type; refuse to overwrite');
  }
  const prRule = rules.find(r => r.type === 'pull_request');
  if (!prRule || prRule.parameters?.required_approving_review_count !== 0 ||
      prRule.parameters.require_code_owner_review !== false ||
      prRule.parameters.required_review_thread_resolution !== false) {
    refuse('accepted PR/reviewer settings are different');
  }
  const added = {
    type: 'required_status_checks',
    parameters: {
      strict_required_status_checks_policy: false,
      do_not_enforce_on_create: false,
      required_status_checks: [REQUIRED],
    },
  };
  const currentCheck = rules.find(r => r.type === 'required_status_checks');
  if (existing && (!same(currentCheck.parameters.required_status_checks, [REQUIRED]) ||
      currentCheck.parameters.strict_required_status_checks_policy !== false)) {
    refuse('required checks already differ; no overwrite allowed');
  }
  const payload = {
    name: current.name, target: current.target, enforcement: current.enforcement,
    conditions: current.conditions,
    bypass_actors: actors.map(a => ({
      actor_id: a.actor_id, actor_type: a.actor_type, bypass_mode: a.bypass_mode,
    })),
    rules: existing ? rules : [...rules, added],
  };
  return { alreadyConfigured: existing, payload, updatedAt: current.updated_at };
}

export function verifyCheckEvidence(result, sha) {
  if (!Array.isArray(result?.check_runs) || !Number.isInteger(result.total_count))
    refuse('missing check-run evidence');
  const matches = result.check_runs.filter(c => c.name === REQUIRED.context &&
    c.head_sha === sha && c.app?.id === REQUIRED.integration_id);
  if (!matches.some(c => c.status === 'completed' && c.conclusion === 'success'))
    refuse('GitHub Actions lint success absent at ' + sha);
}

export function verifyResult(before, after) {
  const b = prepare(before);
  const a = prepare(after);
  if (!a.alreadyConfigured || !same(a.payload, b.payload))
    refuse('post-write readback differs from intended tightened rules');
}

function gh(args, input) {
  return JSON.parse(execFileSync('gh', ['api', ...args], {
    input, encoding: 'utf8', maxBuffer: 2_000_000,
    stdio: ['pipe', 'pipe', 'pipe'],
  }));
}

function main(args) {
  const apply = args.includes('--apply');
  const pos = args.indexOf('--expected-updated-at');
  const revisionPos = pos >= 0 ? pos + 1 : -1;
  const allowed = new Set(['--apply', '--expected-updated-at']);
  if (args.some(a => a.startsWith('--') && !allowed.has(a)) ||
      args.some((a, i) => i !== revisionPos && !a.startsWith('--')))
    refuse('unknown argument');
  if (args.filter(x => x === '--apply').length !== Number(apply) ||
      args.filter(x => x === '--expected-updated-at').length !== Number(pos >= 0))
    refuse('duplicate argument');
  const expectedRevision = pos >= 0 ? args[revisionPos] : null;
  if (apply && (!expectedRevision || expectedRevision.startsWith('--')))
    refuse('owner must specify --expected-updated-at from a reviewed dry run');
  if (!apply && pos >= 0) refuse('revision flag only applies with --apply');

  const original = gh([RULESET_PATH]);
  const plan = prepare(original);
  if (apply && original.updated_at !== expectedRevision)
    refuse('ruleset revision changed since owner approval; dry-run again');
  for (const proof of PROOFS)
    verifyCheckEvidence(gh(['repos/UOR-Foundation/.github/commits/' +
      proof.sha + '/check-runs?per_page=100']), proof.sha);
  if (plan.alreadyConfigured) {
    process.stdout.write('Already configured; required GitHub Actions lint is present. No write.\n');
    return;
  }
  process.stdout.write(JSON.stringify({
    ruleset: RULESET_PATH, mode: apply ? 'apply' : 'dry-run',
    expectedUpdatedAt: original.updated_at, addRequiredCheck: REQUIRED,
    existingRulesRetained: original.rules.map(r => r.type),
    bypassActorsRetained: original.bypass_actors.map(a => a.actor_type),
    note: 'Owner must test absent/failing checks and merge behavior after application.',
  }, null, 2) + '\n');
  if (!apply) return;
  const fresh = gh([RULESET_PATH]);
  if (!same(fresh, original)) refuse('concurrent ruleset update detected; no write');
  gh(['-X', 'PUT', RULESET_PATH, '--input', '-'], JSON.stringify(plan.payload));
  verifyResult(original, gh([RULESET_PATH]));
  process.stdout.write('Readback verified: original PR and bypass rules retained, lint required.\n');
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  try { main(process.argv.slice(2)); }
  catch (error) { process.stderr.write(error.message + '\n'); process.exitCode = 1; }
}
