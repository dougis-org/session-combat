# Batch 13 handoff

## test-environment-setup

### Requirement: Integration setup logs the selected port

The integration test `globalSetup` SHALL log one line, `[port-select] cwd=<path> port=<number>`, that identifies the port selected for the run.

#### Scenario: Port log appears exactly once per run

- **Given** the integration test suite is started
- **When** `tests/integration/global.setup.ts` runs
- **Then** stdout contains exactly one line matching `[port-select] cwd=<path> port=<number>`

#### Scenario: Log line is greppable across parallel agent outputs

- **Given** two agents run the suite from different directories
- **When** their stdout logs are concatenated
- **Then** each `[port-select]` line names its own working directory and the port selected for it
