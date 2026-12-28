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

Rerun the failed job. Matching registry contents and tags count as complete.
Stop on any mismatch. Never move a tag. If Packagist missed the tag, choose
**Update** on the package page before retrying.

If production changed before npm publication, prepare a fresh release PR.
An unused version can be prepared again. If npm already published, wait for
the approved API build to return before retrying the tag, or deprecate the
npm version and prepare a new version.

## JavaScript checkout library

Review the `js/` tree and its `sdk.lock.json` pin together. Check a proposed
tag locally in a clean checkout with
`node scripts/release-flint-js.mjs prepare js-vVERSION releases/js --require-main-source`.
Use the package version in place of `VERSION`.

Keep one JavaScript release in flight. Check that `npm stage list @flintpay/js`
is empty before pushing a `js-v*` tag. Confirm that the tagged commit is on
`main` before approving `npm-js`. The owner reviews and approves the staged
version separately on npm with two-factor authentication.
