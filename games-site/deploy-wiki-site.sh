#!/bin/zsh
# ============================================================
# deploy-wiki-site.sh — 单站部署（CLI 直传模式）
#
# 用法: ./deploy-wiki-site.sh <site-dir>   (如 themoundwiki)
#
# ⚠️ 重要：rootDirectory 必须保持为空（永久）
#    rootDirectory 仅用于 Git 集成部署（monorepo 场景）。
#    本项目未启用 Git 集成（需浏览器 OAuth），使用 CLI 直传。
#    若 rootDirectory 非空，CLI 会在站点目录内再次叠加路径导致
#    "path does not exist" 报错（曾反复出现）。
#    如未来启用 Git 集成，Vercel Dashboard 会自动配置 rootDirectory。
# ============================================================
set -euo pipefail

SITE_DIR="${1:?用法: ./deploy-wiki-site.sh <site-dir>}"
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
PROJECT_PATH="$SCRIPT_DIR/$SITE_DIR"

if [[ ! -d "$PROJECT_PATH" ]]; then
  echo "❌ 目录不存在: $PROJECT_PATH"
  exit 1
fi
if [[ ! -f "$PROJECT_PATH/.vercel/project.json" ]]; then
  echo "❌ 未关联 Vercel: $PROJECT_PATH/.vercel/project.json 缺失"
  exit 1
fi

# 认证策略：不显式传 --token。
# ⚠️ 规则闭环 2026-08-27: auth.json 里的 token 会过期（8/27 起 403），
# 而 vercel CLI 自身会话（whoami 正常）会自动 refresh。显式 --token 反而
# 用过期 token 覆盖了 CLI 的可用会话 → "Not authorized"。故 deploy/inspect
# 一律走 CLI 默认认证；auth.json 的 token 仅供 rootDirectory PATCH 防御性使用，
# 读不到或过期也不阻断（rootDirectory 本应已为空）。

AUTH_FILE="$HOME/Library/Application Support/com.vercel.cli/auth.json"
TOKEN=$(python3 -c "import json; print(json.load(open('$AUTH_FILE'))['token'])" 2>/dev/null) || {
  echo "  ⚠️ 无法读取 Vercel token（$AUTH_FILE）— 跳过 rootDirectory 防御性清理"
  TOKEN=""
}

PID=$(python3 -c "import json; print(json.load(open('$PROJECT_PATH/.vercel/project.json'))['projectId'])")
PROJECT_NAME=$(python3 -c "import json; print(json.load(open('$PROJECT_PATH/.vercel/project.json'))['projectName'])")

# 部署日志：成功后由 scripts/feishu-report.mjs --deploys 收口到飞书「部署队列」
# ⚠️ 参数不能叫 status：zsh 里 status 是只读变量（$? 的别名），赋值直接报错
log_deploy() {
  local deploy_status="$1"
  local commit
  commit=$(git -C "$SCRIPT_DIR" rev-parse --short HEAD 2>/dev/null || true)
  mkdir -p "$SCRIPT_DIR/logs"
  printf '{"ts":"%s","site":"%s","commit":"%s","status":"%s","url":"https://%s.vercel.app"}\n' \
    "$(date '+%Y-%m-%dT%H:%M:%S%z')" "$SITE_DIR" "$commit" "$deploy_status" "$PROJECT_NAME" \
    >> "$SCRIPT_DIR/logs/deploy-log.jsonl" || true
}

# 0. 部署前 lint（只查本次改动）：related 内联数组等静默失效问题在这里挡住
echo "  0) lint 本次改动..."
if ! node "$SCRIPT_DIR/scripts/lint-guides.mjs" "$SITE_DIR" --changed; then
  echo "❌ lint 未通过（ERROR），已中止部署。修复后重试。"
  exit 1
fi

# 0b. 模板残留门禁：{{PLACEHOLDER}} 与别的游戏的硬编码值（如模板自带的发行商）
#     2026-10-26 教训：new-site.mjs 只查 {{UPPER_SNAKE}}，查不到模板里写死的发行商，
#     导致两站带着别家发行商名上线，被 QA 抓出来。
echo "  0b) 模板残留检查..."
if ! node "$SCRIPT_DIR/scripts/check-site-residue.mjs" "$SITE_DIR"; then
  echo "❌ 有模板残留，已中止部署。按上面文件:行号改掉后重试。"
  exit 1
fi

