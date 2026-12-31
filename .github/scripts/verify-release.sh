#!/usr/bin/env bash
set -euo pipefail

number='(0|[1-9][0-9]*)'
if [[ ! $GITHUB_REF_NAME =~ ^v$number\.$number\.$number$ ]]; then
  echo "::error::Expected a stable version tag such as v1.2.3."
  exit 1
fi

sha=$(git rev-parse HEAD)
if ! git merge-base --is-ancestor "$sha" origin/main; then
  echo "::error::The tagged commit must belong to main."
  exit 1
fi

# Later deployments can mark an earlier success inactive. Keep rollback possible.
repo="repos/$GITHUB_REPOSITORY"
# The staging environment only admits main. GitHub may record the ref as a SHA.
ids=$(gh api --paginate "$repo/deployments?environment=staging&sha=$sha" --jq '.[].id')
for id in $ids; do
  states=$(gh api --paginate "$repo/deployments/$id/statuses" --jq '.[].state')
  if grep -qx success <<< "$states"; then
    echo "Verified staging deployment $id for $sha."
    exit 0
  fi
done
echo "::error::No successful staging deployment from main for $sha."
exit 1
