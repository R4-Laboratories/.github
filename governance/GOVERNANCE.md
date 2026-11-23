# UOR Foundation - GitHub Governance Framework

| Property     | Value                              |
| ------------ | ---------------------------------- |
| Version      | 2.3                                |
| Status       | Active                             |
| Scope        | `github.com/UOR-Foundation`        |
| Owner        | UOR Foundation Organization Owners |
| Review cycle | Quarterly                          |

Related docs: [README.md](../README.md) · [CONTRIBUTING.md](../CONTRIBUTING.md)
· [SECURITY.md](../SECURITY.md)

---

## 1. Purpose & Scope

This document defines how the UOR Foundation runs projects on GitHub.

It exists to keep the process clear, fair, and fast so contributors can build
with confidence.

It applies to:

- all repositories in `UOR-Foundation`
- all contributors and maintainers
- code, docs, and release artifacts

## 2. Glossary

| Term              | Meaning                                        |
| ----------------- | ---------------------------------------------- |
| Issue             | A tracked task, bug, or proposal.              |
| Pull Request (PR) | A proposed change to merge.                    |
| Maintainer        | A person responsible for a repository.         |
| Owner             | The accepted Foundation decision authority.    |
| Tier              | A repository class that sets minimum controls. |

## 3. Guiding Principles

- **Open by default** - decisions and process are visible.
- **Clear ownership** - every repo records named or pending maintainers.
- **Pull request before merge** - no direct pushes to protected branches;
  required checks gate every merge.
- **Bias for action** - small PRs, fast feedback, practical decisions.

## 4. Roles, Teams & Escalation

### 4.1 Roles

| Role                  | Core responsibility                         |
| --------------------- | ------------------------------------------- |
| Organization Owner    | Final governance decisions and escalations  |
| Repository Maintainer | Day-to-day repo health, review, and release |
| Contributor           | Accepted changes and project improvements   |

- **Owner:** Accepted Foundation decision authority, not GitHub admin alone.
- **Maintainer:** An Owner-appointed GitHub account with defined scope.
- **Contributor:** Accepted substantive work, ordinarily a merged PR.
- **Participant:** Submitted work without recorded acceptance.
- Other accepted work needs attributable evidence of acceptance.
- Admin access and CODEOWNERS do not appoint a Maintainer.
- Discord roles require verified GitHub-to-Discord account pairing.
- Do not publish private Discord IDs or mappings in public files.
- Do not assign human roles to unverified bot or shared accounts.

### 4.2 Appointments and evidence

- Active repositories need a root `MAINTAINERS.md` directory.
- Record Owner authority, Maintainer handles and scope, and Contributors.
- Cite acceptance evidence for each appointment and contribution.
- Use `NOT_ESTABLISHED` for unresolved roles or authority.
- Do not infer appointments from broad legacy GitHub permissions.
- Owner acceptance is required for role authority and scope changes.
- The directory records evidence; it does not grant platform permissions.
- Use qualified PRs without weakening existing CI and security gates.
- Keep private repository details in authorized private records.
- Apply stricter accepted repository-specific policy where applicable.

### 4.3 Escalation

| Situation              | Path                                             |
| ---------------------- | ------------------------------------------------ |
| PR stalled             | Ping maintainers, then escalate to owners        |
| Technical disagreement | Maintainer decides; owners resolve tie/dispute   |
| Conduct issue          | Report via `SECURITY.md`; owners handle response |

## 5. Repository Classification

| Tier   | Use case                               | Minimum expectation            |
| ------ | -------------------------------------- | ------------------------------ |
| Tier 1 | Core framework and critical specs      | Strong review and verification |
| Tier 2 | Implementations and integrations       | Standard review and CI         |
| Tier 3 | Docs, websites, and presentation repos | Basic review and CI            |
| Tier 4 | Early experiments                      | Clear status and basic hygiene |

### 5.1 Tier 0 Foundation safety baseline

Tier 0 is a common governance floor, not a repository class.

- Protect every repository's default branch against deletion.
- Prevent non-fast-forward updates and force pushes.
- Prefer organization-level rulesets where the plan permits them.
- Verify equivalent repository-level controls otherwise.
- Preserve the separate Tier 1-3 PR and CI requirements.
- Preserve the existing Tier 4 PR recommendation.
- Do not mandate shared CI job names or universal bootstrap.
- Preserve archived repository history without new writes.
- Require owner acceptance and live ruleset readback.
- Confirm negative controls before claiming enforcement.

