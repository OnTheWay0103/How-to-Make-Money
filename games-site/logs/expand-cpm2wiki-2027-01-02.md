# 扩充记录 — cpm2wiki（2027-01-02 反馈驱动轮）

> 任务：feedback-driven +1 guide
> 站点：`cpm2wiki`（CPM 2 / Car Parking Multiplayer 2, OGames, Steam appid 4252340）
> 准入：`node scripts/expansion-targets.mjs --verify cpm2wiki` → exit 0（PV30=1037 状态=加码）
> 结果：built — **1 新页** `cpm2-money-cars-disappeared-save-fix-guide`

## 1. 选题依据（玩家反馈，Steam 讨论帖 + 评测 + 官方公告对照）

**所选问题**：**「更新后钱被重置成 25,000 / 车库的车没了 / 车牌消失 —— 存档丢了怎么办、怎么防」**。

玩家反馈（2027-01-02 抓取）：
- `money got reset to 25000 after updating`（2026-12-21，OP zXcvX）: "after updating the latest version of CPM2, my accounts money reset to 25k from 3.5M any of yall have the same issue or is it just me? I tried restarting the game a few time and its still 25k." 后续："The parking level progress resets too" / "only the event items came back to my inventory but still the money stays 25k"
- `Cars disappeared after the update`（2026-12-21）: "13 cars have disappeared from my garage. This includes premium (paid) vehicles, standard cars purchased with in-game currency, and vehicles learned during the winter event"（28 → 15）
- `i lost all my money`（2026-12-21）: "i was playing and lost 50m"
- `MY MONEY HAS BEEN DELETED!!!`（2026-12-16）: "After the latest update, the money in my account has disappeared."
- `Issue: All Money and Plates Gone`（2027-01-01）: 退出 Steam 再登录后 "my all money and plates was gone, only remained things was cars"
- `Lost ~2,000,000 money due to PC / Steam Deck cloud sync bug`（2026-12-10）
- `Save System Overwritten Data`（2026-11-04）: Steam Deck 首次加载覆盖了 6M
- `MULTIPLAYER SERVER PROBLEM`（2026-10-16，7 回复）: 手机↔Steam 切换后 "all my latest save data on Steam disappeared"
- `data not synced with mobile version`（2026-12-21）
- `Daily Rewards "THE SERVER IS NOT AVAILABLE" & Racing DAILY BUDGET stuck`（2026-12-22，4 回复）: 服务器不可用 → OP 24 日更新 "finally reset on their own"
- Steam 差评（mostrecent, English, 2026-12-27）: "wasted over 150k on the car just to have NONE of the parts actually be put onto the car... and the money is still gone"；"daily rewards are offline 24/7"
- `Issue: False positive Blacklist after trading my own self-tuned cars and Money between my mobile and pc Account`（2026-12-27，仅列表可见；已在 pink-lada 页全文覆盖）

官方侧对照：Steam News API 全量 10 条公告（2026-10-08 → 2026-12-21）逐条读：
- 10-15 `Update: Control Settings & Save Fix`：Autosave on close（失败则静默关闭）、"exiting the game only through the menu: Settings -> Exit Game"、"Save Fix: Fixed bugs that caused save errors and progress loss"、手机 manual save 后再切换 PC
- 12-21 `Now on macOS (Apple Silicon)...`：bug fix 含 "fixed a garage slots error"；**未提** 钱重置 / 车辆消失 / 补偿
- 12-15 `Winter Update`：bug fix 含 "fixed tuned ECUs reverting to stock..."、"fixed a free-fuel exploit"、"strengthened anti-cheat protections"；**未提** 重置
- 结论：官方未承认/未解释；页面如实写 "No official announcement explains a wipe and no confirmed restore exists"。

