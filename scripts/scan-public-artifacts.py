"""Scan every release file and nested archive without logging matched values."""

import argparse
import io
import hashlib
import json
from pathlib import Path, PurePosixPath
import re
import tarfile
import zipfile

PATTERNS = {
    "private key": rb"-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----",
    "GitHub token": rb"(?:gh[pousr]_[A-Za-z0-9]{32,}|github_pat_[A-Za-z0-9_]{60,})",
    "AWS key": rb"AKIA[A-Z0-9]{16}",
    "Stripe live key": rb"(?:sk|rk)_live_[A-Za-z0-9]{20,}",
    "JWT": rb"eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{25,}\.[A-Za-z0-9_-]{20,}",
    "credential URL": rb"https?://[^\s/<>]{1,80}:[^\s/<>]{6,80}@",
}
PRIVATE_PARTS = {
    ".git", ".env", ".tools", ".generated", ".context", ".sdk-generator.json",
    ".npmrc", "node_modules", "vendor", "playwright-report", "test-results",
}
PUBLIC_DOMAINS = {
    b"example.com", b"example.org", b"example.invalid", b"example.test",
    b"withflintpay.com", b"users.noreply.github.com", b"flintpay.com",
    b"npmjs.com", b"php.net", b"github.com", b"google.com",
}
findings = []
count = 0

# This unchanged public parser contains a PEM-header validation regex, not a key.
# Bind the exception to its complete reviewed bytes so any edit is scanned again.
REVIEWED_PEM_PARSER_SHA256 = "7e0e790c460bd71605e3275d191ffbc5830120e0a690e86af199e83a7fb9a299"
REVIEWED_PEM_PARSER_PATHS = {
    "php/custom/Partner/PrivateKeyJwt.php", "custom/Partner/PrivateKeyJwt.php",
}
# The vendored webhook vectors use a synthetic HMAC key and an isolated JWT test
# key and endpoint. Bind each exception to its file, reviewed bytes, and pattern.
REVIEWED_JS_FIXTURES = {
    f"{prefix}test/vectors/{name}_vectors.json": (kind, digest)
    for prefix in ("", "js/")
    for name, kind, digest in (
        ("jwt", "JWT", "6a08ff570359ea5f2e60765922eccfc637bc872168f856a70ce60cd32b20f270"),
        ("hmac", "Flint token", "49df99e8c3079558273ce0151543980382691bbdfb84172d8f59b92397124e9f"),
    )
}
# These exact public OpenAPI examples use repeated characters/bytes. Their
# generated copies appear across both SDKs and the generated documentation.
REVIEWED_FLINT_EXAMPLES = {
    "ebe78204e021639c601a86acaca043e51ca2da378cea98fb5f4aef93b15a60a1",  # ctx_
    "c6fa1d5850d33b2b5e3658b5735785fbd97f91483ef39ed9b1d594bd9d15cb27",  # session_
    "ab05ba80e53737ca35f50e5bbc2879365664c727aa83201d365acba921bdf7b8",  # flint_cref_
    "d36e3cc265b45f87d488b2c66965e7982d91108696a14e819e98af1532d7b79c",  # rbt_
}


def scan(name, data, depth=0, member_path=None):
    global count
    count += 1
    path = PurePosixPath((member_path if member_path is not None else name).replace("\\", "/"))
    if (path.is_absolute() or ".." in path.parts
            or any(p in PRIVATE_PARTS or p.startswith(".env.") for p in path.parts)
            or path.suffix in {".har", ".log", ".sqlite", ".db"}):
        findings.append((name, "private runtime path"))
    if depth > 5:
        findings.append((name, "archive nesting exceeds scan limit"))
        return
    if name.endswith(".zip") or zipfile.is_zipfile(io.BytesIO(data)):
        try:
            with zipfile.ZipFile(io.BytesIO(data)) as archive:
                for entry in archive.infolist():
                    if not entry.is_dir():
                        if (entry.external_attr >> 16) & 0o170000 == 0o120000:
                            findings.append((name + "!/" + entry.filename, "archive link or special file"))
                        scan(name + "!/" + entry.filename, archive.read(entry), depth + 1, entry.filename)
        except (zipfile.BadZipFile, RuntimeError, OSError):
            findings.append((name, "invalid archive"))
        return
    if name.endswith((".tgz", ".tar.gz", ".tar")):
        try:
            with tarfile.open(fileobj=io.BytesIO(data)) as archive:
                for entry in archive.getmembers():
                    if entry.isfile():
                        scan(name + "!/" + entry.name, archive.extractfile(entry).read(), depth + 1, entry.name)
                    elif not entry.isdir():
                        findings.append((name + "!/" + entry.name, "archive link or special file"))
        except (tarfile.TarError, OSError):
            findings.append((name, "invalid archive"))
        return
    reviewed_parser = (
        path.as_posix() in REVIEWED_PEM_PARSER_PATHS
        and hashlib.sha256(data).hexdigest() == REVIEWED_PEM_PARSER_SHA256
    )
    reviewed_fixture = REVIEWED_JS_FIXTURES.get(path.as_posix())
    for kind, pattern in PATTERNS.items():
        if kind == "private key" and reviewed_parser:
            continue
        if reviewed_fixture and reviewed_fixture == (kind, hashlib.sha256(data).hexdigest()):
            continue
        if any(kind != "Flint token" or hashlib.sha256(match.group()).hexdigest() not in REVIEWED_FLINT_EXAMPLES
               for match in re.finditer(pattern, data)):
            findings.append((name, kind))
    for email in re.findall(rb"(?i)[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}", data):
        domain = email.rsplit(b"@", 1)[1].lower()
        if domain not in PUBLIC_DOMAINS and not domain.endswith((b".invalid", b".example", b".test")):
            findings.append((name, "email requires public-data review"))


parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("directory", type=Path)
parser.add_argument("--credential-fixtures", type=Path, default=(
    Path(__file__).resolve().parent.parent / "js/test/vectors/issued_credentials.json"
))
args = parser.parse_args()
cases = json.loads(args.credential_fixtures.read_text())
if not cases:
    raise SystemExit("Flint credential fixtures are empty")
PATTERNS["Flint token"] = b"|".join(
    re.escape(case["prefix"].encode("ascii")) + case["pattern"].encode("ascii")
    for case in sorted(cases, key=lambda case: -len(case["prefix"]))
)
root = args.directory.resolve()
if not root.is_dir():
    raise SystemExit("Expected a release directory")
for path in sorted(root.rglob("*")):
    if path.is_symlink():
        findings.append((str(path.relative_to(root)), "runtime symlink"))
    elif path.is_file():
        scan(str(path.relative_to(root)), path.read_bytes())
if not count:
    raise SystemExit("Refusing an empty release directory")
print(json.dumps({"files_scanned": count, "findings": sorted(set(findings))}, indent=2))
raise SystemExit(bool(findings))
