#!/bin/zsh
# ============================================================
# auto-build-site.sh — 自动建站 Agent 调度脚本
#
# 用法:
#   ./auto-build-site.sh          运行一次 Agent（搜索+评估+建站）
#   ./auto-build-site.sh --dry-run 仅搜索游戏，不建站
#
# 部署: 配合 macOS launchd 定时执行（见 auto-build-site.plist）
#
# 日志: ~/Library/Logs/auto-build-site/
# ============================================================

set -euo pipefail

# --- 配置 ---
# 脚本位于 games-site/ 目录下
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
PROJECT_DIR="$SCRIPT_DIR"
MONOREPO_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
LOG_DIR="$HOME/Library/Logs/auto-build-site"
LOG_FILE="$LOG_DIR/$(date +%Y-%m-%d_%H%M%S).log"
DRY_RUN=false

# --- 参数解析 ---
for arg in "$@"; do
    case "$arg" in
        --dry-run) DRY_RUN=true ;;
        -h|--help)
            echo "用法: $0 [--dry-run]"
            echo ""
            echo "自动建站 Agent 调度脚本。"
            echo "  无参数      完整运行：搜索热门游戏 → 评估 → 建站 → 部署"
            echo "  --dry-run   仅搜索和评估，不实际建站（/discover-games）"
            exit 0
            ;;
    esac
done

# --- 初始化 ---
mkdir -p "$LOG_DIR"

# 保留最近 30 天的日志
find "$LOG_DIR" -name "*.log" -mtime +30 -delete 2>/dev/null || true

# --- 日志函数 ---
log() {
    local msg="[$(date '+%Y-%m-%d %H:%M:%S')] $1"
    echo "$msg" | tee -a "$LOG_FILE"
}

# --- 单实例锁（2026-11-06 加）---
# 事故：2026-11-06 04:00，launchd 定时轮（auto-build-site.sh PID 56416 → claude PID 56580）
# 与另一个交互式会话里排队的同一段 coordinator prompt 同时起跑（两者相差 7 秒）。
# 交互式那个判断「两轮重复、会撞池子和 QA 日志」，于是 kill -TERM 掉了定时轮的两个进程，
# 随后自己也停在同一秒 —— 两轮全归零，当天 04:00 轮零产出（exit 143，2 分 58 秒）。
# 教训：「终止重复轮次」这个判断看着合理，手上却没有赢家。根治办法是让第二个实例根本
# 起不来，而不是让它去杀第一个。所以锁加在脚本里，MUST NOT 依赖 Agent 自觉。
# 锁用 mkdir（POSIX 原子操作）；写 PID 与起始时间；PID 已死判为僵尸锁并接管。
LOCK_DIR="$LOG_DIR/.auto-build-site.lock"
LOCK_LOG="$LOG_DIR/lock.log"

cleanup_lock() { rm -rf "$LOCK_DIR"; }

acquire_lock() {
    if mkdir "$LOCK_DIR" 2>/dev/null; then
        echo "$$" > "$LOCK_DIR/pid"
        date +%Y-%m-%d_%H:%M:%S > "$LOCK_DIR/started"
        return 0
    fi

    # 锁已存在：先看持有者还活着没
    local holder holder_started
    holder="$(cat "$LOCK_DIR/pid" 2>/dev/null || echo '')"
    holder_started="$(cat "$LOCK_DIR/started" 2>/dev/null || echo '未知')"

    if [[ -n "$holder" ]] && ps -p "$holder" >/dev/null 2>&1; then
        echo "[$(date '+%Y-%m-%d %H:%M:%S')] SKIP 已有轮次在跑：PID $holder，起始 $holder_started。本实例退出，MUST NOT 杀另一轮。" >> "$LOCK_LOG"
        return 1
    fi

    # 僵尸锁：持有者已不在，接管
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] 接管僵尸锁（原 PID ${holder:-空}，起始 ${holder_started}）" >> "$LOCK_LOG"
    rm -rf "$LOCK_DIR"
    if mkdir "$LOCK_DIR" 2>/dev/null; then
        echo "$$" > "$LOCK_DIR/pid"
        date +%Y-%m-%d_%H:%M:%S > "$LOCK_DIR/started"
        return 0
    fi
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] SKIP 抢锁失败（并发接管），本实例退出。" >> "$LOCK_LOG"
    return 1
}

