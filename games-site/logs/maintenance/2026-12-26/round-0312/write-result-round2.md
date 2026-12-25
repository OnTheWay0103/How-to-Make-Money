# 旧站维护补页执行结果 2026-12-26（03:12 队列 · round 2）

队列：`logs/maintenance/2026-12-26/round-0312/queue.json`（230 条，12 站：queensdomainwiki 128, bigwalkwiki 28, restorywiki 20, sephiriawiki 16, monomoonwiki 9, laceysflashgameswiki 8, sovereigntowerwiki 6, tearsofmetalwiki 6, carnivalhuntwiki 4, casualtiesunknownwiki 2, mistfallhunterwiki 2, boneholdwiki 1；PV(30d)>100 且 状态=加码/维持；GSC 窗口 2026-11-27 → 2026-12-24）

说明：这是当天第 2 轮（01:12 轮是另一批 12 站、100 条，已由 `skips.json` / `write-result.md` 记录）。03:12 轮 `maintenance-queue.mjs` 重新生成队列时覆盖了已提交的 01:12 `queue.json` / `report.md` —— 本轮把 03:12 版另存到 `round-0312/` 并从 git 恢复了被覆盖的 01:12 文件；本轮记录一律用 `round-0312/` 子目录，不再触碰 01:12 的文件。

本轮 230 条队列行：**195 条**与 12-15 至 12-26(01:12) 各轮已复核结论一致（GSC 窗口滚动重复出现），沿用前轮判定；**35 条为首次评估** —— 其中 7 条队列行落成 **5 个页面级 add-section**（2 站），28 条判跳过（已覆盖 26 / 未处理候选 2）。全部写入 `logs/maintenance/2026-12-26/round-0312/skips-round2.json`。

## 已处理（5 个页面级事项，覆盖 7 条队列行）

| 站点 | 关键词（代表） | 动作 | 目标页 / 线上 URL | 补充内容 | 非文字元素 |
|---|---|---|---|---|---|
| queensdomainwiki | queens domain red chest（GSC 曝光 31，pos 6.19，score 39，**前轮「已覆盖」本轮加深**） | add-section | `/guides/map-and-treasure-rooms`（https://queensdomainwiki.vercel.app/guides/map-and-treasure-rooms） | 新增 H2「Red Chests and Red Doors: What the Blood Angel Josami Key Opens」：Apartment 3（Swords 门，走廊第一扇左门）、约 64 m from Lift Room Crystal Monument、内含 Josami Mechanical Mace（Power 19→26，Slash+Impact，Slow）、Blood Angel Josami Key 来源（**来源冲突**：Output Lag 说 post-credits；WikiTactics 把 Blood Angel Sisterhood 放在 Verdant Hollow Lakeside 127 m；Database 说四个 Blood Angel boss 在 Lakeside，打完和 spirit 对话）；钥匙还开哪些锁。原表「from after the credits」改为来源并陈 | 6 行「Red chest / Josami Key detail」表 |
| queensdomainwiki | queens domain skull door（曝光 29，pos 6.48，score 36；另 `skull door queens domain` 21 曝光 score 26 同落点） | add-section | `/guides/endings-and-achievements`（https://queensdomainwiki.vercel.app/guides/endings-and-achievements） | 新增 H2「The Skull Door: What It Is and Where to Find It」：Strange Voices / Skull Collector 叫法、位置 250–257 m、开法（五 Trident Keys + 四封印）、交骷髅规则、奖励一路、69 后门不开的处理（离开、rest、再来）；并修正原文「Flying Mushroom Fossil at 10」→「Ancient Stone Duck Figurine at 10, Flying Mushroom Fossil at 30」 | 6 行「Skull door question / Answer」表 |
| queensdomainwiki | pigeon fossil queens domain（曝光 25，pos 9.04，score 30） | add-section | `/guides/silver-skulls-and-mementos`（https://queensdomainwiki.vercel.app/guides/silver-skulls-and-mementos） | 新增 H2「The Pigeon Fossil: Where It Is and How the Teleport Works」：不是里程碑奖励，69 骷髅开门后走廊右侧电视上；使用道具（非饰品）、不消耗、传送到已访问的任意 Crystal Monument（优于只去 Wing Altar 的 Wing Stone）、PS5 首次使用崩溃（11-12/13 报告）先存档、门不开怎么办 | 6 行「Fast-travel option / How / Where / Reusable」表 |
| queensdomainwiki | queens domain skull charm（曝光 16，pos 7.44，score 20） | add-section | `/guides/silver-skulls-and-mementos`（队列 targetPage 判 endings-and-achievements 是误匹配，内容归银骷髅页） | 新增 H3「The Skull Charm: Where to Buy It and What It Marks」：key item 附在 Mask of Second Sight（原文引用）、Umbada Tier 4、20 Ancient Coins、需携带 Mask of Second Sight、短距离标记、Endu Shrine roof 骷髅在范围外 | 7 行「Skull charm detail / Answer」表 |
| monomoonwiki | monomoon elevator coordinates（曝光 16，pos 7.75，score 20） | add-section | `/guides/elevator-codes-guide`（https://monomoonwiki.vercel.app/guides/elevator-codes-guide） | 新增 H2「MONOMOON Elevator Coordinates: Which Lift Is Where」：sky-tower lift (10,07)、楼层码 16/13/07/02 是 row (Y) 值（「enter 07 for row 7」）、Red Temple lift (13,07) / save (13,05) / (13,06) / 入口 (15,08)–(16,08)、blue lift 四格 + Tome p23 crimson moonlight、Blue Tower wall (11,02) | 6 行「Lift or save point / Coordinates / How it works」表 |

