#!/usr/bin/env bash
set -euo pipefail

# Run the real scripts with local stand-ins. Never use live credentials here.
unset GH_TOKEN GITHUB_TOKEN RAILWAY_API_TOKEN
export GITHUB_REPOSITORY=example/test RAILWAY_TOKEN=test
git() {
  case "$1" in
    rev-parse) echo abc ;;
    merge-base) [[ ${ON_MAIN:-yes} == yes ]] ;;
    *) return 1 ;;
  esac
}
gh() {
  case "$3" in
    'repos/example/test/deployments?environment=staging&sha=abc') echo 42 ;;
    repos/example/test/deployments/42/statuses) printf '%s\n' inactive "${STATE:-success}" ;;
    *) return 1 ;;
  esac
}
railway() {
  [[ " $* " == *" --service web-app --environment $EXPECTED "* ]] || return 1
  case "$1" in
    up) echo '{"deploymentId":"current"}' ;;
    deployment) printf '[{"id":"other","status":"SUCCESS"},{"id":"current","status":"%s"}]\n' "${STATUS:-SUCCESS}" ;;
    *) return 1 ;;
  esac
}
export -f git gh railway

reject() {
  if bash ".github/scripts/$1.sh" >/dev/null 2>&1; then
    echo "Expected $1 to reject $GITHUB_REF_NAME"
    exit 1
  fi
}

for tag in v1.2 v1.2.3-beta v01.2.3 v1.02.3 v1.2.03; do
  GITHUB_REF_NAME=$tag reject verify-release
done
export GITHUB_REF_NAME=v1.0.12 GITHUB_REF=refs/tags/v1.0.12 EXPECTED=production
ON_MAIN=no reject verify-release
STATE=failure reject verify-release
bash .github/scripts/verify-release.sh
bash .github/scripts/deploy.sh
STATUS=FAILED reject deploy
RAILWAY_TOKEN='' reject deploy
GITHUB_REF=refs/heads/feature reject deploy
EXPECTED=staging GITHUB_REF=refs/heads/main GITHUB_REF_NAME=main bash .github/scripts/deploy.sh
