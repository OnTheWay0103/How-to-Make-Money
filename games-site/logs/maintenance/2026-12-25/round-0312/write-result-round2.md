# 旧站维护补页执行结果 2026-12-25（03:12 队列 · round 2）

队列：`logs/maintenance/2026-12-25/round-0312/queue.json`（120 条，12 站：skillsandraidswiki, spiritvalewiki, themoundwiki, cpm2wiki, moonlightpeakswiki, gonefishingwiki, gotownwiki, zedzonewiki, groundbranchwiki, mycopunkwiki, warhammersurvivorswiki, stagetourwiki；PV(30d)>100 且 状态=加码/维持；GSC 窗口 2026-11-26 → 2026-12-23）

说明：这是当天第 2 轮（01:12 轮是另一批 12 站、222 条，已由 `skips.json` / `write-result.md` 记录）。03:12 轮 `maintenance-queue.mjs` 重新生成队列时覆盖了已提交的 01:12 `queue.json` / `report.md` —— 本轮把 03:12 版另存到 `round-0312/` 并从 git 恢复了被覆盖的 01:12 文件；本轮记录一律用 `round-0312/` 子目录，不再触碰 01:12 的文件。

本轮 120 条队列行：**106 条**与 12-22 / 12-23 / 12-24 / 12-25(01:12) 各轮已复核结论一致（GSC 窗口滚动重复出现），沿用前轮判定；**14 条为首次评估** —— 其中 1 条落成 1 个页面级 add-section，13 条判跳过（错配 10 / 已覆盖 3）。全部写入 `logs/maintenance/2026-12-25/round-0312/skips-round2.json`。

## 已处理（1 个页面级事项，覆盖 1 条队列行）

| 站点 | 关键词 | 动作 | 目标页 / 线上 URL | 补充内容 | 非文字元素 |
|---|---|---|---|---|---|
| gonefishingwiki | gone fishing game tips and tricks（GSC 曝光 15，pos 9.53，score 25，action=new-page） | add-section | `/guides/gone-fishing-beginner-guide`（`https://gonefishingwiki.vercel.app/guides/gone-fishing-beginner-guide`） | 新增 H2「GONE Fishing Tips and Tricks: The Short List」：8 行速查表（读 Esc 菜单配额 / 咬钩后等 2–5 秒再按 / 烤肉再献 / 小鱼也算 / 蓝火=可睡 / 分 2–3 趟送 / 中午前买升级 / 先码头后深水），每行锚到本页已有小节；再加「What this list is not」两段（bait 没有通吃最优、烹饪倍率来源说法不一）。内容全部来自本页已有双源正文，无新断言。`updated` 2026-12-25；`keywords` 补 `gone fishing tips and tricks` | 8 行「# / Tip / Why it works / Where it is covered」表（列有来源锚点） |

为什么不是 new-page：`gone-fishing-beginner-guide` 已覆盖"tips"意图（keywords 里本就有 `gone fishing horror game tips`，正文有 Day One / 五个送命错误 / 第一周节奏），只缺一个直接叫「Tips and Tricks」的承接节；新开页会与 beginner-guide 抢同一个意图。

## 跳过（119 条写进 `logs/maintenance/2026-12-25/round-0312/skips-round2.json`）

- **沿用前轮判定 106 条**（12-22 / 12-23 / 12-24 / 12-25 01:12 各轮已逐页复核或已处理）：
  - warhammersurvivorswiki 20 条（tier list / walkthrough / characters / companions / followers 等均已有专节或已被前轮处理）
  - cpm2wiki 16 条（coins 家族已覆盖 coins guide + beginner guide；`cpm2 coin injection` 前轮判作弊词）
  - moonlightpeakswiki 18 条（glückspulver / glücksstaub = Lucky Dust，potions-guide 已覆盖；samael gifts / 多角恋 / skincare 等前轮已覆盖）
  - zedzonewiki 16 条、skillsandraidswiki 2 条（`raid rush skills list`、`best raid skills palworld` 前轮错配）、stagetourwiki 6 条（guitar on/off ×3、hopo、fortnite/hamilton/lefty 等前轮已处理或错配）、gotownwiki 6 条、gonefishingwiki 4 条、groundbranchwiki 5 条、spiritvalewiki 4 条、themoundwiki 4 条、mycopunkwiki 4 条
