import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { copyFileSync, cpSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";

const sdk = resolve(import.meta.dirname, "..");
const run = (cwd, cmd, args) => execFileSync(cmd, args, { cwd, encoding: "utf8" }).trim();

// Packagist reads composer.json at the tag's root, with both PHP trees under php/.
export function prepareComposer(root) {
  const manifest = JSON.parse(readFileSync(join(root, "php/composer.json")));
  for (const [prefix, paths] of Object.entries(manifest.autoload["psr-4"])) {
    manifest.autoload["psr-4"][prefix] = paths.map(path => "php/" + path);
  }
  manifest.extra.phpstan.includes = manifest.extra.phpstan.includes.map(path => "php/" + path);
  writeFileSync(join(root, "composer.json"), JSON.stringify(manifest, null, 4) + "\n");
  copyFileSync(join(root, "node/LICENSE"), join(root, "LICENSE"));
  copyFileSync(join(root, "packaging/php.gitattributes"), join(root, ".gitattributes"));
}

export function packNode(dir) {
  const [info] = JSON.parse(run(join(sdk, "node"), "npm", ["pack", "--json", "--ignore-scripts", "--pack-destination", dir]));
  const expected = ["LICENSE", "README.md", "package.json"];
  for (const name of readdirSync(join(sdk, "node/src")).filter(name => name.endsWith(".ts"))
    .concat("index.ts", "generated.ts", "version.ts")) {
    const base = "dist/" + name.slice(0, -3);
    expected.push(base + ".js", base + ".d.ts");
  }
  assert.deepEqual(info.files.map(file => file.path).sort(), expected.sort());
  return join(dir, info.filename);
}

// Rehearse the public layout without tagging, committing, or changing the checkout.
export function packPhp(dir) {
  const root = join(dir, "repository");
  const files = run(sdk, "git", ["ls-files", "-z", "--", "."]).split("\0").filter(Boolean);
  for (const file of files) {
    mkdirSync(dirname(join(root, file)), { recursive: true });
    copyFileSync(join(sdk, file), join(root, file));
  }
  cpSync(join(sdk, "php/generated"), join(root, "php/generated"), { recursive: true });
  prepareComposer(root);
  const git = (...args) => run(root, "git", args);
  git("init", "-q");
  git("add", "-f", ".");
  const archive = join(dir, "flint.zip");
  git("archive", "--format=zip", "--prefix=flint/", "--output=" + archive, git("write-tree"));
  const expected = ["LICENSE", "composer.json", "php/README.md", "php/autoload.php", "php/phpstan.neon"];
  for (const folder of ["php/src", "php/generated"]) {
    for (const file of readdirSync(join(root, folder), { recursive: true })) {
      if (file.endsWith(".php")) expected.push(folder + "/" + file);
    }
  }
  const contents = run(dir, "unzip", ["-Z1", archive]).split("\n").filter(name => !name.endsWith("/"));
  assert.deepEqual(contents.sort(), expected.map(file => "flint/" + file).sort());
  return archive;
}
