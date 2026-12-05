#!/bin/zsh
# google_serp.sh — 用 ego-browser 跑真实谷歌前 20，保存 JSON。
#
# 用法:
#   ./google_serp.sh <queries.txt> <out.json>
#
# queries.txt: 一行一个查询词，# 开头忽略，空行忽略。
# out.json:    结果文件（JSON，按查询词分组）。
#
# 说明:
#   ego-browser nodejs 直接跑 .mjs 文件会报 regex flags 错误；这里把模板通过 stdin 注入。
#   模板依赖 CONFIG_PATH 变量；配置用临时 JSON 传递（ego-browser 不透传 env/argv）。
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
TEMPLATE="$SCRIPT_DIR/google_serp.mjs"

if [[ $# -lt 2 ]]; then
  echo "用法: $0 <queries.txt> <out.json>" >&2
  echo "  queries.txt 一行一个查询词；# 开头忽略" >&2
  exit 2
fi

QFILE="$1"
OUT="$2"

if [[ ! -f "$QFILE" ]]; then
  echo "❌ 查询词文件不存在：$QFILE" >&2
  exit 2
fi
if [[ ! -f "$TEMPLATE" ]]; then
  echo "❌ 模板不存在：$TEMPLATE" >&2
  exit 2
fi
if ! command -v ego-browser >/dev/null 2>&1; then
  echo "❌ ego-browser 不在 PATH" >&2
  exit 2
fi

TMP="$(mktemp /tmp/google_serp_config.XXXXXX.json)"
cleanup() { rm -f "$TMP"; }
trap cleanup EXIT

python3 - "$QFILE" "$OUT" "$TMP" <<'PY'
import json, sys
qfile, out, tmp = sys.argv[1:4]
queries = [
    line.strip()
    for line in open(qfile, encoding='utf-8')
    if line.strip() and not line.lstrip().startswith('#')
]
if not queries:
    print('❌ 查询词文件里没有有效词', file=sys.stderr)
    sys.exit(2)
json.dump(
    {"queries": queries, "out": out, "waitMs": 3200, "pauseMs": 2200, "limit": 20},
    open(tmp, 'w', encoding='utf-8'),
    ensure_ascii=False,
)
print(f'queries={len(queries)} out={out}', file=sys.stderr)
PY

{
  echo "const CONFIG_PATH = \"$TMP\";"
  cat "$TEMPLATE"
} | ego-browser nodejs