# 开跑前先探一次 Claude API（2026-11-23 加）。
# 事故：2026-11-22 04:00 那轮 DNS 挂了（claude 报 ENOTFOUND），CLI 一直重试到
# 2026-11-23 08:41 才退出 —— 锁被占 28 小时，11-22 21:00 与 11-23 04:00 两轮全被判「已有轮次在跑」跳过，
# 两天的扫描等于没跑。连不上就不要启动 Agent：记一条明确原因，本轮退出码 0，不占锁。
API_BASE="${ANTHROPIC_BASE_URL:-}"
if [ -z "$API_BASE" ] && [ -f "$HOME/.claude/settings.json" ]; then
    API_BASE=$(python3 -c "import json;print(json.load(open('$HOME/.claude/settings.json')).get('env',{}).get('ANTHROPIC_BASE_URL',''))" 2>/dev/null || true)
fi
API_BASE="${API_BASE:-https://api.anthropic.com}"
if ! curl -sS -o /dev/null --connect-timeout 8 --max-time 20 "$API_BASE" 2>/dev/null; then
    log "❌ Claude API 不可达（$API_BASE）—— 本轮不启动 Agent，避免锁被长时间占住（2026-11-22 事故）"
    exit 0
fi
log "✅ Claude API 可达（$API_BASE）"

if ! acquire_lock; then
    log "⏭️  已有轮次在跑（PID $(cat "$LOCK_DIR/pid" 2>/dev/null || echo '?')，起始 $(cat "$LOCK_DIR/started" 2>/dev/null || echo '?')）—— 本轮跳过，退出码 0"
    log "   详见 $LOCK_LOG"
    exit 0
fi
trap cleanup_lock EXIT
trap 'cleanup_lock; exit 143' TERM
trap 'cleanup_lock; exit 130' INT

# --- 预检 ---
log "========== Auto Build Site Agent =========="
log "Monorepo: $MONOREPO_ROOT"
log "Project:  $PROJECT_DIR"
log "Mode:     $([ "$DRY_RUN" = true ] && echo 'DRY RUN (discover only)' || echo 'FULL (discover + build + deploy)')"
log ""

# 检查项目目录
if [[ ! -d "$PROJECT_DIR" ]]; then
    log "❌ 项目目录不存在: $PROJECT_DIR"
    exit 1
fi

# 检查 claude 命令
if ! command -v claude &>/dev/null; then
    log "❌ claude 命令不可用"
    exit 1
fi

# 检查网络（Google Suggest API 需要）
if ! curl -s --connect-timeout 5 https://suggestqueries.google.com >/dev/null 2>&1; then
    log "⚠️  Google Suggest API 不通（可能需要代理）"
fi

# --- 先同步代码 ---
# 2026-11-24 修：git pull 无超时会挂死。11-23 21:00 那轮因 GitHub 不可达，git pull 阻塞约 20 小时、
# 一直占着单实例锁，把 11-24 04:00 轮次整个拖掉（4h 硬上限只包住后面的 claude，覆盖不到这一步）。
# 改为：低速中断 + 90s 硬超时，失败则继续用本地代码，绝不阻塞后续预检与 Agent。
log "📥 同步最新代码..."
cd "$PROJECT_DIR"
PULL_OUT=$(mktemp)
PULL_RC=0
GIT_HTTP_LOW_SPEED_LIMIT=1000 GIT_HTTP_LOW_SPEED_TIME=30 GIT_TERMINAL_PROMPT=0 \
    git pull > "$PULL_OUT" 2>&1 &