补充说明：
- 以上 5 个事项均为原有页面的 add-section：无新增 / 删除 URL，无 301 需求。
- 非文字元素均为 ≥5 行结构化数据表（带列头与来源标注）。未新增图片文件，未用竞品截图或 AI 生成画面。
- 未改 `lib/seo-config.ts` / `lib/adsterra-zones.ts`，未新建站点，未改代码。
- 「queens domain red chest」前轮（12-17 起）判「已覆盖」只基于表格里一行；本轮用 12-26 新抓的 4 个来源加深为专节，并把来源冲突（post-credits vs Lakeside）写明，不替来源站队。

## 跳过（223 条写进 `logs/maintenance/2026-12-26/round-0312/skips-round2.json`）

- **沿用前轮判定 195 条**（含 `source` 指到前轮 skips 文件）：按站分布以 queensdomainwiki 为主，其余 bigwalkwiki / restorywiki / sephiriawiki / sovereigntowerwiki / tearsofmetalwiki / laceysflashgameswiki / carnivalhuntwiki / casualtiesunknownwiki / mistfallhunterwiki / boneholdwiki 的旧词，均与前轮已复核结论一致。
- **本轮首次评估跳过 26 条**（已覆盖 / 误匹配）：
  - queensdomainwiki：`queens domain ending 2 checklist`、`queens domain ending 2 steps`（endings-and-achievements 有 Ending 2 full requirements；target all-bosses 误匹配）；`hardest boss in queens domain`、`hardest boss queens domain`（all-bosses「Hardest fight」）；`queen's domain silver etched skulls`、`where to turn in silver skulls queens domain`、`queen's domain silver skulls rewards`、`queens domain all heads`（silver-skulls 专页）；`queens domain open every chest`（map 页 Emptied Coffers）；`queen's domain money farm`、`queens domain farm coins`、`queens domain best coin farm`（shop 页 money farm 章节）；`queens domain different endings`、`queens domain how many endings`（endings 页）；`queens domain second boss`（all-bosses Dagoom「second boss」；target deimpo 误匹配）；`queen's domain skeleton boss`（all-bosses 别名表）；`tower of wisdom queens domain`（tower FAQ）
  - tearsofmetalwiki：`tears of metal how to unlock more characters`、`tears of metal how to unlock third character`（character-unlock-guide「How to Unlock the Third Character」）
  - laceysflashgameswiki：`masies magic potions`（all-minigames-list Magic Potions 节）、`lacey's nail salon game`（Nail Salon 节）
  - bigwalkwiki：`can i play big walk with 2 people`、`how many people can play big walk`（faq 2–12 players）、`big walk does everyone need a copy`（multiplayer FAQ「Do we all need to own the game? Yes」）、`how many players can you have in big walk`（beginner-guide 2–12 players）
  - monomoonwiki：`monomoon double jump`（beginner-guide「You do not find a double jump」）
