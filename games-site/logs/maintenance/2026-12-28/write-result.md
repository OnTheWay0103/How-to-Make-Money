# 旧站维护补页执行结果 2026-12-28（22:10 轮，queue 22:06 重生成）

队列：`logs/maintenance/2026-12-28/queue.json`（258 条 / 12 站；PV(30d) > 100 且 状态 ∈ 加码/维持；GSC 窗口 2026-11-29 → 2026-12-26；generatedAt 2026-12-28T14:06:01Z）

> 今日凌晨 07:52 的 91 行旧判定（上一版 queue 91 条）已存档在 `logs/maintenance/2026-12-28/round-0700/skips-0700.json` + `write-result-0700.md`。
> 快照后 queue 于 22:06 被重新生成（含当日新增的 weak-page → rewrite-title 任务），行号与站点都变了；本文件是 **22:06 版 258 条的判定**。

**本轮结论：改 2 个页面的 title/description（rewrite-title），0 个补节、0 个新页。** 258 条全部有判定：2 处理 + 256 跳过（206 沿用前轮判定 + 36 本轮首次评估：已覆盖/撞名/噪声 + 14 本轮首次评估：候选）。

## 已处理（2，均为 weak-page / rewrite-title）

| 站点 | GSC query | 曝光 | 排名 | 目标页 | 改动 | 线上 URL | 非文字元素 |
|---|---:|---:|---:|---|---|---|---|
| queensdomainwiki | queens domain endings | 9,486 | 8.31 | `content/guides/endings-and-achievements.md` | title「Queen's Domain All Endings (1-4): How to Get Each」→「All Endings (1-4): How to Get Each — Queen's Domain」（49→51 字符，主词前置）；description 157→152 字符；updated 2026-12-26→2026-12-28 | https://queensdomainwiki.vercel.app/guides/endings-and-achievements | 不适用（rewrite-title 不改正文；页内已有大量数据表） |
| bigwalkwiki | can you play big walk with 2 players | 5,868 | 9.83 | `content/guides/multiplayer-coop-guide.md` | title「Multiplayer & Co-op Guide — 2-12 Players — Big Walk Wiki」→「Big Walk Multiplayer: Can You Play With 2 Players?」（56→52 字符，命中 query 主词）；description 169→151 字符；updated 2026-12-20→2026-12-28 | https://bigwalkwiki.vercel.app/guides/multiplayer-coop-guide | 不适用（同上；页内已有 Player Count 表） |

改前先确认正文有对应内容（4b）：endings-and-achievements 有 97 处 ending + Ending 1-4 各 H2 + 「The four endings at a glance」表；multiplayer-coop-guide 有 H2「Player Count: 2-12 Players」+ Common Co-op Questions 的 couch co-op 条目。**两个页面正文未改，未新加非文字元素**——Prompt 4b / `docs/维护任务说明.md` 写明 rewrite-title 不要求非文字元素。

rewrite-title 名额：本轮 2 页 = 上限 2 页（按 score 取最高两个：6302 / 4717）。

## QA / 部署 / 线上验证

- `node scripts/lint-guides.mjs <site>`：queensdomainwiki 0 ERROR / 1 WARN（endings 正文 3197 字超出建议区间，改前已有）；bigwalkwiki 0 ERROR / 2 WARN（sources-tier，改前已有）。`--changed` 复跑同样 0 ERROR。
- `pnpm install && pnpm build`：两站 exit 0；构建 HTML 的 `<title>` 已是新标题。
- `node scripts/seo-check.mjs --site <site> --live --report logs/seo-fix-<site>.md`：两站 **ERROR 0**（queensdomainwiki WARN 13 / bigwalkwiki WARN 52，均为已知口径项；bigwalk 改后多出 1 条 P-DESC-LEN 类口径项已随 description 缩短消除——本页在报告里只剩 P-WORDS 924 词、P-INTERNAL 2 条两条改前已有的 WARN）。
- `node scripts/check-ad-slots.mjs <site> --live`：两站通过。
- 部署：`NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh ./deploy-wiki-site.sh <site>`。**第一次 queensdomainwiki 裸跑报 `deploy_failed / fetch failed`**（api.vercel.com 解析到死 IP 76.76.21.21；按项目记忆用 DNS preload，IP 改为现测可达的 76.76.21.61）后成功。deploy-log 里 queensdomainwiki 记录 1 条 fail（22:08）+ 1 条 ok（22:09），bigwalkwiki ok（22:10）。
- 线上验证（`dig @1.1.1.1` 拿 IP + `curl --resolve`）：
  - queensdomainwiki `/guides/endings-and-achievements` HTTP 200、`<title>All Endings (1-4): How to Get Each — Queen's Domain · Queen's Domain Wiki</title>`、meta description 新值、H1=1、sitemap.xml 含该 slug
  - bigwalkwiki `/guides/multiplayer-coop-guide` HTTP 200、`<title>Big Walk Multiplayer: Can You Play With 2 Players? · Big Walk Wiki</title>`、meta description 新值、H1=1、sitemap.xml 含该 slug
  - `/tmp/vercel-dns-patch.cjs`、本机 DNS 并非站点内容，不入库。
