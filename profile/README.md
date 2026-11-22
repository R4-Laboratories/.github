![UOR Foundation preliminary banner: open systems, research and stewardship; placeholder not approved](readme-banner-PLACEHOLDER.png)

**Artwork status:** Illustrative placeholder, pending UOR Foundation brand
approval.

# UOR Foundation

[![Profile lint](https://github.com/UOR-Foundation/.github/actions/workflows/lint.yml/badge.svg?branch=main)](https://github.com/UOR-Foundation/.github/actions/workflows/lint.yml)
[![Governance](https://img.shields.io/badge/policy-governance-718096)](../governance/GOVERNANCE.md)
[![Security reporting](https://img.shields.io/badge/security-reporting-718096)](../SECURITY.md)

[Repository map](#repository-map) ·
[Contributing](#governance-and-participation)

The UOR Foundation stewards the Universal Object Reference (UOR) framework and
supports related open-source projects.

**Why it matters:** Digital information often has different names and
descriptions across programs. That makes it harder to tell whether two systems
are working with the same object or whether a technical claim has been checked.
UOR explores shared rules for identifying and describing digital objects. The
Foundation keeps its projects, decisions, and contribution paths accessible to
the public.

The links below are starting points, not claims that every project is released,
certified, or production-ready. Each repository defines its own current
capabilities, limitations, and verification evidence.

## Contents

- [Repository map](#repository-map)
  - [Applications and experiences](#applications-and-experiences)
  - [Modeling and verification](#modeling-and-verification)
  - [Developer libraries and integration](#developer-libraries-and-integration)
  - [Core framework and standards](#core-framework-and-standards)
  - [Supporting infrastructure and examples](#supporting-infrastructure-and-examples)
  - [Research and experimental projects](#research-and-experimental-projects)
- [Governance and participation](#governance-and-participation)

## Repository map

Start with applications and work toward the lower-level tools and shared
definitions that make them possible. The groups describe each repository's
**primary role**, not maturity, certification, or a strict dependency chain.
Follow each project's README for its actual capabilities and verification
status.

### Applications and experiences

- [Prism Foundry](https://github.com/UOR-Foundation/foundry): browser-facing
  application creation and verification experience; review its documented proof
  scope and deployment boundaries.
- [UOR Foundry](https://github.com/UOR-Foundation/uor-foundry): modeled
  organization-management platform; full application acceptance is not complete.
- [UORust](https://github.com/UOR-Foundation/UORust): builds source-linked
  descriptions of Rust projects and records unsupported cases.
- [UOR Comms](https://github.com/UOR-Foundation/uor-comms): experimental peer
  messaging; not a production-ready encrypted messenger.
- [Holo Search](https://github.com/UOR-Foundation/holo-search): browser-facing
  discovery and verification of addressable Prism applications.
- [prism-code](https://github.com/UOR-Foundation/prism-code): experimental
  dataflow-policy application; its modeled scope exceeds accepted CLI and site
  artifacts.
- [Foundation website](https://github.com/UOR-Foundation/website): source for
  the public Foundation website and its publication workflow.

### Modeling and verification

- [PrismPM](https://github.com/UOR-Foundation/prismpm): model-driven builds,
  application artifacts, and verification evidence.
- [LexLean](https://github.com/UOR-Foundation/lexlean): turns controlled
  technical source into readable documents and Lean-checkable programs.

### Developer libraries and integration

- [Prism](https://github.com/UOR-Foundation/prism): Rust toolkit exposing
  supported UOR building blocks through one developer interface.
- [UOR-ADDR](https://github.com/UOR-Foundation/uor-addr): content-based
  identifiers for supported data formats.
- [UOR JCS NFC](https://github.com/UOR-Foundation/uor-jcs-nfc): draft JSON
  canonicalization and digest profile; registry acceptance is not established.
- [UOR-MATMUL](https://github.com/UOR-Foundation/uor-matmul): matrix
  multiplication library and its exactness/conformance evidence.
- [MCP](https://github.com/UOR-Foundation/mcp) and
  [LexLean MCP](https://github.com/UOR-Foundation/lexlean-mcp): modeled protocol
  core and LexLean tool interface; consult each project's conformance status.

### Core framework and standards

- [UOR Framework](https://github.com/UOR-Foundation/uor-framework): shared
  vocabulary, generated interfaces, and framework-level checks.
- [UOR Conformance](https://github.com/UOR-Foundation/uor-conformance):
  standards-program scaffold for conformance profiles and test vectors.
- [UOR V&V](https://github.com/UOR-Foundation/uor-vv): standards-program
  scaffold for verification and validation requirements.
- [UOR NANDA](https://github.com/UOR-Foundation/uor-nanda): proposed Nanda Town
  interoperability program and verification gates; a standards scaffold.

### Supporting infrastructure and examples

- [Template](https://github.com/UOR-Foundation/template): starter repository and
  pinned development tooling.
- [Calculator Example](https://github.com/UOR-Foundation/calculator-example):
  application-model example and acceptance work.
- [Kappa Registry](https://github.com/UOR-Foundation/kappa-registry):
  content-addressed multiprotocol registry implementation.
- [Kappa Distribution](https://github.com/UOR-Foundation/kappa-distribution):
  prospective distribution component; its repository is currently a scaffold.
- [Foundry Web](https://github.com/UOR-Foundation/foundry-web): portal
  publication repository, distinct from the UOR Foundry application source.
- [GrimoireLab Discord](https://github.com/UOR-Foundation/grimoirelab-discord):
  modeled Discord ingestion contribution intended for upstream CHAOSS tools;
  verify acceptance with that upstream project.

### Research and experimental projects

- [UOR-R4](https://github.com/UOR-Foundation/uor-r4): experimental geometric
  language modeling; pre-alpha research, not a conversational product.
- [Compression](https://github.com/UOR-Foundation/compression): UORC compression
  research and implementation work.
- [MNIST](https://github.com/UOR-Foundation/mnist): modeled machine-learning
  example and research work.
- [Nest UOR](https://github.com/UOR-Foundation/nest-uor): ruleset-tagged
  addressing experiment for the Nanda Town DataFacts layer.
- [Malachite USDC](https://github.com/UOR-Foundation/malachite-usdc):
  experimental consensus and content-reference network benchmarks.
- [F1](https://github.com/UOR-Foundation/f1): mathematical research program; its
  conjectures must not be presented as proven results.
- [OOO](https://github.com/UOR-Foundation/ooo): exploratory formal mapping of
  object-oriented ontology into UOR concepts.

[Browse all Foundation repositories](https://github.com/orgs/UOR-Foundation/repositories)
for additional tooling, research, and project-specific sources.

## Governance and participation

**Your first contribution:** choose a project above, read its README and current
limitations, then review its open issues and contribution rules. For an
organization-wide policy change, start with the documents below.

Foundation policies and contributor instructions are maintained in the linked
documents.

- [Contributor guide](https://github.com/UOR-Foundation/.github/blob/main/CONTRIBUTING.md)
- [Governance framework](https://github.com/UOR-Foundation/.github/blob/main/governance/GOVERNANCE.md)
- [Repository standards](https://github.com/UOR-Foundation/.github/blob/main/STANDARDS.md)
- [Project lifecycle](https://github.com/UOR-Foundation/.github/blob/main/toc/README.md)
- [Security reporting](https://github.com/UOR-Foundation/.github/blob/main/SECURITY.md)
- [Community model](https://github.com/UOR-Foundation/community)
