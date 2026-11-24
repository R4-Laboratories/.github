import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const latest = JSON.parse(readFileSync(
  new URL('../reports/2026-11-24-root-maintainers-live-readback.json', import.meta.url),
  'utf8',
));
const older = JSON.parse(readFileSync(
  new URL('../reports/2026-11-23-public-maintainer-role-evidence.json', import.meta.url),
  'utf8',
));
const olderActive = older.publicRepositories
  .filter(repo => repo.lifecycle === 'active')
  .map(repo => repo.repository);

test('live census accounts for the prior 35 public active repos and new q', () => {
  const expected = new Set([...olderActive, 'UOR-Foundation/q']);
  const actual = latest.repositories.map(row => row.repository);
  assert.equal(expected.size, 36);
  assert.equal(actual.length, 36);
  assert.equal(new Set(actual).size, actual.length);
  assert.deepEqual(new Set(actual), expected);
});

test('all latest observations bind complete root SHA and accepted blob shape', () => {
  for (const row of latest.repositories) {
    assert.equal(row.default_branch, 'main');
    assert.equal(row.path, 'MAINTAINERS.md');
    assert.match(row.root_tree_sha, /^[0-9a-f]{40}$/);
    if (row.result === 'PRESENT') {
      assert.match(row.git_blob_sha, /^[0-9a-f]{40}$/);
    } else {
      assert.equal(row.result, 'NOT_FOUND_IN_ROOT_TREE');
      assert.equal(row.git_blob_sha, null);
    }
  }
});

test('new census counts and private safety limits match the rows', () => {
  const present = latest.repositories.filter(row => row.result === 'PRESENT').length;
  assert.equal(present, 16);
  assert.equal(latest.summary.present, present);
  assert.equal(latest.summary.absent, 20);
  assert.equal(latest.summary.active_public, 36);
  assert.equal(latest.scope.active_public_repositories, 36);
  assert.equal(latest.scope.public_repositories, 39);
  assert.equal(latest.scope.archived_public_excluded, 3);
  assert.equal(latest.scope.private_repositories_queried_for_content, false);
  assert.equal(latest.scope.private_names_exposed, false);
  assert.equal(latest.summary.present_percent, 44.4);
});

test('presence and reporting are not governance authority', () => {
  assert.equal(latest.summary.reviewed_maintainer_appointments, 'NOT_VERIFIED');
  assert.equal(latest.summary.discord_role_mapping, 'NOT_VERIFIED');
  assert.equal(latest.summary.required_checks_enforcement, 'NOT_MEASURED');
  assert.match(latest.limitations.join(' '), /not atomic/i);
  assert.match(latest.limitations.join(' '), /File presence is not accepted owner/i);
  assert.match(latest.limitations.join(' '), /not executed as the collection mechanism/i);
});
