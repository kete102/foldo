# ADR-0006: Promote staged commits with protected release tags

## Status

Accepted

## Context

Foldo needs a shared test environment and an explicit production release decision.

## Decision

GitHub Actions deploys protected `main` to Railway staging after CI. A new
stable `vMAJOR.MINOR.PATCH` tag triggers production after CI, a main ancestry
check and verification of a successful GitHub staging deployment for that SHA.
Keep Railway repository triggers disabled. Use one project token per environment.

## Consequences

Feature branches cannot overwrite staging. Administrators control releases and
must preserve the GitHub environment policies and deployment history. Railway
rebuilds the same commit in each environment, so build outputs can differ.
Direct Railway access remains a separate administrative privilege.

See the [release procedure](../RELEASES.md).