**为何选这条（对比昨日已做）**：
- 昨日 `cpm2-pink-lada-car-flag-guide` 讲「车被标成粉色 Lada 的 anti-cheat/anti-dupe 标记」；今日讲「钱/车/车牌消失与存档保护」，问题不同、搜索意图不同（money reset / cars disappeared / save lost vs pink lada）。
- 与现有 10 篇查重：`cpm2-beginner-guide` 只有「Crossplay, cross-save and the save trap」一小节（引用 10-15 公告的 manual save），未覆盖 12 月 21 日重置事件、玩家原话、Steam Deck 云同步、存档丢失后的处理；`cpm2-faq` 只答 "Does CPM 2 have cross-save or cross-progression?"；`cpm2-coins-money-guide` 讲合法赚钱；`cpm2-mods-version-guide` 讲版本/mod。新页与这些页互链并写清分工（scope note）。
- 新页 `cpm2-money-cars-disappeared-save-fix-guide`，定位 Troubleshooting。

**素材**：6 条 Official + 13 条 Community + 1 条 Editorial = 20 sources
- Official：10-15 Save Fix 公告；12-21 macOS 公告；12-15 Winter Update 公告；11-10 crossplay 公告；10-16 Steam Linking & Gift Car 公告；Steam appdetails（4252340）。每条均给出 Steam News API gid 或 appdetails 来源。
- Community（13 条）：10 个 Steam 讨论帖全文抓取并逐字引 OP/回复（money reset 25k / cars disappeared / i lost all my money / MY MONEY HAS BEEN DELETED / All Money and Plates Gone / ~2,000,000 cloud sync / Save System Overwritten Data / MULTIPLAYER SERVER PROBLEM / data not synced with mobile / Daily Rewards server unavailable）+ `How to get reward car. Tutorial.`（全文抓取）+ Steam 差评列表（2026-12-27）+ blacklist 帖（仅列表见标题，source text 已声明未读全文）。
- 无编造：所有引文逐字核对抓取的 HTML；未给任何未经证实的「恢复方法」；未声称官方确认是 bug（"[Unconfirmed]：timing lines up"）；Steam Deck 关云同步的建议标明是社区建议/非官方指示。

## 2. 新页规格

- 文件：`cpm2wiki/content/guides/cpm2-money-cars-disappeared-save-fix-guide.md`
- title（58 字符）：`CPM 2 Money Reset or Cars Gone After Update: Save Loss Fix`
- description（156 字符）：`CPM 2 money reset to 25,000 or cars vanished after an update? What players report, what OGames changed in the December update, and how to protect your save.`
- 字数：lint 口径 1,352（800–1,600 区间、≥1,200）；首段 56 词
- H1：正文 1 个 markdown `#`；线上 `<h1` ×1
- 非文字元素：原创 SVG `public/images/cpm2-money-cars-disappeared-save-fix-guide-flow.svg`（1000×640，纯 ASCII/英文，`<title>`/`<desc>`，xmllint OK，0 CJK，7,698 bytes，线上 200 `image/svg+xml` 同字节）+ 1 张「Symptom / What the player wrote / When / Reported cause」表（表头 + 6 数据行；线上渲染 1 个 `<table>`、7 个 `<tr>`）
- related（块状数组 5 个，均存在）：`cpm2-beginner-guide` / `cpm2-coins-money-guide` / `cpm2-cars-buy-sell-guide` / `cpm2-faq` / `cpm2-pink-lada-car-flag-guide`
- 正文站内链接：`cpm2-beginner-guide`、`cpm2-coins-money-guide`、`cpm2-pink-lada-car-flag-guide`（scope note）
- `updated` / `date` = 2027-01-02；`version` = Early Access (December 2026 build)

## 3. 验证与部署

