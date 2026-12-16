# Releasing the Flint SDKs

This repository publishes `@flintpay/node` to npm and `flintpay/flint` to Packagist. Both use the version in `spec/profiles/full-common-sdk.json` and a shared `vVERSION` Git tag. PHP uses the root Composer manifest; no distribution mirror is required.

The JavaScript checkout library `@flintpay/js` follows its own version and `js-vVERSION` tags. See [Releasing the JavaScript checkout library](#releasing-the-javascript-checkout-library).

The package version is independent of the `Flint-Version` API date. Compatible SDK fixes or additions still need a new package version when published; they do not require changing the API date. Never replace the contents of a published version.

## Official references

Release setup was checked against these official guides on October 30, 2026:

- [npm trusted publishing](https://docs.npmjs.com/trusted-publishers/): OIDC, exact publisher fields, supported runners, and troubleshooting. [Managing dist-tags](https://docs.npmjs.com/trusted-publishers/#managing-dist-tags-with-trusted-publishing) requires npm 11.21.0+ on the 11.x line or 12.2.0+ on the 12.x line, plus separate publisher permission.
- [Packagist publishing and GitHub hooks](https://packagist.org/about): submitting the root Composer package, version tags, and automatic updates.
- [Composer versions](https://getcomposer.org/doc/articles/versions.md): version constraints and prereleases.

## One-time account setup

1. In the existing `@flintpay/node` npm package settings, configure a GitHub Actions trusted publisher: organization `flint-pay`, repository `flint-sdks`, workflow `release.yml`, environment `npm`. Allow direct `npm publish` and enable `Allow npm dist-tag` so stable releases can also move `next`. These permissions are independent; publishing permission alone does not allow dist-tag changes. The workflow uses a GitHub-hosted runner and OIDC (`id-token: write`); no npm token is stored in this repository.
2. Create the `npm` GitHub environment. Apply whatever release controls the maintainers require. Trusted publishing requires npm 11.5.1+ and Node 22.14.0+; the workflow uses Node 24, installs npm 11.21.0, and verifies the npm minimum. The npm organization scope is `flintpay`, while the GitHub organization is `flint-pay`.
3. Submit `https://github.com/flint-pay/flint-sdks` to Packagist for `flintpay/flint` after the root Composer manifest is on the default branch. Enable Packagist's GitHub integration/auto-update. Packagist reads the shared Git tags and derives the PHP version; leave the root manifest's `version` field absent.

The workflow file must be present on GitHub before publication. Publisher fields are case-sensitive: enter `release.yml`, not `.github/workflows/release.yml`. Saving the npm connection can require security-key authentication. The package's `repository.url` must identify `flint-pay/flint-sdks`, as the generated npm metadata does.

For Packagist, connect the publishing account to GitHub and ensure the integration can access `flint-pay`. After submitting the repository, check the package page for an auto-update warning; use the account's manual sync action if the hook was not installed. A manual package update is available if indexing is delayed.

Account setup and publication are separate from generation. Verify the npm connection and Packagist auto-update status in their account UIs before the first tag.

## Release policy

Stable releases pin the backend commit currently deployed to production, rather than the latest backend `main`. Prereleases pin Flint `origin/main` and publish to npm `next`; stable releases publish to `latest` and also move `next` to the stable version. Prepare at most one SDK major version per release round. Review breaking changes together in that major's migration notes before starting another major.

## Prepare a release PR

1. Update the package version in `spec/profiles/full-common-sdk.json`. Use a new version for every publication. For a documentation fix during the beta, increment the prerelease counter (for example, `8.0.0-beta.1` → `8.0.0-beta.2`). For stable compatible fixes, increment the patch version. Prereleases go to npm's `next` tag; stable versions go to `latest`. Keep the API date unchanged unless the API contract changes.
2. If needed, update the pinned API or generator revision as described in `spec/README.md`. Use a full Git history with release tags (`git fetch origin --tags`).
3. Run:

   ```sh
   npm run setup
   npm run diagnose
   npm run generate
   npm run validate
   npm test
   ```

4. Add the release entry at the top of [CHANGELOG.md](CHANGELOG.md), below its title, with a `## VERSION` heading (optionally bracketed and followed by a date). Include the package version, pinned API date, public changes, and migration guidance; retain older entries newest first. This entry becomes the GitHub Release notes. Review the generated source, public interface, root Composer metadata, examples and migration notes. Check both generated READMEs for language-specific installation commands and working developer-doc links. npm displays the published Node README. For this GitHub-hosted package, Packagist displays the root repository README through GitHub; keep that overview language-neutral and link to each generated package guide. Run the relevant transaction workflows against the Flint sandbox separately. Commit the configuration, pinned inputs, `node/`, `php/`, `composer.json`, `LICENSE`, and `sdk-files.json` together.
5. Merge the PR after the SDK checks pass.

Generation preserves its private record under `.generated/sdk/.sdk-generator.json`. On a clean checkout, the scripts reconstruct the previous reachable release tag with that tag's pinned generator and inputs before generating the new version. It adopts that tag as a released baseline through its original generator, so draft metadata cannot suppress the comparison. This preserves compatibility checks across CI runs without committing private generation records or relying on artifact retention. Fetch all release tags; missing history can hide the previous baseline. If reconstructing an existing local output, a private backup is retained under `.generated/`.

The generator's `semver` policy runs during release preparation. Its findings cannot establish business compatibility; review unresolved findings and migration changes even if the gate passes. Breaking changes before 1.0 need the appropriate minor bump; prereleases can evolve before stabilization.

## Publish the reviewed commit

First confirm the version is unused in both registries and the release commit has passed CI on `main`. Fetch the remote branch and tag that exact reviewed commit, rather than the current workspace branch. For example, when `origin/main` is the reviewed release commit:

```sh
git fetch origin main --tags
git log -1 --oneline origin/main
git tag -a v8.0.0-beta.1 origin/main -m 'Flint SDKs 8.0.0-beta.1'
git push origin v8.0.0-beta.1
```

The `Publish SDKs` workflow checks that the tag matches the configured version and belongs to `main`, regenerates and validates, installs both public archives in clean consumers, scans all release files and nested archives for credentials and private runtime artifacts, uploads release artifacts, publishes the exact checksummed npm tarball, and creates a GitHub Release with the matching CHANGELOG entry. Stable GitHub Releases are marked Latest; prereleases are marked pre-release and never Latest. Review customer data and fixtures before tagging as well. Packagist independently indexes the same tag through its GitHub integration. Tag only reviewed, tested commits: Packagist can observe a tag before npm publication finishes.

Users install the beta with:

```sh
npm install @flintpay/node@next
composer require flintpay/flint:8.0.0-beta.1
```

Check publication explicitly:

```sh
gh run list --workflow release.yml --limit 5
npm view @flintpay/node@8.0.0-beta.1 version dist.integrity
npm view @flintpay/node dist-tags --json
composer show --all flintpay/flint 8.0.0-beta.1
```

After publication:

1. Confirm the workflow succeeded and the GitHub Release contains the reviewed CHANGELOG entry, with the expected Latest or pre-release status.
2. Confirm npm's `next` points to the beta while `latest` retains the current stable version. For a stable release, both tags should point to the new version. The workflow attempts the stable `next` update using OIDC. If it warns that the update failed, enable `Allow npm dist-tag` on the configured trusted publisher for future runs, and use an authenticated maintainer session to finish this release manually:

   ```sh
   npm dist-tag add @flintpay/node@VERSION next
   npm view @flintpay/node dist-tags --json
   ```

   Dist-tag OIDC is supported by npm with the minimum versions above; the publisher must separately authorize it. Do not republish the package to repair a tag.
3. Confirm Packagist shows the expected version and source commit. Test installation from both registries in a fresh consumer. Prereleases must be requested explicitly by Composer consumers.
4. For stable releases, open the Flint docs refresh PR; skip this step for prereleases so the docs continue to match npm `latest`. From a fresh Flint checkout, run `node web/apps/developers/scripts/refresh-node-sdk-methods.mjs` (FLI-532), review the generated method catalogue, and submit it as a PR.

npm may report a successful publication while the package is still being processed. Registry lookups and installs can return `E404` or `ETARGET` for a few minutes. Wait for processing to finish and retry the lookup; do not republish or change the version solely because of this delay.

## Local preparation and manual npm publication

```sh
npm run release:prepare
# Inspect releases/8.0.0-beta.1/publication-plan.json and archives.
npm run release:publish -- releases/8.0.0-beta.1 --confirm-version 8.0.0-beta.1
```

The publish command needs an authenticated npm session or the configured GitHub OIDC environment. It uploads to npm. Preparation does not publish or create Git tags. You may prepare uncommitted changes for review, but publication requires a preparation from committed source.

`releases/VERSION/generator/` preserves the generator's archives, checksums, compatibility report, migration notes and documentation site. The top-level public npm archive adds this repository's npm metadata; the public PHP ZIP uses the root Composer layout. Public package READMEs pin beta installation commands to the exact release version, so Composer accepts the prerelease and npm does not select an older dist-tag. `publication-plan.json` checksums those two public archives. The scripts keep the original generator artifacts intact. The generated static site is an optional documentation artifact, not the Packagist distribution source; normal hosting deployment is still required to serve it.

Public archive installation tests verify npm imports, every outbound operation in both clients, numeric/model scenarios, and the root PHP autoloader. HTTP fixtures validate both generated clients, including alternate credentials, downloads, redirects and streaming scenarios. No live Flint requests are made by CI.

## Partial publication and retries

npm and Packagist do not publish atomically. If either fails, check its actual registry state before retrying. Never move a published tag or rebuild different contents under an existing version. Preserve the successful publication and retry only the failed destination. The workflow uploads reviewed artifacts before npm publication; download those artifacts for a manual retry if needed. `publication.json` records successful local npm publication. If npm succeeded and only GitHub Release creation failed, create that missing release from the reviewed CHANGELOG entry without rerunning npm publication.

Workflow artifacts expire according to the retention policy; the Git tag, source, and GitHub Release notes remain the durable release record. The GitHub Release does not attach package archives; attach the reviewed public archives if permanent downloads are desired. Private `.generated/`, `.tools/`, and `.context/` contents must never be uploaded.

If local preparation says `releases/VERSION` already exists, preserve it. Move an unpublished preparation to an ignored backup location before rebuilding from the final committed source. Do not publish an older preparation made before a generator update.

For an initial, unpublished release, an old local `.generated/sdk` record can also cause the SemVer gate to compare the release against an earlier draft with the same version. Keep that record for review and prepare from a fresh detached worktree, matching CI:

```sh
git worktree add --detach .context/release-check HEAD
npm run setup --prefix .context/release-check
npm run release:prepare --prefix .context/release-check
```

Use a new worktree path if that one already exists. This does not bypass published compatibility history: the scripts still reconstruct earlier release tags. For an already published version, bump the package version instead.

For npm authentication failures, check the exact repository/workflow/environment fields, `id-token: write`, the npm CLI minimum, and direct publishing permission. `npm whoami` does not test OIDC; authentication happens during publication. If Packagist is missing the tag, check its hook status and trigger a manual update before retrying anything on npm.

## Releasing the JavaScript checkout library

Prepare a release PR in this repository. In the Flint checkout, fetch `origin/main` and export the package from the reviewed Flint commit with Node 24 and npm. Pass the proposed tag to the vendoring command without creating it.

```sh
git fetch origin main
mise exec node@24 -- python3 scripts/vendor-flint-js.py \
  "$FLINT_SOURCE_SHA" "$FLINT_SDK_CHECKOUT" js-v0.1.0-beta.1
```

Vendoring requires a canonical npm version without build metadata and checks it against published versions. It sets the release metadata, updates the npm lockfile, and records the pinned Flint SHA and the complete `js/` tree hash in `sdk.lock.json`. Commit `js/` and the lock record together. Review the diff against the pinned source, including any new test fixtures, before pushing to this public repository.

To test source from an open Flint pull request, pass its full head SHA and `--source-pr NUMBER`. This records `js.onMain: false` for the candidate. Before merging the SDK release PR, fetch Flint `origin/main` and re-vendor from the merged commit without `--source-pr`. Publication requires `js.onMain: true`.

From the SDK checkout, run the same preparation used by the release workflow:

```sh
ARCHIVE_DIR="$(mktemp -d)"
node scripts/release-flint-js.mjs prepare js-v0.1.0-beta.1 "$ARCHIVE_DIR"
python3 scripts/verify-flint-js-release.py verify js-v0.1.0-beta.1 "$ARCHIVE_DIR" --allow-candidate
python3 scripts/scan-public-artifacts.py "$ARCHIVE_DIR"
```

Preparation checks the source hash and version, installs locked dependencies with lifecycle scripts disabled, builds and typechecks, and runs package tests on Node and workerd. It verifies all three imports in a clean consumer, checks that a browser build of `@flintpay/js/server` throws on import, and scans the source and tested tarball. The publication plan records the artifact digest and both source commits. In GitHub Actions, only the separate `npm-js` job can obtain an npm OIDC token. It verifies the downloaded plan, digest, and package manifest, then scans and publishes without executing the package.

The first real publication is `0.1.0-beta.1` under npm `next`. The stable `0.1.0` goes under `latest` after phase 1A acceptance and owner approval. After the one-time bootstrap publish, in npm's package settings enable **Require two-factor authentication and disallow tokens**, keep only the owner as a maintainer with write access, and reserve interactive 2FA for recovery. Confirm `npm-js` is configured for owner review of `js-v*` tags, then set the npm trusted publisher to `flint-pay`, `flint-sdks`, `release.yml`, environment `npm-js`, with **Allow npm publish** and **Allow npm dist-tag** both off. The workflow can then only stage a version (`npm stage publish`); it goes live after the owner approves it on npmjs.com with two-factor authentication. Agents act as the owner on GitHub, so this npm approval is the step they cannot take. npm requires the first OIDC publish within two days of creating that publisher.

After the release PR has merged and the owner has approved the version, tag the exact reviewed SDK commit on `main`. Set `SDK_RELEASE_SHA` to that commit.

```sh
git fetch origin main --tags
git merge-base --is-ancestor "$SDK_RELEASE_SHA" origin/main
git tag -a js-v0.1.0-beta.1 "$SDK_RELEASE_SHA" -m 'Flint JS 0.1.0-beta.1'
git push origin js-v0.1.0-beta.1
```

Before approving `npm-js` in **Actions → Publish SDKs → Review deployments**, the owner compares the commit SHA in the Actions summary with the tag's peeled commit and independently confirms it is on SDK `main` with the ancestry command above. The check in Actions runs the tagged commit's workflow, so the owner's verification is required.

After the run stages the version, the owner reviews it under the package's staged versions on npmjs.com (or `npm stage list @flintpay/js`) and approves it there or with `npm stage approve <stage-id>`. npm first runs an automated review of each staged version; approving before it finishes fails with `E409 ... automated review hasn't finished`, so retry a few minutes later (`npm stage view <stage-id>` shows the state). Until approval nothing is public, and the registry can take a few minutes to list the version afterward. Approval publishes it under the tag it was staged with (`next` for prereleases).

Push JS release tags one at a time, after the previous version is approved or rejected on npm, not just after its run finishes. `npm stage list @flintpay/js` must be empty before the next tag. Approval applies the staged tag without the workflow's version check, so approving an older stable version after a newer one would move `latest` backward. Preparation refuses to start while another JS release is queued or running. Staging rechecks npm immediately before it runs and stops if the registry lookup fails, including if the package has not been bootstrapped. Prereleases go to `next` and stable releases advance `latest`. Generated SDK releases continue to use `v*` tags and their own `npm` environment.

```sh
npm view @flintpay/js@next version dist.integrity
npm view @flintpay/js dist-tags --json
```