# 0c. GSC 验证文件：public/google*.html 必须在，否则 GSC 只能走 DNS/TXT，vercel.app 子域做不了
#     2026-10-27 教训：rekawiki / gonefishingwiki 两站漏了这个文件（模板 public/ 里没有），
#     上线后无法「直接通过验证」，只能人工补。现在模板已内置，这里只防误删。
if ! ls "$SCRIPT_DIR/$SITE_DIR/public/"google*.html >/dev/null 2>&1; then
  echo "⚠️ $SITE_DIR/public/ 缺 GSC 验证文件 google*.html —— 从任一在运营站复制（全站同名 1 个文件）"
fi

# 0d. SEO 合规门禁（本地层，2026-10-29 起）：缺必需文件 / robots 挡站 / noindex /
#     渲染器产出 <h1> / sitemap 漏读 content / 缺或重复 title·description / 图片无 alt
#     在这里挡住。线上层（真实 404、线上 H1 数、sitemap 条数）部署后另跑 --live，
#     规则见 .claude/skills/seo-game-site.md；WARN 不阻断（canonical 与
#     title/description 长度两项 2026-10-29 决定暂不处理）。
echo "  0d) SEO 合规检查（本地）..."
if ! node "$SCRIPT_DIR/scripts/seo-check.mjs" --site "$SITE_DIR"; then
  echo "❌ SEO 合规检查未通过（ERROR），已中止部署。按上面代码修完重试。"
  exit 1
fi

echo "🚀 部署 $SITE_DIR (project=$PROJECT_NAME)"

# 1. 防御性清空 rootDirectory（应为空，若被意外设置则清除；token 过期则跳过）
echo "  1) 确保 rootDirectory 为空..."
if [[ -n "$TOKEN" ]]; then
  # 2026-11-28：api.vercel.com 在本机可能解析到死 IP，这个防御性 PATCH 没有超时会把每站部署
  # 拖长到 2 分钟以上（批量铺 85 站时尤其明显）。rootDirectory 本该为空，失败可忽略 → 加硬超时。
  curl -s --max-time 8 --connect-timeout 5 -X PATCH -H "Authorization: Bearer $TOKEN" \
    -H "Content-Type: application/json" \
    -d '{"rootDirectory":null}' \
    "https://api.vercel.com/v9/projects/$PID" > /dev/null || echo "  ⚠️ rootDirectory PATCH 失败（token 过期？）— 忽略，rootDirectory 本应已为空"
else
  echo "  ⚠️ 无 token，跳过 rootDirectory 清理"
fi

# 2. CLI 部署（用 CLI 默认认证，不传 --token；完整输出落盘，不吞错误）
echo "  2) vercel deploy --prod ..."
cd "$PROJECT_PATH"
DEPLOY_LOG=$(mktemp)
if vercel deploy --prod --yes > "$DEPLOY_LOG" 2>&1; then
  DEPLOY_EXIT=0
else
  DEPLOY_EXIT=$?
fi
# ⚠️ 2026-11-16 规则闭环：`vercel deploy` 会间歇性返回 `Not authorized`（CLI 会话 token
#   刷新的已知故障，`vercel whoami` 同期正常）。docs/agents/04 早就要求「自动重试 1 次」，
#   但脚本没实现，导致 2026-11-15 / 11-16 两轮都是子 Agent 手工改在站点目录重跑。
#   这里补上：仅当输出含 `Not authorized` 时先跑一次 `vercel whoami` 触发会话刷新再重试，
#   其它失败原因不重试（避免拿不到 auth 以外的错误反复消耗部署额度）。
if [ $DEPLOY_EXIT -ne 0 ] && grep -qi "not authorized" "$DEPLOY_LOG"; then
  echo "  ⚠️ 首次部署 Not authorized（CLI token 刷新间歇故障），whoami 刷新会话后重试一次..."
  vercel whoami > /dev/null 2>&1 || true
  sleep 3
  if vercel deploy --prod --yes > "$DEPLOY_LOG" 2>&1; then
    DEPLOY_EXIT=0
    echo "  ✅ 重试成功"
  else
    DEPLOY_EXIT=$?
  fi
fi
cd "$SCRIPT_DIR"

if [ $DEPLOY_EXIT -ne 0 ]; then
  echo "❌ 部署失败 (exit $DEPLOY_EXIT)，输出末尾："
  tail -20 "$DEPLOY_LOG"
  log_deploy fail
  rm -f "$DEPLOY_LOG"
  exit $DEPLOY_EXIT
fi

