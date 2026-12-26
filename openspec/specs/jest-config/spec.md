# jest-config Specification

## Purpose

Defines the Jest integration test configuration and npm scripts so all integration tests, including testcontainer-dependent suites, run through a single `test:integration` entry point.

## Requirements

### Requirement: Operability

The system SHALL run all integration tests, including testcontainer-dependent suites, through `npm run test:integration` using `jest.integration.config.js` without a separate Docker Jest config or `test:docker` script.

#### Scenario: test:integration replaces test:docker

- **Given** `jest.docker.config.js` is not present and `jest.integration.config.js` is configured for `test:integration`
- **When** a developer runs `npm run test:integration`
- **Then** all integration tests including testcontainer-dependent ones execute through `jest.integration.config.js`
