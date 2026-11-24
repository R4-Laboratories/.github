import test from 'node:test';
import assert from 'node:assert/strict';
import { buildMaintainerReadback } from './readback-maintainers.mjs';

const sha = digit => digit.repeat(40);
const publicRepo = (name, archived = false) => ({
  name, full_name: 'UOR-Foundation/' + name, private: false,
  visibility: 'public', archived, default_branch: 'main',
});
const privateRepo = name => ({
  name, full_name: 'UOR-Foundation/' + name, private: true,
  visibility: 'private', archived: false, default_branch: 'main',
});
const response = (body, status = 200) => ({
  ok: status >= 200 && status < 300,
  status,
  json: async () => body,
});

function fixture(repos, trees = {}) {
  const requested = [];
  const fetcher = async url => {
    const p = new URL(url);
    requested.push(p.pathname);
    if (p.pathname === '/orgs/UOR-Foundation/repos') {
      return response(repos);
    }
    const name = decodeURIComponent(p.pathname.split('/')[3]);
    return trees[name] ?? response({ truncated: false, sha: sha('a'), tree: [] });
  };
  return { fetcher, requested };
}

test('public-only root tree census binds positives and negatives to exact SHAs', async () => {
  const { fetcher, requested } = fixture([
    publicRepo('one'), publicRepo('two'), publicRepo('archived', true),
    privateRepo('private-secret'),
  ], {
    one: response({ truncated: false, sha: sha('a'),
      tree: [{ path: 'MAINTAINERS.md', type: 'blob', sha: sha('b') }] }),
    two: response({ truncated: false, sha: sha('c'), tree: [] }),
  });
  const data = await buildMaintainerReadback({
    fetcher, observedAt: new Date('2026-11-24T00:00:00Z'),
  });
  assert.equal(data.summary.active_public, 2);
  assert.equal(data.summary.present, 1);
  assert.equal(data.summary.absent, 1);
  assert.equal(data.scope.archived_public_excluded, 1);
  assert.equal(data.scope.private_repositories_queried, false);
  assert.equal(data.repositories[0].git_blob_sha, sha('b'));
  assert.equal(data.repositories[1].root_tree_sha, sha('c'));
  assert.equal(data.repositories[1].result, 'NOT_FOUND_IN_ROOT_TREE');
  assert.ok(!JSON.stringify(data).includes('private-secret'));
  assert.ok(!requested.some(url => url.includes('private-secret')));
  assert.ok(!requested.some(url => url.includes('archived/git/')));
});

test('tree API denial fails closed instead of interpreting absence', async () => {
  const { fetcher } = fixture([publicRepo('one')], {
    one: response({ message: 'rate limit' }, 403),
  });
  await assert.rejects(buildMaintainerReadback({ fetcher }), /HTTP 403/);
});

test('truncated roots and non-blob maintainer paths are refused', async () => {
  const incomplete = fixture([publicRepo('one')], {
    one: response({ truncated: true, sha: sha('a'), tree: [] }),
  });
  await assert.rejects(buildMaintainerReadback({ fetcher: incomplete.fetcher }),
    /Incomplete or malformed/);
  const directory = fixture([publicRepo('one')], {
    one: response({ truncated: false, sha: sha('a'),
      tree: [{ path: 'MAINTAINERS.md', type: 'tree', sha: sha('b') }] }),
  });
  await assert.rejects(buildMaintainerReadback({ fetcher: directory.fetcher }),
    /not a verified blob/);
});

test('duplicate listing identities are refused', async () => {
  const { fetcher } = fixture([publicRepo('one'), publicRepo('one')]);
  await assert.rejects(buildMaintainerReadback({ fetcher }),
    /Duplicate public repository/);
});

test('public repository pagination is complete when first page has 100 rows', async () => {
  const repos = Array.from({ length: 100 }, (_, i) => publicRepo('r' + i));
  const requested = [];
  const fetcher = async url => {
    const p = new URL(url);
    if (p.pathname === '/orgs/UOR-Foundation/repos') {
      return response(p.searchParams.get('page') === '1' ? repos : [publicRepo('last')]);
    }
    requested.push(p.pathname);
    return response({ truncated: false, sha: sha('a'), tree: [] });
  };
  const result = await buildMaintainerReadback({ fetcher });
  assert.equal(result.summary.active_public, 101);
  assert.equal(result.summary.absent, 101);
  assert.equal(requested.length, 101);
});
