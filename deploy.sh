#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REMOTE_USER="${CFS_REMOTE_USER:-bitnami}"
REMOTE_HOST="${CFS_REMOTE_HOST:-34.229.246.84}"
REMOTE_DIR="${CFS_REMOTE_DIR:-/home/bitnami/cfsChat/dist}"
SSH_KEY="${CFS_SSH_KEY:-/Users/aaronkliu/Documents/aws/aws/aaron.pem}"

DRY_RUN=0
ALLOW_DIRTY=0

for arg in "$@"; do
  case "$arg" in
    --dry-run|-n) DRY_RUN=1 ;;
    --allow-dirty) ALLOW_DIRTY=1 ;;
    --help|-h)
      cat <<'EOF'
Usage: ./deploy.sh [options]

Sync standalone learning & utility miniapps to AWS Bitnami (/home/bitnami/cfsChat/dist/).
Only updates the 10 miniapp directories; preserves Super App shell files (index.html, assets/, downloads/).

Options:
  -n, --dry-run      Preview changes without modifying server
      --allow-dirty  Allow deploying with uncommitted local git changes
  -h, --help         Show help
EOF
      exit 0
      ;;
    *) echo "Unknown option: $arg" >&2; exit 1 ;;
  esac
done

if [[ ! -f "$SSH_KEY" ]]; then
  echo "Error: SSH key not found at $SSH_KEY" >&2
  exit 1
fi

if [[ "$ALLOW_DIRTY" -eq 0 && "$DRY_RUN" -eq 0 ]] && git -C "$SCRIPT_DIR" rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  if [[ -n "$(git -C "$SCRIPT_DIR" status --porcelain)" ]]; then
    echo "Warning: Uncommitted local changes detected. Commit first or pass --allow-dirty / --dry-run." >&2
    exit 1
  fi
fi

RSYNC_OPTS=(
  -avz
  --no-owner
  --no-group
  --omit-dir-times
  --itemize-changes
  -e "ssh -i $SSH_KEY"
  --exclude="*.bak"
  --exclude="*.bak*"
  --exclude="bak_*"
  --exclude="*.pre-*"
  --exclude=".DS_Store"
  --include="/duoenglish/***"
  --include="/english-v2/***"
  --include="/chinese-101/***"
  --include="/business-english/***"
  --include="/conversation-english/***"
  --include="/english/***"
  --include="/stocks/***"
  --include="/medical-information/***"
  --include="/kidacademy/***"
  --include="/services/***"
  --exclude="*"
)

if [[ "$DRY_RUN" -eq 1 ]]; then
  RSYNC_OPTS+=(--dry-run)
  echo "[DRY RUN] Previewing miniapps sync to ${REMOTE_USER}@${REMOTE_HOST}:${REMOTE_DIR}/"
else
  echo "Deploying miniapps to ${REMOTE_USER}@${REMOTE_HOST}:${REMOTE_DIR}/"
fi

rsync "${RSYNC_OPTS[@]}" "${SCRIPT_DIR}/" "${REMOTE_USER}@${REMOTE_HOST}:${REMOTE_DIR}/"

echo "Done."
