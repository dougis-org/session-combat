# VERITY.md — Quality Gate

> This project uses [Verity](https://verity.md) to enforce quality and security standards on AI-generated code.

**URL:** https://server.verity.md/functions/v1
**Project:** b3d688e1-0b2e-4ac4-b33f-7a9bccfe9988
**Standard:** v2 (adopted from the service, created by claude-code\+verity-catalogue)

## Quality Dimensions
- type\_safety

## Review Packs
- verity/core
- verity/agent-behavior
- verity/web

The Verity service expands each pack into its patterns. What each pack holds: `verity standard catalogue <pack>`, or https://verity.md/review-packs. What this project's review reads: `verity standard get --resolved`

## Project Patterns
- api-auth-required
- validation-before-db
- no-direct-db-in-routes
- password-hash-required

## How It Works
Every time the coding agent stops, the Verity hook:
1. Runs static analysis via @codacy/analysis-cli
2. Sends results + code to the Verity service
3. An independent model reviews the code
4. Returns PASS / WARN / FAIL with actionable findings

_This Standard came from the service — the team's shared version. To change it,
edit `.verity/standard.yaml` and run `verity standard push`, or re-synthesize
from the codebase with `verity standard synthesize --force`._
