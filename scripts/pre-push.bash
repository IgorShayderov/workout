#!/usr/bin/env bash
set -e

echo "Running pre-push hook"
./scripts/run-rspec.bash
./scripts/run-javascript-tests.bash
