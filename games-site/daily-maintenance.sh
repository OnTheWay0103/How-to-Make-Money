#!/bin/zsh
# ============================================================
# daily-maintenance.sh — 旧站每日维护
#
# 做什么：
#   1. 拉全部站 GSC（logs/gsc-raw.json）
#   2. 生成缺口词 / 弱页报告
#   3. 按天轮转一批站点，跑谷歌下拉，生成补页队列
#   4. 调用 Claude 按队列补页/补节并部署（默认开启；MAINTENANCE_WRITE=0 可关）
#   5. 提交并推送报告与队列
#
# 用法：
#   ./daily-maintenance.sh                       # 生成队列并直接补页（默认）
#   MAINTENANCE_WRITE=0 ./daily-maintenance.sh   # 只产出队列/报告，不写页
#   MAINTENANCE_BATCH=20 ./daily-maintenance.sh  # 本批站点数
#
# 定时：launchd com.games-site.maintenance，每天 3 轮（01:10 / 03:10 / 05:10；2026-12-23 由 7 轮减到 3 轮）
#       单实例锁保证串行；与 04:00 建站轮冲突时先等它结束（最多 45 分钟）
# 日志：~/Library/Logs/games-maintenance/
# ============================================================

set -euo pipefail
setopt NULL_GLOB 2>/dev/null || true

# 手动跑时 PATH 里没有 node24 bin → lark-cli ENOENT（2026-12-28 实测）。
# 补上默认 PATH（与 launchd plist 一致），已存在的 PATH 段不重复。
for _d in "$HOME/.nvm/versions/node/v24.4.0/bin" "$HOME/.nvm/versions/node/v26.13.0/bin" "$HOME/.local/bin" /opt/homebrew/bin; do
    [[ -d "$_d" && ":$PATH:" != *":$_d:"* ]] && export PATH="$_d:$PATH"
done
unset _d

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
PROJECT_DIR="$SCRIPT_DIR"
LOG_DIR="$HOME/Library/Logs/games-maintenance"
LOG_FILE="$LOG_DIR/$(date +%Y-%m-%d_%H%M%S).log"
LOCK_DIR="$LOG_DIR/.maintenance.lock"

MAINTENANCE_BATCH="${MAINTENANCE_BATCH:-12}"
MAINTENANCE_WRITE="${MAINTENANCE_WRITE:-1}"

mkdir -p "$LOG_DIR"
find "$LOG_DIR" -name "*.log" -mtime +30 -delete 2>/dev/null || true

log() {
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] $1" | tee -a "$LOG_FILE"
}

cleanup_lock() { rm -rf "$LOCK_DIR"; }

acquire_lock() {
    if mkdir "$LOCK_DIR" 2>/dev/null; then
        echo "$$" > "$LOCK_DIR/pid"
        return 0
    fi
    local holder
    holder="$(cat "$LOCK_DIR/pid" 2>/dev/null || echo '')"
    if [[ -n "$holder" ]] && ps -p "$holder" >/dev/null 2>&1; then
        log "SKIP 已有维护轮在跑：PID $holder"
        return 1
    fi
    log "接管僵尸锁（原 PID ${holder:-空}）"
    rm -rf "$LOCK_DIR"
    if mkdir "$LOCK_DIR" 2>/dev/null; then
        echo "$$" > "$LOCK_DIR/pid"
        return 0
    fi
    log "SKIP 抢锁失败"
    return 1
}

# 等 auto-build 轮结束，避免同一工作区并发写
wait_for_auto_build() {
    local lock="$HOME/Library/Logs/auto-build-site/.auto-build-site.lock"
    if [[ ! -d "$lock" ]]; then return 0; fi
    local holder
    holder="$(cat "$lock/pid" 2>/dev/null || echo '')"
    if [[ -n "$holder" ]] && ps -p "$holder" >/dev/null 2>&1; then
        log "auto-build 仍在跑（PID $holder），等待最多 45 分钟..."
        local waited=0
        while [[ -d "$lock" && $waited -lt 2700 ]]; do
            sleep 60
            waited=$((waited + 60))
        done
        if [[ -d "$lock" ]]; then
            log "auto-build 45 分钟仍未结束，本轮跳过，避免并发写"
            return 1
        fi
    fi
    return 0
}

