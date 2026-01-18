#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
MANIM_DIR="${ROOT_DIR}/manim"
MEDIA_DIR="${MANIM_DIR}/media"
OUT_DIR="${ROOT_DIR}/src/assets/animations"
MANIM_CMD="${MANIM_CMD:-manim}"

if ! command -v "$MANIM_CMD" >/dev/null 2>&1; then
  echo "Error: manim command not found. Install manim first." >&2
  exit 1
fi

if [[ ! -d "$MANIM_DIR" ]]; then
  echo "Error: manim directory not found at ${MANIM_DIR}" >&2
  exit 1
fi

mkdir -p "$OUT_DIR"

shopt -s nullglob
PY_FILES=("${MANIM_DIR}"/*.py)
if [[ ${#PY_FILES[@]} -eq 0 ]]; then
  echo "No .py files found in ${MANIM_DIR}." >&2
  exit 1
fi

for file in "${PY_FILES[@]}"; do
  "$MANIM_CMD" -a -qh --format=webm --media_dir "$MEDIA_DIR" "$file"
done

if [[ ! -d "${MEDIA_DIR}/videos" ]]; then
  echo "No videos generated in ${MEDIA_DIR}/videos." >&2
  exit 1
fi

while IFS= read -r -d '' file; do
  rel="${file#${MEDIA_DIR}/videos/}"
  safe_name="${rel//\//__}"
  cp -f "$file" "${OUT_DIR}/${safe_name}"
done < <(find "${MEDIA_DIR}/videos" -type f -name "*.webm" -print0)

echo "Done. WebM assets copied to ${OUT_DIR}"