- **本轮首次评估跳过 13 条**：
  - skillsandraidswiki 10 条（`how to get survival knife subnautica`、`how to get survivalist rifle fnv`、`how to get survival instinct bg3`、`how to get survival benefit from lic online`、`how to remove survival tent fallout 76`、`how to get survival tent fallout 76`、`how to get survival of the fittest rocket league`、`how to get survival technology medieval dynasty`、`how to get survival suit replica`、`how to get survival certificate`）：**错配** —— 全部指向其他游戏（Subnautica / Fallout: New Vegas / Baldur's Gate 3 / Fallout 76 / Rocket League / Medieval Dynasty）或现实概念，与 Skills & Raids 无关；autocomplete 种子 `how to extract survival` 的跨游戏噪音。
  - moonlightpeakswiki `moonlight peaks fishy soup recipe`：**已覆盖** —— cooking-recipes-guide 已有 Fishy Soup 配方（Glibby + Orbis，Recipe Families「Soups & Stews」+ Orbis 表「Cooking | Fishy Soup — Glibby + Orbis」）。
  - moonlightpeakswiki `moonlight peaks fish and bug guide`：**已覆盖** —— money-guide「4. Fishing」+「Highest-Selling Items」鱼价表覆盖 fish；bug net / critters 在 museum-guide「Critter | Bugs | 95」和 beginner-guide「Catch soul blobs」(bug net) 已述。不另开节避免与现有页抢意图。
  - moonlightpeakswiki `moonlight peaks most profitable items`：**已覆盖** —— money-guide 有「Highest-Selling Items in Moonlight Peaks」表；advanced-guide 有「How to Make Money Fast (The Three Levers)」。队列 target advanced-guide 不是该词的最佳落点页。

## 验证证据

- `node scripts/lint-guides.mjs gonefishingwiki --changed`：exit 0，**0 ERROR** / 2 WARN（[h1] 本页无 markdown H1 —— 该站 15 篇里 7 篇同样如此，H1 由 GuideLayout 渲染；[length] 2713 字超 1600 建议区间 —— 既有）
- `node scripts/check-site-residue.mjs gonefishingwiki`：无模板残留
- `node scripts/seo-check.mjs --site gonefishingwiki`（本地）：ERROR 0 / WARN 8（既有）
- `pnpm install --frozen-lockfile && pnpm build`（gonefishingwiki）：exit 0；构建产物 `gone-fishing-beginner-guide.html` H1=1、9 张表、含「GONE Fishing Tips and Tricks: The Short List」、4 个锚点 id 命中
- 部署：`NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh deploy-wiki-site.sh gonefishingwiki` exit 0（`logs/deploy-log.jsonl` 记 `2026-12-25T03:16:43+0800 gonefishingwiki ok`；脚本报 alias → 未知，下方 dig + curl --resolve 复验）
- 线上复验（`dig +short @1.1.1.1 gonefishingwiki.vercel.app` = 216.198.79.67 + `curl --resolve`）：
  - `https://gonefishingwiki.vercel.app/guides/gone-fishing-beginner-guide` HTTP 200、H1=1、含新 H2 标题、9 张表、「gone fishing tips and tricks」命中 6 次、「day-one-follow-the-quota-not-the-map」锚点命中
  - `https://gonefishingwiki.vercel.app/sitemap.xml` HTTP 200，含 gone-fishing-beginner-guide
- `node scripts/seo-check.mjs --site gonefishingwiki --live --report logs/seo-fix-gonefishingwiki.md`：exit 0 / ERROR 0 / WARN 17（既有 canonical、长度、内链类）
- `node scripts/check-ad-slots.mjs gonefishingwiki --live`：exit 0（1/1 通过）
- 本轮为原页 add-section（无新增/删除 URL，无 301 需求）；非文字元素为 8 行结构化速查表；未改 `lib/seo-config.ts` / `lib/adsterzone-zones.ts`，未新建站点。

## 剩余队列

120 条中：1 条本轮处理（gonefishingwiki）；119 条本轮跳过（106 沿用前轮 + 13 本轮首次评估）；**0 条未处理**。
