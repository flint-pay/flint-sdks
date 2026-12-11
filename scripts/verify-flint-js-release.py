"""Verify a prepared checkout-library archive and check npm publication order."""

import argparse
import hashlib
import json
from pathlib import Path
import re
import subprocess
import tarfile
from urllib.request import Request, urlopen


ROOT = Path(__file__).resolve().parent.parent
PACKAGE = "@flintpay/js"
REGISTRY = "https://registry.npmjs.org/@flintpay%2fjs"
VERSION = re.compile(r"(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)(?:-([0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*))?")
SHA256 = re.compile(r"[a-f0-9]{64}")
COMMIT = re.compile(r"[a-f0-9]{40}")


def version_key(version):
    match = VERSION.fullmatch(version)
    if len(version) > 256 or not match:
        raise ValueError(f"Invalid canonical npm version: {version}")
    major, minor, patch, prerelease = match.groups()
    components = tuple(map(int, (major, minor, patch)))
    if max(components) > 2**53 - 1:
        raise ValueError(f"Invalid canonical npm version: {version}")
    identifiers = []
    for part in prerelease.split(".") if prerelease else []:
        if part.isdigit():
            number = int(part)
            if str(number) != part:
                raise ValueError(f"Invalid canonical npm version: {version}")
            identifiers.append((0, number))
        else:
            identifiers.append((1, part))
    return (*components, identifiers or [(2, "")])


def release_version(tag):
    if not tag.startswith("js-v"):
        raise ValueError("Expected a js-vVERSION tag")
    version = tag.removeprefix("js-v")
    key = version_key(version)
    return version, "next" if "-" in version else "latest", key


def verify(tag, directory, allow_candidate=False):
    version, dist_tag, _ = release_version(tag)
    lock = json.loads((ROOT / "sdk.lock.json").read_text())["js"]
    if not allow_candidate and lock["onMain"] is not True:
        raise ValueError("Re-vendor from merged Flint main before publishing")
    if not COMMIT.fullmatch(lock["revision"]) or not SHA256.fullmatch(lock["sha256"]):
        raise ValueError("Invalid Flint source pin")
    archive_name = f"flintpay-js-{version}.tgz"
    plan_name = "publication-plan.json"
    if {path.name for path in directory.iterdir()} != {archive_name, plan_name}:
        raise ValueError("Expected exactly the npm archive and publication plan")
    artifact = directory / archive_name
    plan = json.loads((directory / plan_name).read_text())
    commit = subprocess.check_output(["git", "rev-parse", "HEAD"], cwd=ROOT, text=True).strip()
    digest = hashlib.sha256(artifact.read_bytes()).hexdigest()
    if plan != {
        "package": PACKAGE,
        "version": version,
        "tag": tag,
        "npmTag": dist_tag,
        "commit": commit,
        "sourceRevision": lock["revision"],
        "sourceSha256": lock["sha256"],
        "archive": archive_name,
        "sha256": digest,
    }:
        raise ValueError("Publication plan, tagged checkout or archive digest differs")

    reviewed_manifest = (ROOT / "js/package.json").read_bytes()
    package = json.loads(reviewed_manifest)
    if package["name"] != PACKAGE or package["version"] != version:
        raise ValueError("Tag must match @flintpay/js version")
    with tarfile.open(artifact, "r:gz") as archive:
        manifests = [member for member in archive if member.name == "package/package.json"]
        if len(manifests) != 1 or not manifests[0].isfile():
            raise ValueError("Expected one regular package.json in the npm archive")
        with archive.extractfile(manifests[0]) as manifest:
            if manifest.read() != reviewed_manifest:
                raise ValueError("Packed package.json differs from the tagged checkout")
    print(f"Verified {archive_name} (SHA-256 {digest})")


def publication_dist_tag(tag, metadata):
    version, dist_tag, candidate = release_version(tag)
    if version in metadata["versions"]:
        raise ValueError(f"{PACKAGE}@{version} is already published")
    latest = metadata["dist-tags"].get("latest")
    if dist_tag == "latest" and latest and candidate <= version_key(latest):
        raise ValueError(f"{version} must be newer than npm latest ({latest})")
    return dist_tag


def check_registry(tag):
    release_version(tag)
    request = Request(REGISTRY, headers={
        "Accept": "application/vnd.npm.install-v1+json",
        "Cache-Control": "no-cache",
    })
    with urlopen(request, timeout=30) as response:
        if response.status != 200:
            raise ValueError(f"Unexpected npm registry status: {response.status}")
        metadata = json.load(response)
    if (
        not isinstance(metadata, dict) or metadata.get("name") != PACKAGE
        or not isinstance(metadata.get("versions"), dict) or not metadata["versions"]
        or not isinstance(metadata.get("dist-tags"), dict)
        or not all(isinstance(v, str) and v in metadata["versions"] for v in metadata["dist-tags"].values())
    ):
        raise ValueError("Incomplete npm registry metadata for the bootstrapped checkout library")
    print(publication_dist_tag(tag, metadata))


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    commands = parser.add_subparsers(dest="command", required=True)
    verify_command = commands.add_parser("verify")
    verify_command.add_argument("tag")
    verify_command.add_argument("directory", type=Path)
    verify_command.add_argument("--allow-candidate", action="store_true", help="Verify a dry run from a Flint PR")
    commands.add_parser("registry").add_argument("tag")
    args = parser.parse_args()
    try:
        if args.command == "verify":
            verify(args.tag, args.directory, args.allow_candidate)
        else:
            check_registry(args.tag)
    except (OSError, ValueError, KeyError, tarfile.TarError, subprocess.CalledProcessError) as error:
        parser.exit(1, f"{error}\n")