| 步骤 | 命令 | 结果 |
|---|---|---|
| 准入 | `node scripts/expansion-targets.mjs --verify cpm2wiki` | exit 0 — PV30=1037 状态=加码 |
| lint | `node scripts/lint-guides.mjs cpm2wiki --changed` | exit 0，全通过（全站 10→11 篇：全部通过） |
| residue | `node scripts/check-site-residue.mjs cpm2wiki` | exit 0 — 无模板残留 |
| seo-check 本地 | `node scripts/seo-check.mjs --site cpm2wiki` | exit 0 — ERROR 0 / WARN 1 |
| build | `cd cpm2wiki && pnpm build` | exit 0，路由表含 `/guides/cpm2-money-cars-disappeared-save-fix-guide` |
| 部署 | `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh ./deploy-wiki-site.sh cpm2wiki` | exit 0 ×2（首部署 `cpm2wiki-87mpvawfq-…vercel.app`；FAQ 补 [Unconfirmed] 后重建重部署 `cpm2wiki-been9chvh-…vercel.app`；`vercel inspect` 3 次取不到 alias → 已按内容级验证补证） |
| seo-check 线上 | `node scripts/seo-check.mjs --site cpm2wiki --live --report logs/seo-fix-cpm2wiki.md` | exit 0 — ERROR 0 / WARN 9（均为存量：canonical ×4、title len ×3、desc len ×1、S-CANONICAL-STATIC ×1；新页 0 条） |
| 广告位线上 | `node scripts/check-ad-slots.mjs cpm2wiki --live` | exit 0 — 1 站通过 |
| 线上页面 | dig @1.1.1.1 → 64.29.17.67 + curl --resolve `/guides/cpm2-money-cars-disappeared-save-fix-guide` | HTTP 200，85,511 bytes（重部署后），`<h1` ×1，title/description 命中，首段文本命中（2 处），表格 7 `<tr>`/1 `<table>`，`<strong>[Unconfirmed]</strong>` 命中，广告容器 1 |
| 线上 SVG | curl --resolve `/images/cpm2-money-cars-disappeared-save-fix-guide-flow.svg` | HTTP 200，`image/svg+xml`，7,698 bytes，`cmp` 与本地同字节 |
| sitemap | curl --resolve `/sitemap.xml` | HTTP 200，19 条 `<loc>`，含 slug 1 次 |
| /guides 索引 | curl --resolve `/guides` | HTTP 200，含 slug 1 次 |
| 昨日页 | curl --resolve `/guides/cpm2-pink-lada-car-flag-guide` | HTTP 200，`<h1` ×1（未被破坏） |

证据目录：`/tmp/expand-2027-01-02/cpm2wiki/`（appdetails… `/tmp/steam_4252340_appdetails.json`、news.json、disc_page_*.html、t_*.html、negreviews_*.html、build.out、deploy.out、seo_live.out、adslots_live.out、live_page.html、live_svg.svg、live_sitemap.xml 等）

## 4. QA quick

**QA: ✅ PASS**（1/1 页，0 阻断 / 0 警告）
- 引文逐字核对于 2027-01-02 抓取的 Steam 讨论帖（`591824446489133574`、`591824270285505283`、`591824270285508089`、`564802316894509050`、`591825253377899814`、`571557082000711093`、`568176317786235939`、`571552240778655936`、`591824446489136316`、`591824446489237386`）+ Steam 差评列表（mostrecent English）+ Steam News API 10 条公告（gid 1846651706677592 / 1852363463747610 / 1851729137132429 / 1848664643360462 / 1846651706682070）+ appdetails；
- 无编造机制/数值：未给任何自算百分比；所有数字（25k、3.5M、13/28、50M、~2,000,000、6M、600000/600000、150k）均为玩家原话；
- 仅列表可见的 Community source（blacklist 帖）已在 source text 声明只见标题、未读全文、不引用内容；正文未引用其原话；
- 无模板残留、无 CJK 正文/图片；related 块状数组 5 项全部命中既有 slug；站内链接 3 个（+related）；
- 线上：HTTP 200 / H1=1 / 广告位 1 / SVG 200 同字节 / sitemap 收录 / /guides 索引收录。

## 5. 备注 / 下一个候选（本轮未做）

- 官方公告全量已读（10 条），未见对「money reset / cars disappeared」的说明或补偿；若 OGames 后续 patch 说明需重查本页。
- 下一候选：`Account falsely placed in Blacklist on PC`（已由 pink-lada 页覆盖，不做）；`TOW TRUCK 2 IS BROKEN` / `I CANT BUY THE HILUX`（单帖、0–1 回复，样本不足）；`Daily Rewards server unavailable`（已并入本页「First, rule out the cases that are not a lost save」一节，不单独立页）。
- 本轮未改 `lib/seo-config.ts`、`lib/adsterra-zones.ts`、`keyword-results/CANDIDATE-POOL.md`、`logs/expand-daily.json`；未 git commit；`logs/deploy-log.jsonl` 由部署脚本自行写入。
