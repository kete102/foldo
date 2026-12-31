# Staging, releases and rollback

Merge a PR into `main` to deploy `web-app` to [staging](https://staging.foldo.es).
PRs run checks only. Verify the staging deployment and test the app before tagging.

Sign in through Cloudflare Access. When `RAILWAY_ENVIRONMENT_NAME=staging`,
Nitro requires a signed Access assertion for the staging application, including
on the Railway hostname. After deployment, verify that the custom domain prompts
for login, the authenticated page loads, and direct unauthenticated Railway
requests return 401. If the Access application is recreated, update its public
issuer and audience in `apps/web/src/lib/server/cloudflare-access.ts`.

## Search indexing

The root robots tag defaults to `noindex, nofollow`. Only a build with
`RAILWAY_ENVIRONMENT_NAME=production` and `VITE_ALLOW_INDEXING=true` opts in
to indexing. Rebuild after changing the flag. Staging always opts out.
This directive does not restrict access to the site.

## Release

1. In GitHub Deployments, copy the full commit SHA from the successful staging
   deployment you tested. Check that the release version is unused.
2. As a repository administrator, create and push a single annotated tag.
   Replace the example version and SHA:

   ```sh
   git fetch origin main --tags
   git tag -a v1.0.0 TESTED_SHA -m "Release v1.0.0"
   git push origin refs/tags/v1.0.0
   ```

3. Check the CI run for the tag. It verifies the commit belongs to `main` and
   previously succeeded in staging. Confirm the deployment ID in Railway and
   smoke-test [production](https://foldo.es).

Pushing the tag starts the release. Publishing a GitHub Release is optional.
Use stable versions only. The `v*.*.*` protection also prevents editing or
deleting malformed tags matching that pattern.

## Recovery

If staging was still running when the tag was pushed, wait for staging to
succeed and rerun the failed job. If a deployment times out, inspect its exact
ID in Railway before retrying. To roll back, release a previously working,
staging-verified commit with a new patch version. For commits predating this
workflow, revert the regression through a PR, test on staging and tag the fix.

## Environment setup

Keep Railway GitHub triggers disabled. In Railway project settings, create
two project tokens, one scoped to each environment. Store each as the
`RAILWAY_TOKEN` environment secret in the corresponding GitHub environment:

| GitHub environment | Allowed ref | Railway environment |
| --- | --- | --- |
| `staging` | Branch `main` | `staging` |
| `production` | Tags `v*.*.*` | `production` |

Protect `main` with required PRs and CI. Restrict release tag creation to
administrators and block updates and deletions. Keep deployment history for
rollback verification. Run `bash .github/scripts/test-deployment.sh` to
exercise the policy locally with simulated services.
