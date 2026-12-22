#!/bin/sh
set -eu
cd "$(dirname "$0")/../.."
for test in tests/ui/*.cjs; do
  echo "$test"
  TZ=UTC node "$test"
done
