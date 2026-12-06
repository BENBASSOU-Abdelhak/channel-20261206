#!/usr/bin/env bash
# Recreate the whisperX Python 3.12 environment in .venv (CPU build).
set -euo pipefail
cd "$(dirname "$0")/.."
uv venv --python 3.12 .venv
uv pip install --python .venv/bin/python whisperx \
  --extra-index-url https://download.pytorch.org/whl/cpu --index-strategy unsafe-best-match
NLTK_ALLOW_PROXIED_URLOPEN=1 .venv/bin/python -c \
  "import nltk; nltk.download('punkt_tab', download_dir='.venv/nltk_data')"
