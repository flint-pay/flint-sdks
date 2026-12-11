import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync, writeFileSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { spawnSync } from "node:child_process";

const scanner = resolve(
  import.meta.dirname,
  "../scripts/scan-public-artifacts.py",
);

test("public artifact scanner allows only the exact reviewed PEM parser in nested archives", () => {
  const directory = mkdtempSync(join(tmpdir(), "flint-public-parser-scan-"));
  try {
    const parser = readFileSync(resolve(import.meta.dirname, "../php/custom/Partner/PrivateKeyJwt.php"), "utf8");
    const scan = (member, contents) => {
      const fixture = spawnSync("python3", ["-c", `
import sys,zipfile
with zipfile.ZipFile(sys.argv[1]+'/public.zip','w') as archive:
    archive.writestr(sys.argv[2],sys.argv[3])
`, directory, member, contents], { encoding: "utf8" });
      assert.equal(fixture.status, 0, fixture.stderr);
      return spawnSync("python3", [scanner, directory], { encoding: "utf8" });
    };
    const member = "php/custom/Partner/PrivateKeyJwt.php";
    assert.equal(scan(member, parser).status, 0);
    assert.equal(scan("other.php", parser).status, 1);
    // Even an unrelated edit invalidates the reviewed-byte exception.
    assert.equal(scan(member, parser + "\n").status, 1);
    const header = "-----BEGIN " + "PRIVATE KEY-----";
    const footer = "-----END " + "PRIVATE KEY-----";
    const secret = header + "\n" + "A".repeat(64) + "\n" + footer;
    const result = scan(member, parser + "\n" + secret);
    assert.equal(result.status, 1);
    assert.ok(JSON.parse(result.stdout).findings.some(([, kind]) => kind === "private key"));
    assert.ok(!result.stdout.includes(secret));
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});

test("public artifact scanner scans nested archives and redacts findings", () => {
  const directory = mkdtempSync(join(tmpdir(), "flint-public-scan-"));
  try {
    writeFileSync(join(directory, "README.md"), "Public SDK documentation.\n");
    const scan = () =>
      spawnSync("python3", [scanner, directory], { encoding: "utf8" });
    assert.equal(scan().status, 0);
    const secret = "ghp_" + "x".repeat(40);
    const fixture = spawnSync(
      "python3",
      [
        "-c",
        `
import io,sys,tarfile,zipfile
data=sys.argv[2].encode()
inner=io.BytesIO()
with tarfile.open(fileobj=inner,mode='w:gz') as archive:
    member=tarfile.TarInfo('package/.env.local')
    member.size=len(data)
    archive.addfile(member,io.BytesIO(data))
with zipfile.ZipFile(sys.argv[1]+'/public.zip','w') as archive:
    archive.writestr('nested.tgz',inner.getvalue())
`,
        directory,
        secret,
      ],
      { encoding: "utf8" },
    );
    assert.equal(fixture.status, 0, fixture.stderr);
    const result = scan();
    assert.equal(result.status, 1, result.stderr);
    const report = JSON.parse(result.stdout);
    assert.ok(
      report.findings.some(
        ([name, kind]) =>
          name.endsWith("package/.env.local") &&
          kind === "private runtime path",
      ),
    );
    assert.ok(report.findings.some(([, kind]) => kind === "GitHub token"));
    assert.ok(!result.stdout.includes(secret));
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});

test("public artifact scanner refuses empty releases", () => {
  const directory = mkdtempSync(join(tmpdir(), "flint-public-scan-"));
  try {
    const result = spawnSync("python3", [scanner, directory], {
      encoding: "utf8",
    });
    assert.equal(result.status, 1);
    assert.match(result.stderr, /empty release directory/);
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});

test("public artifact scanner detects Flint API and OAuth credentials without logging values", () => {
  const directory = mkdtempSync(join(tmpdir(), "flint-public-scan-"));
  try {
    const tokens = Object.fromEntries([
      "flint_test_", "flint_live_", "flint_sk_", "flint_pk_", "flint_cses_", "flint_cref_", "flint_bag_", "flint_bsn_",
      "fwat_", "fcat_", "fcrt_", "fcdc_", "fpat_", "fmat_", "fmrt_", "fmac_",
      "fps_", "fpac_", "fprt_", "ivt_", "plink_", "ptok_", "psec_",
      "fpat_v1.", "devsess_v1.", "devver_v1.", "aslaunch_v1.", "shrc_v1.", "ivacc_v1.",
      "oal_v1.", "oas_v1.", "paemail_v1.", "parelay_v1.",
      "ckat_v1.", "cklt_v1.", "ckse_v1.", "ckms_v1.", "ckmt_v1.", "ckmp_v1.", "ckft_v1.",
    ].map((prefix) => [prefix, prefix + "abc_def-".repeat(6)]));
    tokens["plrc_v1."] = "plrc_v1." + "abc_".repeat(8) + "." + "def-".repeat(11);
    tokens.whsec_ = "whsec_" + "+/AB".repeat(10) + "A=";
    tokens.ctx_ = "ctx_" + "a1".repeat(32);
    tokens.session_ = "session_" + "a1".repeat(32);
    const fixture = spawnSync("python3", ["-c", `
import io, json, sys, tarfile
with tarfile.open(sys.argv[1], "w:gz") as tar:
    for prefix, token in json.load(sys.stdin).items():
        data = json.dumps({"token": token}).encode()
        member = tarfile.TarInfo("package/" + prefix + ".json")
        member.size = len(data)
        tar.addfile(member, io.BytesIO(data))
`, join(directory, "fixture.tgz")], {
      input: JSON.stringify(tokens),
      encoding: "utf8",
    });
    assert.equal(fixture.status, 0, fixture.stderr);
    const result = spawnSync("python3", [scanner, directory], {
        encoding: "utf8",
    });
    assert.equal(result.status, 1, result.stderr);
    const findings = new Map(JSON.parse(result.stdout).findings);
    for (const [prefix, token] of Object.entries(tokens)) {
      assert.equal(findings.get(`fixture.tgz!/package/${prefix}.json`), "Flint token", prefix);
      assert.ok(!result.stdout.includes(token));
    }
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});

test("public artifact scanner rejects malformed archives and absolute archive member paths", () => {
  const directory = mkdtempSync(join(tmpdir(), "flint-public-scan-"));
  try {
    for (const extension of ["zip", "tgz", "tar"]) {
      const path = join(directory, `public.${extension}`);
      writeFileSync(path, "malformed archive");
      const result = spawnSync("python3", [scanner, directory], {
        encoding: "utf8",
      });
      assert.equal(result.status, 1);
      assert.ok(
        JSON.parse(result.stdout).findings.some(
          ([, kind]) => kind === "invalid archive",
        ),
      );
      rmSync(path);
    }
    const fixture = spawnSync(
      "python3",
      [
        "-c",
        `
import io,sys,tarfile,zipfile
with zipfile.ZipFile(sys.argv[1]+'/public.zip','w') as archive:
    archive.writestr('/unsafe-zip.txt','public')
with tarfile.open(sys.argv[1]+'/public.tgz',mode='w:gz') as archive:
    member=tarfile.TarInfo('/unsafe-tar.txt')
    member.size=6
    archive.addfile(member,io.BytesIO(b'public'))
`,
        directory,
      ],
      { encoding: "utf8" },
    );
    assert.equal(fixture.status, 0, fixture.stderr);
    const result = spawnSync("python3", [scanner, directory], {
      encoding: "utf8",
    });
    assert.equal(result.status, 1, result.stderr);
    const findings = JSON.parse(result.stdout).findings;
    for (const member of ["/unsafe-zip.txt", "/unsafe-tar.txt"]) {
      assert.ok(
        findings.some(
          ([name, kind]) =>
            name.endsWith(member) && kind === "private runtime path",
        ),
      );
    }
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});
