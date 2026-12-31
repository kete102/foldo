#!/usr/bin/env bash
set -euo pipefail

: "${RAILWAY_TOKEN:?Set RAILWAY_TOKEN in the GitHub environment}"
case "$GITHUB_REF" in
  refs/heads/main) target=staging ;;
  refs/tags/v*.*.*) target=production ;;
  *) exit 1 ;;
esac

scope=(--service web-app --environment "$target")
id=$(railway up "${scope[@]}" --detach --json --message "$GITHUB_REF_NAME @ $(git rev-parse HEAD)" |
  jq -er 'select(.deploymentId) | .deploymentId')
echo "Railway $target deployment: $id"

for ((attempt=0; attempt<90; attempt++)); do
  status=$(railway deployment list "${scope[@]}" --json |
    jq -r --arg id "$id" '.[] | select(.id == $id) | .status')
  case "$status" in
    SUCCESS) echo "Deployment $id succeeded."; exit 0 ;;
    ''|INITIALIZING|QUEUED|WAITING|BUILDING|DEPLOYING) sleep 10 ;;
    *) echo "::error::Deployment $id returned $status."; exit 1 ;;
  esac
done
echo "::error::Timed out waiting for $id. Check Railway before retrying."
exit 1
