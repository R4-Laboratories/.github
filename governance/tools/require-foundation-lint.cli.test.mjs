import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync, readFileSync, chmodSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, delimiter } from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const target = fileURLToPath(new URL('./require-foundation-lint.mjs', import.meta.url));
const cliTest = process.platform === 'win32' ? test.skip : test;
const baseline = {
  id: 27250390, name: 'governance-6.2-t3',
  target: 'branch', source_type: 'Repository',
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
};
const mock = [
  '#!/usr/bin/env node',
  "const fs = require('node:fs');",
  'const args = process.argv.slice(2);',
  "if (args[0] !== 'api') process.exit(44);",
  'const path = args[1];',
  "if (path === 'repos/UOR-Foundation/.github/rulesets/27250390') {",
  "  process.stdout.write(fs.readFileSync(process.env.MOCK_RULESET, 'utf8'));",
  '  process.exit(0);',
  '}',
  "if (path.startsWith('repos/UOR-Foundation/.github/commits/') &&",
  "    path.endsWith('/check-runs?per_page=100')) {",
  "  const sha = path.split('/')[4];",
  "  process.stdout.write(JSON.stringify({ total_count: 1, check_runs: [{",
  "    name: 'lint / markdown', head_sha: sha, app: { id: 15368 },",
  "    status: 'completed', conclusion: 'success'",
  "  }] }));",
  '  process.exit(0);',
  '}',
  "if (args[1] === '-X' && args[2] === 'PUT') {",
  "  const input = JSON.parse(fs.readFileSync(0, 'utf8'));",
  "  const old = JSON.parse(fs.readFileSync(process.env.MOCK_RULESET, 'utf8'));",
  '  fs.writeFileSync(process.env.MOCK_RULESET, JSON.stringify({ ...old, ...input }));',
  "  fs.appendFileSync(process.env.MOCK_WRITES, 'PUT\\n');",
  '  process.stdout.write(JSON.stringify({ ...old, ...input }));',
  '  process.exit(0);',
  '}',
  'process.exit(45);',
  '',
].join('\n');

function withMock(fn) {
  const dir = mkdtempSync(join(tmpdir(), 'uor-ruleset-'));
  try {
    const fakeGh = join(dir, 'gh');
    writeFileSync(fakeGh, mock);
    chmodSync(fakeGh, 0o755);
    const rule = join(dir, 'ruleset.json');
    const writes = join(dir, 'writes');
    writeFileSync(rule, JSON.stringify(baseline));
    writeFileSync(writes, '');
    const env = {
      ...process.env,
      PATH: dir + delimiter + process.env.PATH,
      MOCK_RULESET: rule,
      MOCK_WRITES: writes,
    };
    const run = (args = []) => spawnSync(process.execPath, [target, ...args], {
      env, encoding: 'utf8',
    });
    return fn({ run, rule, writes });
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

cliTest('dry run makes no ruleset writes', () => withMock(({ run, writes }) => {
  const result = run();
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /dry-run/);
  assert.equal(readFileSync(writes, 'utf8'), '');
}));
cliTest('expired owner-approved revision makes no writes', () => withMock(({ run, writes }) => {
  const result = run(['--apply', '--expected-updated-at', 'stale']);
  assert.equal(result.status, 1);
  assert.match(result.stderr, /REFUSED/);
  assert.equal(readFileSync(writes, 'utf8'), '');
}));
cliTest('matching owner-reviewed timestamp still cannot perform non-atomic PUT', () => withMock(({ run, writes, rule }) => {
  const before = readFileSync(rule, 'utf8');
  const result = run(['--apply', '--expected-updated-at', baseline.updated_at]);
  assert.equal(result.status, 1);
  assert.match(result.stderr, /REFUSED: ruleset write disabled/);
  assert.equal(readFileSync(writes, 'utf8'), '');
  assert.equal(readFileSync(rule, 'utf8'), before);
}));
cliTest('revision-only and unknown args refuse without GitHub writes', () => withMock(({ run, writes }) => {
  for (const args of [
    ['--expected-updated-at', baseline.updated_at],
    ['--apply'],
    ['--unknown'],
  ]) {
    const result = run(args);
    assert.equal(result.status, 1);
    assert.match(result.stderr, /REFUSED/);
  }
  assert.equal(readFileSync(writes, 'utf8'), '');
}));
