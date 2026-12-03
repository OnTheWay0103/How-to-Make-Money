#!/bin/zsh
# 同步 money-keywords skill：源目录 → monorepo 快照
# 源目录默认 ~/.agents/skills/money-keywords（~/.claude/skills/money-keywords 是它的软链）
set -euo pipefail

SRC="${MONEY_KEYWORDS_SKILL:-$HOME/.agents/skills/money-keywords}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
DST="$ROOT/skills/money-keywords"

if [[ ! -d "$SRC" ]]; then
  echo "❌ 源目录不存在：$SRC" >&2
  exit 1
fi

mkdir -p "$DST"
rsync -a --delete \
  --exclude '.DS_Store' \
  --exclude '__pycache__' \
  --exclude '*.pyc' \
  "$SRC/" "$DST/"

echo "✅ 已同步：$SRC → $DST"
echo "下一步：cd $ROOT && git status --short skills/money-keywords"
