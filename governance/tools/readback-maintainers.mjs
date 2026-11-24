import { pathToFileURL } from 'node:url';

const ORG = 'UOR-Foundation';
const API = 'https://api.github.com';
const SHA = /^[0-9a-f]{40}$/;
const NAME = /^[A-Za-z0-9_.-]+$/;

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

async function getJson(fetcher, path, token) {
  const headers = {
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
    'User-Agent': 'uor-foundation-governance-readback',
  };
  if (token) headers.Authorization = `Bearer ${token}`;
  const response = await fetcher(API + path, { headers });
  assert(response.ok, `GitHub API read failed: HTTP ${response.status}`);
  return response.json();
}

export async function buildMaintainerReadback({
  fetcher = fetch,
  token = '',
  observedAt = new Date(),
} = {}) {
  const publicRepos = [];
  let archived = 0;
  const seen = new Set();
  for (let page = 1; page <= 100; page++) {
    const repos = await getJson(
      fetcher,
      `/orgs/${ORG}/repos?type=public&per_page=100&page=${page}`,
      token,
    );
    assert(Array.isArray(repos), 'Invalid public repository listing');
    for (const repo of repos) {
      // An authorized token must never promote private records into this report.
      if (repo?.private !== false || repo?.visibility === 'private') continue;
      assert(repo.visibility === undefined || repo.visibility === 'public',
        'Unexpected repository visibility');
      assert(typeof repo.name === 'string' && NAME.test(repo.name),
        'Invalid public repository identity');
      assert(repo.full_name === `${ORG}/${repo.name}`,
        'Unexpected public repository owner');
      assert(!seen.has(repo.full_name), 'Duplicate public repository identity');
      seen.add(repo.full_name);
      assert(typeof repo.archived === 'boolean', 'Unknown archive state');
      if (repo.archived) {
        archived++;
        continue;
      }
      assert(typeof repo.default_branch === 'string' && repo.default_branch.length > 0,
        'Missing default branch');
      publicRepos.push({
        repository: repo.full_name,
        default_branch: repo.default_branch,
        name: repo.name,
      });
    }
    if (repos.length < 100) break;
    assert(page < 100, 'Public repository pagination exceeded safety bound');
  }
  assert(publicRepos.length > 0, 'No active public repositories were verified');

  const rows = [];
  // Bound API load and never issue a write request.
  for (let start = 0; start < publicRepos.length; start += 4) {
    const batch = publicRepos.slice(start, start + 4);
    const result = await Promise.all(batch.map(async repo => {
      const tree = await getJson(
        fetcher,
        `/repos/${ORG}/${encodeURIComponent(repo.name)}/git/trees/${encodeURIComponent(repo.default_branch)}`,
        token,
      );
      assert(tree?.truncated === false && Array.isArray(tree.tree),
        'Incomplete or malformed default-branch root tree');
      assert(SHA.test(tree.sha), 'Invalid immutable root-tree SHA');
      const matches = tree.tree.filter(entry => entry.path === 'MAINTAINERS.md');
      assert(matches.length <= 1, 'Ambiguous MAINTAINERS.md root entry');
      const entry = matches[0];
      if (entry) {
        assert(entry.type === 'blob' && SHA.test(entry.sha),
          'MAINTAINERS.md is not a verified blob');
      }
      return {
        repository: repo.repository,
        default_branch: repo.default_branch,
        root_tree_sha: tree.sha,
        path: 'MAINTAINERS.md',
        result: entry ? 'PRESENT' : 'NOT_FOUND_IN_ROOT_TREE',
        git_blob_sha: entry ? entry.sha : null,
      };
    }));
    rows.push(...result);
  }
  rows.sort((a, b) => a.repository.localeCompare(b.repository));
  const present = rows.filter(row => row.result === 'PRESENT').length;
  const absent = rows.length - present;
  return {
    schema: 'uor.foundation.root-maintainers-live-readback/v2',
    observed_at: observedAt.toISOString(),
    status: 'READ_ONLY_FILE_PRESENCE_NOT_OWNER_APPOINTMENT',
    source: 'GitHub REST public repository list and exact root-tree evidence',
    scope: {
      active_public_repositories: rows.length,
      archived_public_excluded: archived,
      private_repositories_queried: false,
      private_names_exposed: false,
    },
    summary: {
      active_public: rows.length,
      present,
      absent,
      present_percent: Math.round(1000 * present / rows.length) / 10,
      reviewed_maintainer_appointments: 'NOT_VERIFIED',
      effective_discord_roles: 'NOT_VERIFIED',
      financial_roi: 'NOT_MEASURED',
    },
    limitations: [
      'Each root tree SHA proves one repository state; the separate repository reads are not organization-atomic.',
      'File presence is not an Owner appointment, Maintainer appointment, Discord identity match, or effective branch protection.',
      'The public-only query excludes private repositories entirely; archived public repositories are counted but not inspected.',
    ],
    repositories: rows,
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  buildMaintainerReadback({ token: process.env.GITHUB_TOKEN ?? '' })
    .then(result => process.stdout.write(JSON.stringify(result, null, 2) + '\n'))
    .catch(error => {
      process.stderr.write(`Read-only census refused: ${error.message}\n`);
      process.exitCode = 1;
    });
}
