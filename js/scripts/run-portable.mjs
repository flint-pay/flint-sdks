// Runs the portable cases on Deno, Bun or workerd from one esbuild bundle.
// A missing runtime fails the run; it is never skipped.
//   node scripts/run-portable.mjs deno bun workerd
import { spawn, spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { createServer } from "node:net";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const runtimes = process.argv.slice(2);
if (runtimes.length === 0 || runtimes.some((name) => !["deno", "bun", "workerd"].includes(name))) {
  console.error("usage: node scripts/run-portable.mjs <deno|bun|workerd>...");
  process.exit(2);
}

// The package's bin is a Node shim around the binary; run the binary itself.
const workerdBin = await import("workerd").then(
  (module) => module.default?.default ?? module.default,
  () => "workerd-not-installed",
);
const commands = { deno: "deno", bun: "bun", workerd: workerdBin };
const install = {
  deno: "Install it with `mise install` in web/libs/flint-js, whose .mise.toml pins deno, then run this from that directory.",
  bun: "Install it with `mise install` in web/libs/flint-js, whose .mise.toml pins bun, then run this from that directory.",
  workerd: "Install the package's dev dependencies with `pnpm install`.",
};

const dir = mkdtempSync(join(tmpdir(), "flint-js-portable-"));
process.on("exit", () => rmSync(dir, { recursive: true, force: true }));

await build({
  absWorkingDir: root,
  entryPoints: ["test/portable/entry.ts"],
  outfile: join(dir, "suite.mjs"),
  bundle: true,
  format: "esm",
  platform: "neutral",
  target: "es2022",
  // The case files register themselves on import; "sideEffects": false would drop them.
  ignoreAnnotations: true,
  logLevel: "warning",
});

function report(runtime, result) {
  for (const failure of result.failures) console.error(`FAIL [${runtime}] ${failure.name}\n${failure.error}\n`);
  console.log(`${runtime}: ${result.passed} passed, ${result.failed} failed`);
  return result.failed === 0 && result.passed > 0;
}

function present(runtime) {
  const probe = spawnSync(commands[runtime], ["--version"], { cwd: root, encoding: "utf8" });
  if (probe.error || probe.status !== 0) {
    console.error(`${runtime} is not installed, so its tests cannot run. ${install[runtime]}`);
    return false;
  }
  return true;
}

async function runCli(runtime) {
  const main = join(dir, `main-${runtime}.mjs`);
  writeFileSync(
    main,
    `import { run } from "./suite.mjs";\nconst result = await run();\nconsole.log("__RESULT__" + JSON.stringify(result));\n`,
  );
  const args = runtime === "deno" ? ["run", "--quiet", "--no-prompt", main] : [main];
  // Start from the package so its .mise.toml selects the pinned runtime; the
  // suite's path is absolute.
  const child = spawnSync(commands[runtime], args, { cwd: root, encoding: "utf8", timeout: 300_000 });
  const line = (child.stdout ?? "").split("\n").find((text) => text.startsWith("__RESULT__"));
  if (!line) {
    console.error(`${runtime} produced no result (status ${child.status}).\n${child.stdout}\n${child.stderr}`);
    return false;
  }
  return report(runtime, JSON.parse(line.slice("__RESULT__".length)));
}

function freePort() {
  return new Promise((resolve, reject) => {
    const server = createServer();
    server.once("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const { port } = server.address();
      server.close(() => resolve(port));
    });
  });
}

async function runWorkerd() {
  const port = await freePort();
  writeFileSync(
    join(dir, "worker.mjs"),
    `import { run } from "./suite.mjs";\nexport default { async fetch() { return Response.json(await run()); } };\n`,
  );
  writeFileSync(
    join(dir, "config.capnp"),
    `using Workerd = import "/workerd/workerd.capnp";
const config :Workerd.Config = (
  services = [(name = "main", worker = .suite)],
  sockets = [(name = "http", address = "127.0.0.1:${port}", http = (), service = "main")],
);
const suite :Workerd.Worker = (
  modules = [
    (name = "worker.mjs", esModule = embed "worker.mjs"),
    (name = "suite.mjs", esModule = embed "suite.mjs"),
  ],
  compatibilityDate = "2026-11-01",
);
`,
  );
  const child = spawn(workerdBin, ["serve", "config.capnp"], { cwd: dir, stdio: ["ignore", "pipe", "pipe"] });
  let output = "";
  child.stdout.on("data", (chunk) => (output += chunk));
  child.stderr.on("data", (chunk) => (output += chunk));
  const exited = new Promise((resolve) => child.once("exit", resolve));
  try {
    const deadline = Date.now() + 30_000;
    for (;;) {
      try {
        const response = await fetch(`http://127.0.0.1:${port}/`);
        return report("workerd", await response.json());
      } catch (error) {
        if (child.exitCode !== null || Date.now() > deadline) {
          console.error(`workerd did not serve the suite: ${error}\n${output}`);
          return false;
        }
        await new Promise((resolve) => setTimeout(resolve, 200));
      }
    }
  } finally {
    child.kill("SIGTERM");
    await exited;
  }
}

let ok = true;
for (const runtime of runtimes) {
  if (!present(runtime)) {
    ok = false;
    continue;
  }
  ok = (runtime === "workerd" ? await runWorkerd() : await runCli(runtime)) && ok;
}
process.exitCode = ok ? 0 : 1;
