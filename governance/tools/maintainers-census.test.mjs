import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = file => JSON.parse(readFileSync(
  new URL('../reports/' + file, import.meta.url),
  'utf8',
));

const census = read('2026-11-23-root-maintainers-readback.json');
const roleEvidence = read('2026-11-23-public-maintainer-role-evidence.json');
const repositorySet = new Set(
  roleEvidence.publicRepositories
    .filter(repo => repo.lifecycle === 'active')
    .map(repo => repo.repository),
);

test('root maintainer census contains exactly the known active public set', () => {
  const names = census.repositories.map(entry => entry.repository);
  assert.equal(repositorySet.size, 35);
  assert.equal(names.length, 35);
  assert.equal(new Set(names).size, 35);
  assert.deepEqual(new Set(names), repositorySet);
});

test('every census row is a scoped root-path observation', () => {
  for (const row of census.repositories) {
    assert.equal(row.path, 'MAINTAINERS.md');
    assert.ok(repositorySet.has(row.repository));
    if (row.result === 'PRESENT') {
      assert.match(row.git_blob_sha, /^[a-f0-9]{40}$/);
    } else {
      assert.equal(row.result, 'NOT_FOUND_ON_DEFAULT_BRANCH');
      assert.equal(row.git_blob_sha, null);
    }
  }
});

test('the reported file-presence counts reconcile with the rows', () => {
  const present = census.repositories.filter(x => x.result === 'PRESENT').length;
  const absent = census.repositories.length - present;
  assert.equal(present, 7);
  assert.equal(absent, 28);
  assert.equal(census.summary.present, present);
  assert.equal(census.summary.absent, absent);
  assert.equal(census.summary.active_public, census.repositories.length);
  assert.equal(census.summary.present_percent, 20);
  assert.equal(census.summary.missing_percent, 80);
});

test('the snapshot never promotes file presence to maintainer authority', () => {
  assert.equal(census.summary.reviewed_maintainer_appointments, 'NOT_VERIFIED');
  assert.equal(census.summary.effective_discord_roles, 'NOT_VERIFIED');
  assert.equal(census.scope.private_names_exposed, false);
  assert.equal(census.scope.archived_public_excluded, 3);
  assert.equal(census.scope.private_repositories_aggregated_only, 4);
});

test('reported privacy and non-atomic observation caveats are retained', () => {
  const caveats = census.limitations.join(' ');
  assert.match(caveats, /not bound to an atomic/i);
  assert.match(caveats, /File presence does not establish/i);
  assert.match(caveats, /Private repository names/i);
});
