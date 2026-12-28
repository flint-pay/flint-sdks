# Release Node and PHP

A release pull request includes both packages, the version and changelog,
and `release.json` with the approved API dates, document hashes and build
commits. Keep the version identical in both SDKs. Use `10.0.0-beta.1` for
the first prerelease. Wait for any earlier release to finish.

Merging a change to `release.json` on `main` starts **Publish SDKs**. It
regenerates both clients and tests the npm archive and the Git archive of
the PHP package. Review the commit, hashes, npm label, API version and
changelog in the run summary before approving the `npm` deployment.

The job checks production, publishes `@flintpay/sdk`, and waits up to an
hour for npm to serve the approved bytes. It checks production again,
creates the version tag with the environment's deploy key, then waits up
to 20 minutes for Packagist to report that commit for `flintpay/flint`.
It creates the GitHub Release last. Betas use `latest` until a stable
version exists, then `next`.

## Recovery

If npm accepted the upload or its response was lost, wait until npm lists the
version before rerunning the failed job. Each rerun needs approval again.
If npm reports that the version already exists, the job compares the served
bytes with the approved archive and continues only if they match. Never
move a tag. If Packagist missed it, choose **Update** on the package page
before retrying.

A new deployment is fine once all ten health checks agree, the API document
hashes match and the raw errors include a valid outcome. If those checks fail
before publication, you can prepare another PR with the unused version. If
npm already published, retry the tag when the approved API documents and
error behavior are back, or deprecate the npm version and prepare a new one.

## JavaScript checkout library

Review the `js/` tree and its `sdk.lock.json` pin together. Check a proposed
tag locally in a clean checkout with
`node scripts/release-flint-js.mjs prepare js-vVERSION releases/js --require-main-source`.
Use the package version in place of `VERSION`.

Keep one JavaScript release in flight. Check that `npm stage list @flintpay/js`
is empty before pushing a `js-v*` tag. Confirm that the tagged commit is on
`main` before approving `npm-js`. The owner reviews and approves the staged
version separately on npm with two-factor authentication.