See the [proposed Tier 0 ruleset](rulesets/README.md).
The candidate remains disabled until separately authorized.

## 6. Repository Standards

### 6.1 Required Files

| File                 | Tier 1 | Tier 2 | Tier 3 | Tier 4 |
| -------------------- | :----: | :----: | :----: | :----: |
| `README.md`          |  Req   |  Req   |  Req   |  Req   |
| `LICENSE`            |  Req   |  Req   |  Req   |  Req   |
| `CONTRIBUTING.md`    |  Req   |  Req   |  Rec   |  Opt   |
| `CODE_OF_CONDUCT.md` |  Req   |  Req   |  Rec   |  Opt   |
| `SECURITY.md`        |  Req   |  Req   |  Opt   |  Opt   |
| `.github/CODEOWNERS` |  Req   |  Req   |  Opt   |  Opt   |
| `MAINTAINERS.md`     |  Req   |  Req   |  Req   |  Req   |
| CI workflow          |  Req   |  Req   |  Rec   |  Opt   |

- `MAINTAINERS.md` applies to active and maintenance-stage repositories.
- Archived repositories are exempt without accepted restoration.
- File presence alone does not prove an accepted maintainer appointment.

### 6.2 Branch Protection Rules

| Rule                       | Tier 1 | Tier 2 | Tier 3 | Tier 4 |
| -------------------------- | :----: | :----: | :----: | :----: |
| PR required                |  Yes   |  Yes   |  Yes   |  Rec   |
| Approving reviews required |   0    |   0    |   0    |   0    |
| Status checks required     |  Yes   |  Yes   |  Yes   |  Opt   |
| Force push allowed         |   No   |   No   |   No   |   No   |

## 7. Change Control & Contribution Workflow

### 7.1 Standard Workflow

1. Open or pick an issue.
2. Create a branch from `main`.
3. Make focused commits.
4. Open a PR linked to the issue.
5. Pass CI (reviews are welcome; none is required to merge).
6. Merge and close.

### 7.2 Branch Naming

Use:

- `feat/{issue#}-{description}`
- `fix/{issue#}-{description}`
- `docs/{issue#}-{description}`
- `chore/{issue#}-{description}`

### 7.3 Commit Messages

Use [Conventional Commits](https://www.conventionalcommits.org/):

`type(scope): description`

### 7.4 Emergency / Hotfix Procedure

For critical issues:

1. Declare severity and notify maintainers/owners.
2. Open a minimal fix PR.
3. Require green CI.
4. Release patch quickly.
5. Add follow-up notes within 48 hours.

## 8. Version Management & Releases

- Use [Semantic Versioning](https://semver.org/) for Tier 1-2 repositories.
- Keep `CHANGELOG.md` updated.
- Publish release notes for every tagged release.

## 9. Peer Review & Quality Assurance

| Requirement                         | Tier 1 | Tier 2 | Tier 3 |
| ----------------------------------- | :----: | :----: | :----: |
| Approving reviews required to merge |   0    |   0    |   0    |
| CI required                         |  Yes   |  Yes   |  Yes   |
| Documentation update when needed    |  Yes   |  Yes   |  Yes   |

## 10. Cross-Repository Coherence

- Use consistent naming and topic tags.
- Keep README links current.
- Prefer shared workflow patterns where practical.

## 11. Repository Lifecycle Management

| Stage       | Description                           |
| ----------- | ------------------------------------- |
| Proposal    | New repo or project idea under review |
| Active      | Normal development                    |
| Maintenance | Limited updates and fixes             |
| Archived    | Read-only historical state            |

Archive only when inactive or superseded, and keep context in README.

## 12. Security & Incident Response

Security policy lives in [SECURITY.md](../SECURITY.md).

Baseline response targets:

| Severity | Acknowledge | Patch target |
| -------- | ----------- | ------------ |
| Critical | 24h         | 72h          |
| High     | 24h         | 7 days       |
| Medium   | 48h         | 30 days      |

## 13. Intellectual Property & Licensing

- Default license policy is MIT across foundation repos.
- Exceptions require owner approval and clear documentation.
- Current known exception:
  [UOR-Framework](https://github.com/UOR-Foundation/UOR-Framework) uses
  Apache-2.0.

---

For day-to-day work, start at [README.md](../README.md) and
[CONTRIBUTING.md](../CONTRIBUTING.md).
