# Contributing

Use Node 26, npm, PHP with cURL and OpenSSL, Composer, Git, tar and unzip.
Run these commands from the repository root in a clean checkout.

```sh
npm --prefix node ci --ignore-scripts
npm test
npm run build
node packaging/test.mjs --target node
node packaging/test.mjs --target php
```

The build compares regenerated code with both committed generated directories.
It packs the Node client and exports the PHP archive from the current Git commit.
Commit changes locally before checking the archives.

Edit the generator or the handwritten clients to change the SDKs. Regenerate
with `node generator/build.ts --source --out node/generated` and
`node generator/build.ts --php`. Include added generated files in the commit.

Keep checkout library changes separate. The JavaScript release verifies the
exact contents of `js/` against the pin in `sdk.lock.json`.