- 提交：`e7481c98`「fix(maintenance): 2026-12-28 rewrite-title — Queen's Domain endings + Big Walk 2 players (top 2 weak pages)」（含 2 个 md + deploy-log + 2 份 seo-fix 报告）。

## 跳过（256 条）

- **沿用前轮判定 206 条**：这些行在 12-20～12-27 的 skips 文件里已有判定（其中 204 条取自 12-27 的 skips，2 条命中更早轮次），`skips.json` 的 `source` 指最后一次判定的文件。
- **本轮首次评估 36 条（已覆盖 / 撞名 / 噪声）+ 14 条候选**，共 50 条；全部写进 `logs/maintenance/2026-12-28/skips.json`（`kind` = `本轮首次评估：跳过` / `本轮首次评估：候选`）。要点：
  - 已覆盖（36 条的一部分）：dinobladewiki `dinoblade characters`（beginner-guide H2「Dinoblade Characters — Who You Play」）；sephiriawiki `bond artifact`（专节在 combo-system-guide，artifacts-guide 只链）、`sephiria coop` / `inscription wiki` / `release date` / `skill tree` / `resonance stone` / `curse build`；monomoonwiki `ps5`（faq H2）、`red temple`、`golden feathers translation`、`golden items`、`who made monomoon`；restorywiki `how to clean` + 2 条空白 query；tearsofmetalwiki `bosses` / `weapon tier list` 等；bigwalkwiki `how to play`、`give an estimation`、`lost gourd`、`couch co op`（multiplayer-coop-guide 已有该 Q，队列误指 controls-guide）、`what are the red things called`；queensdomainwiki `castle`、`shop key`、`ventilation shaft skull`、`sell treasures`、`shipwreck chests`、`coin farming`、`money farm`、`skull collector`、`chest at beginning`；phantomtowerwiki 空白 query（sephiria 的 `game-length-guide`）。
  - **本轮名额已用完而留待下轮改 title 的弱页（19 页，已覆盖、正文有对应内容，不是不写）**：monomoonwiki faq（1432）、red-temple-puzzle-solutions（756）；laceysflashgameswiki faq（756）；bigwalkwiki beginner-guide（585）、how-long-to-beat（266）；queensdomainwiki siraatsu-castle-walkthrough（431）、key-items-and-lenses（381）；sephiriawiki artifacts-guide（399）、coop-guide（336）、inscriptions-guide（333）、full-release-guide（218）、game-length-guide（125）、mods-workshop-guide（98）；restorywiki cleaning-guide（358）、faq-content（124）、save-file-backup-guide（118）；tearsofmetalwiki boss-guide（285）、beginner-guide（280）；monomoonwiki runes-translation-guide（273）。下轮 queue 的 weak-page 段会再带出来（若届时仍判弱页）。
  - 候选（14 条）：撞名 / 下拉噪声 / 无第二来源，不写：queensdomainwiki `queen's gambit ending explained`（Netflix 剧集）、`mimic weakness`；phantomtowerwiki `line tower wars best maze`、`naruto blazing phantom castle tier list`、`phantom skin tier list`；sephiriawiki 4 条下拉；tearsofmetalwiki 5 条下拉 tier list 变体；monomoonwiki 2 条数字码；restorywiki `how to repair broken render`。详见 skips.json `reason`。

## 剩余队列

258 条：2 处理（rewrite-title）+ 256 跳过（206 沿用前轮 + 36 首次评估已覆盖/撞名/噪声 + 14 候选）；**0 条未判定**。
下轮优先：weak-page 段未在本轮处理的 19 个页面（见上，「本轮名额已用完」），以及 14 条候选；均留待下轮 queue 重生成后按 score 取。