git_pull_with_timeout() {
    local out rc
    out=$(mktemp)
    GIT_HTTP_LOW_SPEED_LIMIT=1000 GIT_HTTP_LOW_SPEED_TIME=30 GIT_TERMINAL_PROMPT=0 \
        git -C "$PROJECT_DIR" pull >"$out" 2>&1 &
    local pid=$!
    ( sleep 90; kill -TERM "$pid" 2>/dev/null; sleep 5; kill -KILL "$pid" 2>/dev/null ) &
    local wd=$!
    wait "$pid" 2>/dev/null || rc=$?
    kill "$wd" 2>/dev/null || true
    cat "$out" | tee -a "$LOG_FILE" || true
    rm -f "$out"
    return ${rc:-0}
}

if ! acquire_lock; then exit 0; fi
trap cleanup_lock EXIT
trap 'cleanup_lock; exit 143' TERM
trap 'cleanup_lock; exit 130' INT

log "========== 旧站每日维护 =========="
log "Project: $PROJECT_DIR"
log "Batch: $MAINTENANCE_BATCH, Write: $MAINTENANCE_WRITE"

if ! wait_for_auto_build; then exit 0; fi

log "同步代码..."
if git_pull_with_timeout; then
    log "git pull 成功"
else
    log "git pull 失败或超时，继续用本地代码"
fi

cd "$PROJECT_DIR"

# 1. GSC 分批拉取：只拉今天这一批站点，合并进 logs/gsc-raw.json
#    （2026-12-03 改：全量 96 站约 1 小时，分批后约 10 分钟）
log "计算本批站点..."
set +e
BATCH_SITES=$(node scripts/maintenance-queue.mjs --print-batch --batch "$MAINTENANCE_BATCH" --no-autocomplete 2>>"$LOG_FILE")
BATCH_RC=$?
set -e
if [[ $BATCH_RC -ne 0 || -z "$BATCH_SITES" ]]; then
    log "无法计算本批站点（rc=$BATCH_RC），跳过 GSC 拉取"
else
    log "本批 GSC：$(echo "$BATCH_SITES" | tr '\n' ' ')"
    while IFS= read -r site; do
        [[ -z "$site" ]] && continue
        if node scripts/gsc-pull.mjs --site "$site" --days 28 >>"$LOG_FILE" 2>&1; then
            log "GSC ok：$site"
        else
            log "GSC 失败：$site（继续下一站）"
        fi
    done <<< "$BATCH_SITES"
fi

# 2. 缺口词 / 弱页报告
log "生成缺口词/弱页报告..."
node scripts/gsc-gaps.mjs >>"$LOG_FILE" 2>&1 || log "gsc-gaps 失败（继续）"
node scripts/gsc-weak-pages.mjs >>"$LOG_FILE" 2>&1 || log "gsc-weak-pages 失败（继续）"

# 3. 维护队列
log "生成维护队列（batch=$MAINTENANCE_BATCH）..."
if node scripts/maintenance-queue.mjs --batch "$MAINTENANCE_BATCH" >>"$LOG_FILE" 2>&1; then
    log "维护队列完成"
else
    log "维护队列失败"
    exit 1
fi

