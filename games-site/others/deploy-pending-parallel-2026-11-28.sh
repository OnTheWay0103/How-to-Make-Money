#!/bin/zsh
# 一次性并行铺部署（2026-11-28，Vercel 已升级 Pro）
#
# 背景：logs/pending-deploys.md 里有 85 站页脚反馈邮箱改动。逐站 2 分钟 → 3 小时；
# Pro 支持并发构建，用 4 路并行约 40 分钟。成功站从清单移除，失败站留在清单并留下日志。
#
# 用法：zsh others/deploy-pending-parallel-2026-11-28.sh [并发数] [上限]
# 依赖：/tmp/vercel-dns-patch.cjs（把 api.vercel.com 指到可用 IP；见 memory vercel-cli-dns-preload）
set -uo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
PENDING="$ROOT/logs/pending-deploys.md"
CONC="${1:-4}"
LIMIT="${2:-100}"
WORK="/tmp/deploy-batch-2026-11-28"
LOG_DIR="$ROOT/logs/deploy-batch-2026-11-28"

mkdir -p "$WORK"
rm -f "$WORK/ok.txt" "$WORK/fail.txt"
[[ -f /tmp/vercel-dns-patch.cjs ]] || { echo "❌ 缺 /tmp/vercel-dns-patch.cjs"; exit 1; }

grep -E '^- [a-z0-9]+' "$PENDING" | sed 's/^- //' | head -n "$LIMIT" > "$WORK/sites.txt"
[[ -s "$WORK/sites.txt" ]] || { echo "✅ 清单为空"; exit 0; }

# xargs 的 -I 在 84 个站点时会拼出超长命令行（实测 "command line cannot be assembled"）。
# 改成：wrapper 只接收一个参数，xargs -n1 逐行追加，不拼模板。
cat > "$WORK/deploy-one.sh" <<EOF
#!/bin/sh
site="\$1"
export PATH="$HOME/.nvm/versions/node/v24.4.0/bin:\$PATH"
export NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs"
cd "$ROOT" || exit 1
if ./deploy-wiki-site.sh "\$site" > "$WORK/\$site.log" 2>&1; then
  echo "\$site" >> "$WORK/ok.txt"
else
  echo "\$site" >> "$WORK/fail.txt"
fi
EOF
chmod +x "$WORK/deploy-one.sh"

echo "📋 待部署 $(wc -l < "$WORK/sites.txt" | tr -d ' ') 站，并发 $CONC"
cd "$ROOT"
xargs -n1 -P "$CONC" "$WORK/deploy-one.sh" < "$WORK/sites.txt"

ok=(${(f)"$(cat "$WORK/ok.txt" 2>/dev/null)"})
fail=(${(f)"$(cat "$WORK/fail.txt" 2>/dev/null)"})

# 成功站从清单移除（整行精确匹配）
if [[ ${#ok[@]} -gt 0 ]]; then
  tmp=$(mktemp)
  cp "$PENDING" "$tmp"
  for s in "${ok[@]}"; do
    grep -vxF -- "- $s" "$tmp" > "$tmp.new" || true
    mv "$tmp.new" "$tmp"
  done
  mv "$tmp" "$PENDING"
fi

# 失败站日志留档
if [[ ${#fail[@]} -gt 0 ]]; then
  mkdir -p "$LOG_DIR"
  for s in "${fail[@]}"; do cp "$WORK/$s.log" "$LOG_DIR/$s.log" 2>/dev/null || true; done
fi

echo ""
echo "✅ 成功 ${#ok[@]} ｜ ❌ 失败 ${#fail[@]}"
[[ ${#fail[@]} -gt 0 ]] && echo "失败：${fail[*]}（日志 logs/deploy-batch-2026-11-28/）"
echo "清单剩余 $(grep -cE '^- [a-z0-9]+' "$PENDING" || echo 0) 站"
