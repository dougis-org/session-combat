## ADDED Requirements

### Requirement: Runtime Node major matches engines

CI jobs and the production Docker image SHALL run the Node major version declared in `package.json` `engines.node` (24), and `@types/node` SHALL stay on that same major.

#### Scenario: CI jobs use the engines Node major

- **Given** `package.json` declares `engines.node` `>=24.0.0`
- **When** `.github/workflows/build-test.yml` is inspected
- **Then** every `node-version` value is the same Node 24.x version and no Node 22 pin remains

#### Scenario: Docker image uses the engines Node major

- **Given** the `Dockerfile` base image `node:${NODE_VERSION}-slim`
- **When** the image is built and `npm ci` (including `patch-package`) runs
- **Then** `NODE_VERSION` is a Node 24.x patch, the build exits 0, and `node --version` in the image reports v24

#### Scenario: Type definitions match runtime major

- **Given** `@types/node` in `package.json`
- **When** `npm ls @types/node` runs
- **Then** the installed version is 24.19.4 or later 24.x, never 26.x