# 4. 可选：按队列补页
if [[ "$MAINTENANCE_WRITE" == "1" ]]; then
    API_BASE="${ANTHROPIC_BASE_URL:-}"
    if [[ -z "$API_BASE" && -f "$HOME/.claude/settings.json" ]]; then
        API_BASE=$(python3 -c "import json;print(json.load(open('$HOME/.claude/settings.json')).get('env',{}).get('ANTHROPIC_BASE_URL',''))" 2>/dev/null || true)
    fi
    API_BASE="${API_BASE:-https://api.anthropic.com}"
    if ! curl -sS -o /dev/null --connect-timeout 8 --max-time 20 "$API_BASE" 2>/dev/null; then
        log "Claude API 不可达（$API_BASE），跳过补页阶段"
    elif ! command -v claude >/dev/null 2>&1; then
        log "claude 命令不可用，跳过补页阶段"
    else
        log "运行补页 Agent（最多 5 条，需非文字元素）..."
        export CLAUDE_CODE_PRINT_BG_WAIT_CEILING_MS=0
        # 2026-12-14：DeepSeek 兼容层会拒绝 `tool_definition` 内容块（422）；
        # 关掉 deferred tool resume + 自动重试最多 3 次。
        export CLAUDE_CODE_DISABLE_DEFERRED_TOOL_RESUME=1
        WRITE_RC=1
        for ATTEMPT in 1 2 3; do
            OUT_TMP="$(mktemp)"
            TO_FLAG="$(mktemp)"
            # 2026-12-15：给维护 Agent 加 120 分钟硬超时。没有超时会占着锁不放，
            # launchd 同 label 不会并发启动，后面的轮次全被跳过（12-15 第 3 轮挂了 5h40，
            # 吞掉 04:40–07:10 四轮）。
            set +e
            CLAUDE_CODE_PRINT_BG_WAIT_CEILING_MS=0 claude -p "$(cat docs/维护补页-Prompt.md)" \
                --permission-mode bypassPermissions \
                --output-format text >"$OUT_TMP" 2>&1 &
            MAINT_PID=$!
            (
                sleep "${MAINTENANCE_TIMEOUT_SEC:-7200}"
                if kill -0 "$MAINT_PID" 2>/dev/null; then
                    echo 1 > "$TO_FLAG"
                    kill -TERM "$MAINT_PID" 2>/dev/null
                    sleep 30
                    kill -KILL "$MAINT_PID" 2>/dev/null
                fi
            ) &
            TO_WATCHDOG=$!
            wait "$MAINT_PID"
            WRITE_RC=$?
            kill "$TO_WATCHDOG" 2>/dev/null
            if [ -s "$TO_FLAG" ]; then
                log "⏱ 维护 Agent 超过 ${MAINTENANCE_TIMEOUT_SEC:-7200}s 硬超时，已终止"
                WRITE_RC=124
            fi
            rm -f "$TO_FLAG"
            set -e
            cat "$OUT_TMP" >>"$LOG_FILE"
            if [ "$WRITE_RC" -ne 0 ] && grep -q "unknown variant \`tool_definition\`" "$OUT_TMP" 2>/dev/null; then
                log "⚠️ 第 $ATTEMPT/3 次补页尝试命中 tool_definition 422"
                rm -f "$OUT_TMP"
                if [ "$ATTEMPT" -lt 3 ]; then sleep 20; continue; fi
            fi
            rm -f "$OUT_TMP"
            break
        done
        log "补页 Agent 退出码：$WRITE_RC"
    fi
fi

# 5. 提交报告与队列
cd "$PROJECT_DIR"
git add logs/maintenance logs/maintenance-state.json logs/gsc-report.md \
    keyword-results/*gsc-gaps.md keyword-results/*weak-pages.md 2>/dev/null || true

if git diff --cached --quiet; then
    log "没有需要提交的报告变更"
else
    git commit -m "chore(maintenance): daily GSC gap queue $(date +%F)" >>"$LOG_FILE" 2>&1 || log "commit 失败"
    git push origin main >>"$LOG_FILE" 2>&1 || log "push 失败（本地已提交）"
    log "报告已提交并推送"
fi

# 6. 收尾门禁：已部署未提交
set +e
node scripts/check-uncommitted-content.mjs >>"$LOG_FILE" 2>&1
GATE=$?
set -e
if [[ $GATE -ne 0 ]]; then
    log "有已部署但未提交的内容（gate=$GATE）"
else
    log "工作区干净"
fi

log "========== 完成 =========="
log "日志：$LOG_FILE"
