# Architecture Decision Records

ADRs record significant architectural decisions, their context and trade-offs. Use sequential identifiers and descriptive filenames. Keep historical decisions; supersede them with a new ADR when necessary.

| ID | Decision | Status |
|---|---|---|
| 0001 | [Monorepo](0001-monorepo.md) | Accepted |
| 0002 | [Next.js](0002-nextjs.md) | Superseded by 0005 |
| 0003 | [Local-first processing](0003-local-first-processing.md) | Accepted |
| 0004 | [Testing strategy](0004-testing-strategy.md) | Accepted |
| 0005 | [TanStack Start](0005-tanstack-start.md) | Accepted |
| 0006 | [Railway release policy](0006-railway-releases.md) | Accepted |

## Template

```markdown
# ADR-NNNN: Title

## Status
Proposed / Accepted / Superseded / Rejected

## Context
What problem and constraints motivate the decision?

## Decision
What approach is selected?

## Consequences
Benefits, costs and limitations.

## Alternatives considered
Other options and why they were not selected.
```