- **本轮未处理 2 条（候选，留待下轮；本轮 5 条已满）**：
  - queensdomainwiki `queens domain crystal skulls`（score 23，曝光 19）：Demonic Crystal Skull 是 Record of Sin 的 18 金币 Treasure（database 单源已抓），非收集链；需再找第二来源再写
  - monomoonwiki `monomoon benches`（score 20，曝光 16）：benches 是存档点/传送点，站内只有 opening bench 一句；需补源再写

## 验证证据

- `node scripts/lint-guides.mjs queensdomainwiki --changed`：0 ERROR / 3 WARN（[length] 3200 / 2992 / 4500 字，均为原有长文，非新增提示）
- `node scripts/lint-guides.mjs monomoonwiki --changed`：0 ERROR / 1 WARN（[length] 1843 字，既有长文）
- `node scripts/check-site-residue.mjs queensdomainwiki` / `monomoonwiki`：无模板残留
- `node scripts/seo-check.mjs --site queensdomainwiki`（本地）/ `--site monomoonwiki`：ERROR 0 / 1 WARN（S-CANONICAL-STATIC 既有）
- `node scripts/check-ad-slots.mjs queensdomainwiki monomoonwiki`（静态）：2/2 通过
- `pnpm install --frozen-lockfile && pnpm build`：`queensdomainwiki` exit 0、`monomoonwiki` exit 0；构建产物核对：
  - `queensdomainwiki/.next/.../silver-skulls-and-mementos.html` H1=1、含「Pigeon Fossil」×22、「Skull Charm」×6
  - `queensdomainwiki/.next/.../endings-and-achievements.html` H1=1、含「The Skull Door」
  - `queensdomainwiki/.next/.../map-and-treasure-rooms.html` H1=1、含「Red Chests and Red Doors」
  - `monomoonwiki/.next/.../elevator-codes-guide.html` H1=1、含「Elevator Coordinates」
- 部署：`NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh deploy-wiki-site.sh queensdomainwiki` exit 0；`... monomoonwiki` exit 0（`logs/deploy-log.jsonl`）。脚本报 alias → 未知，以下用 dig + curl --resolve 复验（queensdomainwiki.vercel.app → 64.29.17.3；monomoonwiki.vercel.app → 64.29.17.131）
- 线上复验：
  - `https://queensdomainwiki.vercel.app/guides/silver-skulls-and-mementos` HTTP 200、H1=1、Pigeon Fossil ×22、Skull Charm ×6
  - `https://queensdomainwiki.vercel.app/guides/endings-and-achievements` HTTP 200、H1=1、The Skull Door ×6
  - `https://queensdomainwiki.vercel.app/guides/map-and-treasure-rooms` HTTP 200、H1=1、Red Chests and Red Doors ×4
  - `https://monomoonwiki.vercel.app/guides/elevator-codes-guide` HTTP 200、H1=1、Elevator Coordinates ×4
  - sitemap 含目标 slug（queensdomainwiki 20 urls 含 3 个目标页；monomoonwiki 15 urls 含 elevator-codes-guide）
- `node scripts/seo-check.mjs --site queensdomainwiki --live --report logs/seo-fix-queensdomainwiki.md`：exit 0 / ERROR 0 / WARN 13（既有 canonical、长度、内链）
- `node scripts/seo-check.mjs --site monomoonwiki --live --report logs/seo-fix-monomoonwiki.md`：exit 0 / ERROR 0 / WARN 12
- `node scripts/check-ad-slots.mjs queensdomainwiki monomoonwiki --live`：2/2 通过

## 剩余队列

230 条队列中：7 条由本轮 5 个页面级事项覆盖；223 条跳过（195 沿用前轮 + 26 本轮已覆盖 + 2 本轮未处理候选）；**0 条未处理**。2 条候选（queens domain crystal skulls / monomoon benches）留待下轮。