PULL_PID=$!
(
    sleep 90
    if kill -0 "$PULL_PID" 2>/dev/null; then
        kill -TERM "$PULL_PID" 2>/dev/null
        sleep 5
        kill -KILL "$PULL_PID" 2>/dev/null
    fi
) &
PULL_WD=$!
wait "$PULL_PID" 2>/dev/null || PULL_RC=$?
kill "$PULL_WD" 2>/dev/null || true
cat "$PULL_OUT" | tee -a "$LOG_FILE" || true
rm -f "$PULL_OUT"
if [ "$PULL_RC" -eq 0 ]; then
    log "✅ git pull 成功"
else
    log "⚠️  git pull 失败或超时（rc=$PULL_RC），继续使用本地代码"
fi
log ""

# --- 运行 Agent ---
if [ "$DRY_RUN" = true ]; then
    log "🔍 运行游戏发现（仅搜索评估）..."
    CLAUDE_PROMPT=$(cat <<'PROMPT_EOF'
Use the discover-games skill. Search for trending Steam games, hard-filter them, and append evidence-backed candidates (status 待分析) to keyword-results/CANDIDATE-POOL.md plus keyword-results/discovery-{YYYY-MM-DD}.md. Do NOT score, do NOT check wiki competition, do NOT harvest keywords, do NOT build any sites.
PROMPT_EOF
    )
