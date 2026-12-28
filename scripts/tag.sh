#!/usr/bin/env bash
set -eu
: "${TAG_KEY:?Missing SDK_TAG_DEPLOY_KEY on the npm environment}"
umask 077
key="$RUNNER_TEMP/tag_key"
trap 'unlink "$key"' EXIT
printf '%s\n' "$TAG_KEY" > "$key"
unset TAG_KEY
echo 'github.com ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIOMqqnkVzrm0SdG6UOoqKLsabgH5C9okWi0dh2l9GKJl' > "$RUNNER_TEMP/known_hosts"
export GIT_SSH_COMMAND="ssh -i $key -o IdentitiesOnly=yes -o BatchMode=yes -o StrictHostKeyChecking=yes -o UserKnownHostsFile=$RUNNER_TEMP/known_hosts"
case "$1" in
  check) git ls-remote --exit-code git@github.com:flint-pay/flint-sdks.git refs/heads/main >/dev/null ;;
  tag) node scripts/release.mjs tag ;;
  *) exit 2 ;;
esac
