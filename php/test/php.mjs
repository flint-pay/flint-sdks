import { spawn } from "node:child_process";
import { once } from "node:events";

export async function php(script, input, args = [], env = {}) {
  const child = spawn("php", [...args, `test/${script}.php`], { cwd: new URL("../", import.meta.url), timeout: 15_000, env: { ...process.env, ...env } });
  let output = "", errors = "";
  child.stdout.on("data", chunk => output += chunk);
  child.stderr.on("data", chunk => errors += chunk);
  child.stdin.end(JSON.stringify(input));
  const [code, signal] = await once(child, "close");
  if (code || signal || errors) throw new Error(`${script} (${signal ?? code}) ${errors} ${output.slice(0, 2000)}`);
  return JSON.parse(output);
}