else
    log "🧠 运行主管 Agent（多Agent协作模式）..."
    CLAUDE_PROMPT=$(cat <<'PROMPT_EOF'
Use the coordinator skill. Read the stats doc and performance data (the candidate pool is FROZEN and read-only since 2026-11-11 — never add rows to it, never derive work from it). ROUND EXCLUSIVITY (2026-11-06 加): `auto-build-site.sh` now holds an exclusive lock and exits before Claude even starts if another round is running, so a second coordinator in flight means something bypassed the script. If you detect one, report it and stop — NEVER run `kill`/`pkill` against another `auto-build-site.sh` or another coordinator `claude` process. On 2026-11-06 04:00 a session killed the scheduled round to "avoid duplication" and then died itself at the same second, producing zero output for the entire round (exit 143 after 2m58s). Killing a duplicate round is never the fix; the lock is. FIRST TASK OF EVERY ROUND (highest priority, before STEP 0 and before any expansion or new site): run `node scripts/check-new-sites.mjs` (defaults to sites launched in the last 3 days) and triage every gap the same day — missing GA4 / ad-zone code / dashboard registration are HUMAN tasks whose ONLY entry point is the 飞书「站点台账(人工)」 columns, so list them for the user and NEVER invent a GA4 ID or ad code (NEVER hand-edit lib/seo-config.ts or lib/adsterra-zones.ts); a missing GSC file is copied from any live site (same-name public/google*.html); SEO ERRORs follow the seo-check.mjs split (content layer goes back to the site build, structure layer is fixed by the main agent); non-200 pages, wrong H1 count and a sitemap with fewer URLs than guides are fixed by the main agent; never substitute an estimate or "next round", write 不可判定 when data is unavailable; this is one command a day — do NOT scan every site. THEN run `node scripts/gsc-submit-sitemaps.mjs`: it submits sitemap.xml for every verified V1 property (skips siteUnverifiedUser and reports it; idempotent, refreshes entries older than 30 days). The user no longer submits sitemaps by hand — if a new site is verified, this command is what submits it. A failure here MUST be reported but MUST NOT block the rest of the round. SECOND CHECK OF THE ROUND (2026-11-11 起取代 check-stale-actions): run `node scripts/daily-scan.mjs --harvest --probe --write` — it scans THREE pools in one pass: A proactive (`filter=comingsoon`, releasing in 7-21 days, gate = independent keywords >= 12 AND guide keywords >= 8, build a 3-5 page skeleton first), B Early Access (`tags=493&sort_by=Released_DESC`, entered EA 30-180 days ago, reviews >= 300), and C released (`Released_DESC`, last 14 days, reviews >= 10). A shortlist per pool passes a type gate via `store/api/appdetails` (drop memes/party/software/demos), harvest budget is A 8 / B 6 / C 6, then it probes `{slug}.wiki` / `.wiki.gg` / `{slug}wiki.com`, applies the three gates and writes the ranked build queue (max 5/day) to `.agent/daily-scan-{date}.json` / `.md`. Review the three-pool counts (A/B/C candidates, type-gate rejections) and the gates in that file. Pool B does NOT do growth prediction: build now, judge by live PV later. For pool A the release date MUST be an officially announced concrete date (not `Coming soon` / year-only); a delay only changes the release-date page, NEVER the URL. The competition gate output of the script is only a LOWER BOUND: domain probing cannot see Fextralife / Game8 / IGN Wiki / Fandom hubs, so for EVERY candidate in the queue you MUST also run one WebSearch `{Game} wiki` and re-judge with `P = max(P_probe, P_serp)`; P >= 3 means skip it today (2026-11-11 case: Phantom Blade Zero probed 0.5 but was really 3.5 because of Fextralife + Game8 + IGN Wiki). EVERY verdict MUST be written back immediately with `node scripts/serp-verdict.mjs --set <slug> --p <value> --note "<hubs found>"`: daily-scan.mjs reads logs/serp-verdicts.json and computes `P_eff = max(probe, SERP)`, so a candidate with P_eff >= 3 stays out of the queue for 30 days and its slot rotates to the next candidate. A verdict that lives only in the report markdown is invisible to the script — that is exactly how 2026-11-14 21:00 through 2026-11-16 04:00 produced four rounds with the identical five candidates and zero builds, while the sixth and seventh ranked candidates (both with all three gates passed) were never built. Also scan the harvested keyword list by eye for brand-name collisions (generic words such as Silica / BULWARK / Dream / Rise make non-game queries look like guide queries). If the queue is empty, report 「today there is none」 — NEVER lower a gate to manufacture output; three consecutive empty days means inspect the pool windows and the per-pool thresholds. SLOT ROTATION (2026-11-16 加): a candidate cut by gate 2 does NOT consume a capacity slot — continue down the 差一点 list in the same order, taking ONLY entries whose why reads 三闸已过 (the others already failed gate 1), re-check each with WebSearch, record the verdict, and keep going until you have 5 buildable candidates or the list is exhausted. This is not a gate relaxation: those candidates passed the same three gates, they were simply ranked 6th or lower. `check-stale-actions.mjs` and `check-unbuilt-candidates.mjs` are RETIRED as of 2026-11-11 (read-only until 2026-11-18) and the candidate-pool state machine and re-harvest dates are gone — the rolling window IS the re-harvest. NEVER write a new row into keyword-results/CANDIDATE-POOL.md and NEVER write keyword-results/discovery-{date}.md or selection-{date}.md. STEP 0 (before anything else): run `node scripts/check-uncommitted-content.mjs`; if it exits non-zero, COMMIT those files first — never start new work on top of a working tree that has deployed-but-uncommitted content. STEP 0b: run `zsh scripts/deploy-pending.sh` to drain .agent/pending-deploys.md (large changes such as a 46-site title revision are staged across days because of the 100-deploys/day Vercel cap; the script self-caps by today's used count and leaves a reserve, and aborts the round on the first failure). It is safe to run every round; it exits 0 immediately when the list is empty or the quota has no headroom. NEVER hand-pick sites out of that list. FIRST and MANDATORY: run daily content expansion. The target list is EXACTLY eligible[] from `node scripts/expansion-targets.mjs --json`. That script is the ONLY source of truth for targets: it fetches live 30-day PV from dashboard /api/traffic and 生命周期状态 from 站点台账(自动化), and returns sites with PV30 > 1000 AND status ≠ 不再维护. MUST NOT use any other list — the table in docs/每日内容扩充计划.md is a 2026-09-02 snapshot, `.agent/expand-daily.json` sites[] is a derived record (never edit it by hand; regenerate with --apply), and any PV number quoted in old notes is stale. MUST NOT expand a site that is not in eligible[]. If the script exits 2 (traffic or ledger unreadable) report 「不可判定」 and skip expansion entirely — MUST NOT fall back to an older list. Before writing each article, `node scripts/expansion-targets.mjs --verify <site>` MUST exit 0. (Lesson 2026-10-27: the 04:00 round expanded spiritvale PV30=808 and tearsofmetal PV30=695 — both under the 1000 threshold — while missing sephiria and shiftatmidnight, which were eligible. Wrong sites, not merely extra sites.) Run the expansions in parallel (1-2 sites per sub-agent); for each site: collect real player feedback (Steam/Reddit/reviews) → pick 1 high-frequency, specific, uncovered problem → write the 800-1500 word guide → QA quick → deploy → commit (guide + .agent/expand-{site}-{date}.md). MUST NOT leave a deployed-but-uncommitted guide: live content that is not in git is treated as a defect. If a site has no usable material today, record the skip reason in .agent/expand-daily.json and catch it up next day; do NOT write without real feedback. SECOND MANDATORY TASK — build from today's scan queue: the ONLY source of new-site candidates is the build queue in `.agent/daily-scan-{date}.md` (at most 5, already ranked by guide-keyword absolute count, then independent keywords, review count, P and release age). Build the top-ranked candidates whose gate 2 survives the WebSearch re-check described above, rotating into 差一点 when higher-ranked ones are cut (see SLOT ROTATION); only if nothing survives the whole list, skip building for this round and record the evidence. Do NOT hand-pick games from Steam, do NOT re-rank by feel, and do NOT resurrect a candidate from the frozen pool. Harvesting is done by `daily-scan.mjs` through `scripts/harvest-keywords.mjs`; NEVER hand-write `keyword-results/{slug}.md`, and NEVER re-harvest a set of games because they look old — the window rescans them automatically. REVIEW ROUND (美东周一上午轮，即本机周一 21:00 那轮): run `node scripts/keyword-hit-rate.mjs --write` to regenerate keyword-results/命中率分析.md (词 → 页面 → PV, 落地页代理口径) and commit it; in the same commit go into the report's 补页任务 section and record the 3 pages most worth rewriting. Then run `node scripts/lifecycle-report.mjs --apply` (writes A/B/C/D back to the ledger) and `node scripts/portfolio-report.mjs` (weekly GA4/GSC/Adsterra review, writes logs/weekly-report-{date}.md + .json). Read section 4 (problems) and section 6 (action list) of that report and execute what is actionable this round; log what you did in the report and commit. Then publish it to Feishu: `lark-cli docs +create --doc-format markdown --title "游戏攻略站周报 <date>" --content @logs/weekly-report-<date>.md --as user`, record the returned URL in the report and the ledger. The user does not need to submit sitemaps or run the analysis by hand. This round existed on paper since 2026-07-18 but was never actually scheduled — the file sat stale for three months. Only build a new site when all three gates in docs/STRATEGY-选词与评分.md pass (2026-11-11 model): gate 1 demand — pool A: independent keywords >= 12 AND guide-type keywords >= 8; pools B/C: independent keywords >= 20 AND guide-type keywords >= 15, all as absolute counts from the harvest report header (the guide-type share is recorded but is no longer a gate); gate 2 competition — `P = max(P_probe, P_serp) < 3` as described above; gate 3 writability — you can fill the first 8 pages and have >= 2 independent sources with >= 1 official. The old four-dimension 0-5 scoring, the >= 14 threshold and the hard vetoes are RETIRED: 19-22 point sites all produced PV30=0 and the only site that worked (PV30=1157) scored 17, so the score has no predictive power. NEW-SITE DASHBOARD RULE: every new site MUST end up in dashboard statistics. After deploying a new site, fill its GA4-measurementID / GA4-propertyID into the 飞书「站点台账(人工)」 row (the 20:00 sync-ledger-manual job writes both lib/seo-config.ts and dashboard/lib/sites.ts and deploys), or run node scripts/set-ga4-ids.mjs with a json file; then verify with node scripts/check-dashboard-registry.mjs --site <site>. If GA4 does not exist yet, mark the pool/ledger row so the gap stays visible. ALSO enforce the D+30 investment gate (new 2026-10-28, docs/STRATEGY-生命周期与止损.md §二): any site live >=30 days with PV30 < 50 gets marked 观察 and MUST NOT receive expansion articles or backlinks; do NOT delete, deindex or change code — the stop-loss judgement itself stays at D+90. IMPORTANT: After every build or expand, run quality-assurance (quick mode) on the affected site. ALSO check ad-slot coverage with `node scripts/check-ad-slots.mjs <site>` — it must exit 0. The check looks at the render layer, not at lib/adsterra-zones.ts: both zones can be configured while pages still show no ad (2026-10-29: 50 sites had both zone IDs yet /guides, /faq, /tier-list, /about, /contact, /privacy and /terms served no visible banner). Ads belong in app/layout.tsx exactly once (global zone + <PageAdBanner /> for the guide zone); NEVER copy <AdsterraSlot> into an individual page — a new route inherits the banner from the layout automatically, and a hand-copied slot is how pages end up missing it. After deploying, re-check live with `--live`. Also run the SEO compliance check after every build or expand: `node scripts/seo-check.mjs --site <site> --live --report .agent/seo-fix-<site>.md` MUST exit 0 before QA. Fix content-layer ERRORs yourself in content/guides/*.md (missing or duplicate title/description, images without alt) and re-run until clean; hand structure-layer ERRORs (missing required files, robots Disallow, noindex, H1 rendering, sitemap gaps, soft 404, non-200 pages) to the main agent through that report. NEVER pass the check by deleting pages, dropping routes or adding noindex. The canonical and title/description-length WARNs are deliberately deferred per the 2026-10-29 decision — record them, do not chase them. If QA deep is >7 days overdue, run full audit. Write QA results to .agent/qa-report.md. BEFORE the final commit run `node scripts/check-uncommitted-content.mjs` — it MUST exit 0; if it flags 🔴 已部署但未提交, that is a defect, commit those files, do not report success while it is non-zero. Commit incrementally during long runs (so partial work is not lost if the run is interrupted), then a final commit+push.
PROMPT_EOF
    )
fi

# 2026-10-28 事故（两轮 0 产出）：prompt 曾用双引号赋值 `CLAUDE_PROMPT="..."`，
# 里面的反引号在**赋值时**被 shell 当命令执行；其中 `--verify <site>` 是重定向写法，
# 直接触发 zsh parse error，配上 set -e 就整脚本中止 —— 10-27 21:00 与 10-28 04:00
# 两轮都是这样死的（日志只停在「运行主管 Agent」，没有「执行完成」）。
# 所以 MUST 用带引号的 heredoc <<'PROMPT_EOF'，MUST NOT 改回双引号赋值。
if [ ${#CLAUDE_PROMPT} -lt 500 ]; then
    log "❌ CLAUDE_PROMPT 长度异常（${#CLAUDE_PROMPT}），疑似被 shell 展开，终止本轮"
    exit 2
fi

log "执行: claude -p '$CLAUDE_PROMPT' --permission-mode bypassPermissions"
log ""

# 执行 Claude Code（非交互模式）
# 预期耗时（2026-09-02 起）：每日内容扩充 5 站并行约 1-2 小时，加建站/侦察可达 2-3 小时。
# 不设硬超时；长跑中断丢工作的风险由 coordinator 分批 commit 兜底。日志见 LOG_DIR。
cd "$PROJECT_DIR"

# 子 Agent 等待上限：默认 10 分钟。超过上限 CLI 会直接停掉仍在跑的子 Agent
# 并以 exit 0 结束 —— 2026-10-29 04:00 轮就是这样丢掉 nivalis/waterpark 两站、
# 且把中断记成成功的。设为 0 = 无限等待，子 Agent 跑完为止。
export CLAUDE_CODE_PRINT_BG_WAIT_CEILING_MS=0

# 使用临时文件捕获 exit code，避免 PIPESTATUS 在 pipefail 下未定义
TMP_OUT=$(mktemp)
trap "rm -f $TMP_OUT; cleanup_lock" EXIT

set +e  # 暂时关闭 errexit，手动捕获退出码
# 硬上限（2026-11-23 加）：默认 4 小时。典型一轮 2-3 小时，超时多半是卡在网络或死循环上；
# 继续挂着只会把锁占住、把下一轮拖掉 —— 11-22 那轮就是这样占了 28 小时，吃掉 11-22 21:00 和 11-23 04:00。
ROUND_TIMEOUT_SEC="${ROUND_TIMEOUT_SEC:-14400}"
# 2026-12-14：DeepSeek 兼容层会拒绝客户端发的 `tool_definition` 内容块（422），
# 关掉 deferred tool resume 可减少该块出现；仍失败时自动重试最多 3 次。
export CLAUDE_CODE_DISABLE_DEFERRED_TOOL_RESUME=1
CLAUDE_ATTEMPTS="${CLAUDE_ATTEMPTS:-3}"
EXIT_CODE=1
for CLAUDE_ATTEMPT in $(seq 1 "$CLAUDE_ATTEMPTS"); do
    TIMEOUT_FLAG="$(mktemp)"
    claude -p "$CLAUDE_PROMPT" \
        --permission-mode bypassPermissions \
        --output-format text \
        > "$TMP_OUT" 2>&1 &
    CLAUDE_PID=$!
    (
        sleep "$ROUND_TIMEOUT_SEC"
        if kill -0 "$CLAUDE_PID" 2>/dev/null; then
            echo 1 > "$TIMEOUT_FLAG"
            kill -TERM "$CLAUDE_PID" 2>/dev/null
            sleep 30
            kill -KILL "$CLAUDE_PID" 2>/dev/null
        fi
    ) &
    WATCHDOG_PID=$!
    wait "$CLAUDE_PID"
    EXIT_CODE=$?
    kill "$WATCHDOG_PID" 2>/dev/null
    if [ -s "$TIMEOUT_FLAG" ]; then
        log "⏱ 本轮超过 ${ROUND_TIMEOUT_SEC}s 硬上限，已终止 Agent，退出码改判 124"
        EXIT_CODE=124
    fi
    rm -f "$TIMEOUT_FLAG"
    set -e  # 恢复 errexit
    if [ "$EXIT_CODE" -ne 0 ] && grep -q "unknown variant \`tool_definition\`" "$TMP_OUT" 2>/dev/null; then
        log "⚠️ 第 $CLAUDE_ATTEMPT/$CLAUDE_ATTEMPTS 次尝试命中 tool_definition 422"
        if [ "$CLAUDE_ATTEMPT" -lt "$CLAUDE_ATTEMPTS" ]; then
            sleep 20
            continue
        fi
    fi
    break
done

# 输出到日志
cat "$TMP_OUT" | tee -a "$LOG_FILE"

log ""
log "========== 收尾门禁 =========="

# 已部署但未提交 = 线上内容不在 git，属缺陷（coordinator prompt 的 STEP 0 同一条规则）。
# 退出码 0 不代表本轮干净 —— 2026-10-27 与 2026-10-29 两轮都是这样静默留下的。
set +e
node scripts/check-uncommitted-content.mjs >> "$LOG_FILE" 2>&1
GATE_CODE=$?
set -e
if [ "$GATE_CODE" -ne 0 ]; then
    log "❌ 有已部署但未提交的内容（check-uncommitted-content exit $GATE_CODE），本轮判失败"
    if [ "$EXIT_CODE" -eq 0 ]; then
        EXIT_CODE=1
    fi
else
    log "✅ 工作区干净：线上内容与 git 一致"
fi

log ""
log "========== 执行完成 =========="
log "Exit code: $EXIT_CODE"
log "日志文件: $LOG_FILE"

if [ $EXIT_CODE -eq 0 ]; then
    log "✅ Agent 执行成功"
else
    log "❌ Agent 执行失败 (exit code: $EXIT_CODE)"
fi

exit $EXIT_CODE