# 2b. 从输出捕获新部署 URL；拿不到就失败（不静默继续）
# ⚠️ 末尾 `|| true` 必需：set -euo pipefail 下 grep 无匹配（或 head 提前关闭管道
#    致 grep 收 SIGPIPE）都会让命令替换非零 → errexit 在错误处理之前静默退出。
#    2026-09-11 教训：alias 校验行的同一缺陷把 8 个实际成功的部署误报为 FAIL。
NEW_URL=$(grep -o 'https://[a-z0-9-]*\.vercel\.app' "$DEPLOY_LOG" | head -1 || true)
if [[ -z "$NEW_URL" ]]; then
  echo "❌ 部署输出中未找到新 deployment URL，输出末尾："
  tail -20 "$DEPLOY_LOG"
  log_deploy fail
  rm -f "$DEPLOY_LOG"
  exit 1
fi
echo "  新部署: $NEW_URL"

# 3. 验证生产 alias 已指向新部署（而非只查首页 200——旧部署同样返回 200）
sleep 5
# ⚠️ 2026-11-04：连发 11 站时 `vercel inspect` 偶尔取不到输出（返回空），原代码只把别名
#    打成「未知」然后跳过校验 —— 等于这次部署到底有没有生效完全没验证。现在重试 3 次，
#    仍然拿不到就显式告警，不静默通过。
ALIAS_URL=""
for attempt in 1 2 3; do
  ALIAS_URL=$(vercel inspect "$PROJECT_NAME.vercel.app" 2>/dev/null | grep -o 'https://[a-z0-9-]*\.vercel\.app' | head -1 || true)
  [[ -n "$ALIAS_URL" ]] && break
  [[ $attempt -lt 3 ]] && sleep 5
done
if [[ -z "$ALIAS_URL" ]]; then
  echo "  ⚠️ vercel inspect 3 次都取不到生产别名（$PROJECT_NAME.vercel.app）— 无法确认 alias 是否指向本次部署"
  echo "     部署本身成功与否请看上面的 HTTP 码与下线内容，别把「未知」当成「已验证」"
fi
# ⚠️ curl 必须兜底：set -e 下超时（exit 28）会直接中止脚本，部署其实已成功。
#    2026-10-24 教训：aincrad / ardentwilds 因 alias 传播期 15s 超时被误报 fail 且漏写日志。
# ⚠️ 2026-11-04：本机 DNS 把 *.vercel.app 污染到无关 IP，裸 curl 必然超时并打出
#    "HTTP 000000" 这种既像失败又没信息量的结果（witchspirewiki 实测）。先向 1.1.1.1
#    取真实 IP 再 --resolve，才能真的验到线上。
HOST="$PROJECT_NAME.vercel.app"
RESOLVE_IP=$(dig +short @1.1.1.1 "$HOST" 2>/dev/null | tail -1 || true)
if [[ -n "$RESOLVE_IP" ]]; then
  HTTP=$(curl -s -o /dev/null -w "%{http_code}" -m 30 --resolve "$HOST:443:$RESOLVE_IP" "https://$HOST/" || echo "000")
else
  HTTP=$(curl -s -o /dev/null -w "%{http_code}" -m 30 "https://$HOST/" || echo "000")
  echo "  ⚠️ 取不到 $HOST 的真实 IP（dig @1.1.1.1 失败），本次线上校验走裸 curl，结果可能为假 000"
fi
echo "✅ 部署完成: https://$HOST/ (HTTP $HTTP, alias → ${ALIAS_URL:-未知})"
if [[ -n "$ALIAS_URL" && "$ALIAS_URL" != "$NEW_URL" ]]; then
  echo "⚠️ 生产 alias 未指向本次新部署（新: $NEW_URL / alias: $ALIAS_URL）— 需人工确认"
  log_deploy fail
  rm -f "$DEPLOY_LOG"
  exit 1
fi
log_deploy ok

# 4. dashboard 注册检查（只告警，不影响部署结果）
#    没注册 = 看板看不到这个站的 PV（2026-10-26 加：新站漏挂 dashboard 的根因是这一步没人做）
if ! node "$SCRIPT_DIR/scripts/check-dashboard-registry.mjs" --site "$SITE_DIR"; then
  echo "⚠️ $SITE_DIR 未进 dashboard 统计：在飞书「站点台账(人工)」填 GA4-measurementID / GA4-propertyID 两列"
  echo "   （每天 20:00 的 sync-ledger-manual 会写入 lib/seo-config.ts + dashboard/lib/sites.ts 并自动部署），"
  echo "   或手工：node scripts/set-ga4-ids.mjs <json>"
fi
rm -f "$DEPLOY_LOG"
