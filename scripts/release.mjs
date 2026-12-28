import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { appendFileSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { candidate, digest, production, read } from "./contract.mjs";
import { inspect, npmStatus, phpStatus, waitFor } from "./registry.mjs";
import { releaseNotes } from "./release-notes.mjs";

const env = process.env;
const run = (cmd, ...args) => execFileSync(cmd, args, { encoding: "utf8" }).trim();
const npm = "./releases/sdk.tgz";
const php = "releases/flint.zip";
const repo = "flint-pay/flint-sdks";
const home = "https://github.com/" + repo;

export function verifyFiles(commit, npmHash, phpHash) {
  assert.equal(run("git", "rev-parse", "HEAD"), commit);
  assert.equal(digest(readFileSync(npm)), npmHash, "Node archive differs from the build");
  assert.equal(digest(readFileSync(php)), phpHash, "PHP archive differs from the build");
  assert.equal(run("unzip", "-z", php).split("\n").at(-1), commit, "Wrong archive commit");
}

function summary(plan, label, notes) {
  const { commit, version, productionCommit, apiVersion, npmHash, phpHash } = plan;
  const pull = run("gh", "api", "repos/" + repo + "/commits/" + commit + "/pulls", "--jq", ".[0].html_url // empty");
  const last = run("git", "describe", "--tags", "--match", "v[0-9]*", "--abbrev=0", commit + "^");
  const count = (cmd, ...args) => run(cmd, ...args).split("\n").filter(s => !s.endsWith("/")).length;
  const operations = Object.values(read("spec/openapi.json").paths)
    .flatMap(path => Object.values(path)).filter(operation => operation?.operationId).length;
  const lines = [
    "## Flint SDKs " + version, "",
    "- npm @flintpay/sdk (" + label + "), " + statSync(npm).size + " bytes, " + count("tar", "-tzf", npm) + " files",
    "- Packagist flintpay/flint, " + statSync(php).size + " bytes, " + count("unzip", "-Z1", php) + " files",
    "- PHP commit [" + commit + "](" + home + "/commit/" + commit + ")",
    "- API " + apiVersion + ", " + operations + " operations, build at preparation " + productionCommit,
    "- Passed Node 22, 24, 26, Bun, Workers, TypeScript 5.9 and latest, PHP 8.2 through 8.6",
    "- npm SHA-256 " + npmHash, "- PHP archive SHA-256 " + phpHash,
    "- [Changes since " + last + "](" + home + "/compare/" + last + "..." + commit + ")" +
      (pull ? " · [Release pull request](" + pull + ")" : ""),
    "", "### Changelog", "", notes,
  ];
  appendFileSync(env.GITHUB_STEP_SUMMARY, lines.join("\n"));
  appendFileSync(env.GITHUB_OUTPUT, "label=" + label + "\n");
}

async function githubRelease(tag, notes) {
  const title = "Flint SDKs " + tag.slice(1);
  const prerelease = tag.includes("-");
  const response = await fetch("https://api.github.com/repos/" + repo + "/releases/tags/" + tag, {
    headers: { Authorization: "Bearer " + env.GH_TOKEN }, redirect: "error", signal: AbortSignal.timeout(60000),
  });
  if (response.status === 200) {
    const existing = await response.json();
    assert.equal(existing.name, title);
    assert.equal(existing.prerelease, prerelease);
    assert.equal(existing.draft, false);
    assert.equal(existing.body.replaceAll("\r\n", "\n").trim(), notes.trim());
    console.log(existing.html_url);
    return;
  }
  assert.equal(response.status, 404);
  const file = join(env.RUNNER_TEMP, "notes.md");
  writeFileSync(file, notes);
  console.log(run("gh", "release", "create", tag, "--repo", repo, "--verify-tag", "--title", title,
    "--notes-file", file, ...(prerelease ? ["--prerelease", "--latest=false"] : ["--latest"])));
}

export function publishArgs(label) {
  return ["publish", npm, "--ignore-scripts", "--access", "public", "--tag", label,
    "--provenance", "--registry=https://registry.npmjs.org"];
}

export function publish(label, execute = execFileSync) {
  try {
    execute("npm", publishArgs(label), { stdio: ["ignore", "inherit", "pipe"] });
  } catch (error) {
    const message = error.stderr?.toString() ?? "";
    if (!/EPUBLISHCONFLICT|cannot publish over|previously published|version already exists/i.test(message)) {
      throw error;
    }
    console.log("npm reports an existing version. Checking the served archive.");
  }
}

export async function advance(step, plan, state, actions) {
  if (step === "npm") {
    if (!state.url) {
      await actions.production();
      await actions.publish();
    }
    await actions.waitNpm();
  } else if (step === "tag") {
    assert.ok(state.url, "npm has not served the approved archive");
    if (!state.tagged) {
      await actions.production();
      await actions.tag("v" + plan.version, plan.commit);
    }
  } else {
    assert.equal(step, "release");
    assert.ok(state.tagged && state.url);
    if (!state.php) await actions.waitPhp();
    await actions.release();
  }
}

async function main(step) {
  assert.equal(env.GITHUB_EVENT_NAME, "push");
  assert.equal(env.GITHUB_REF, "refs/heads/main");
  assert.equal(env.GITHUB_REPOSITORY, repo);
  const plan = { ...candidate(), commit: env.GITHUB_SHA, npmHash: env.NPM_SHA, phpHash: env.PHP_SHA };
  verifyFiles(plan.commit, plan.npmHash, plan.phpHash);
  const notes = releaseNotes(readFileSync("CHANGELOG.md", "utf8"), plan.version);
  const state = await inspect(plan);
  if (step === "summary") {
    await production(plan);
    return summary(plan, state.label, notes);
  }
  assert.equal(state.label, env.APPROVED_LABEL, "npm label changed after approval");
  await advance(step, plan, state, {
    production: () => production(plan),
    publish: () => publish(state.label),
    waitNpm: () => waitFor("npm", async () => (await npmStatus(plan)).url, 60),
    tag: (name, commit) => {
      assert.ok(env.GIT_SSH_COMMAND, "Missing release deploy key");
      execFileSync("git", ["push", "git@github.com:" + repo + ".git", commit + ":refs/tags/" + name], { stdio: "inherit" });
    },
    waitPhp: () => waitFor("Packagist", () => phpStatus(plan), 20),
    release: () => githubRelease("v" + plan.version, notes),
  });
}

if (import.meta.main) await main(process.argv[2]);
