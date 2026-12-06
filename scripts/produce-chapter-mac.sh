#!/usr/bin/env sh
set -eu

if [ "$#" -lt 2 ]; then
  echo "Usage: ./scripts/produce-chapter-mac.sh <book> <chapter> [extra produce:chapter args...]" >&2
  echo "Example: ./scripts/produce-chapter-mac.sh hull-9e ch04" >&2
  exit 1
fi

BOOK="$1"
CHAPTER="$2"
shift 2

SCRIPT_DIR=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
REPO_ROOT=$(CDPATH= cd -- "$SCRIPT_DIR/.." && pwd)
cd "$REPO_ROOT"

if [ ! -f "$REPO_ROOT/package.json" ]; then
  echo "ERROR: package.json not found at $REPO_ROOT" >&2
  exit 1
fi

if ! command -v node >/dev/null 2>&1; then
  echo "ERROR: Node.js (>=22 <27) is required on PATH." >&2
  exit 1
fi

if [ ! -d "$REPO_ROOT/node_modules" ]; then
  echo "ERROR: Missing node_modules at $REPO_ROOT/node_modules." >&2
  echo "Offline fix: provision node_modules before running (run 'npm ci' during online setup)." >&2
  exit 1
fi

if [ ! -f "$REPO_ROOT/dist/src/cli/index.js" ]; then
  echo "Compiled CLI missing at dist/src/cli/index.js; running offline 'npm run build'..."
  npm run build
fi

exec npm run produce:chapter -- --book "$BOOK" --chapter "$CHAPTER" "$@"
