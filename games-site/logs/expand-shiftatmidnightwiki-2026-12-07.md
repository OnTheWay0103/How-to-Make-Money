# Expansion — shiftatmidnightwiki (2026-12-07)

- 站点：**Shift At Midnight Wiki** — `shiftatmidnightwiki/` — https://shiftatmidnightwiki.vercel.app
- 模式：内容扩充（站点已有 74 篇攻略，饱和；不做新增页，做弱页 CTR 修复 + 缺节补齐）
- 反馈源：`keyword-results/shiftatmidnight-gsc-gaps.md`、`keyword-results/shiftatmidnight-weak-pages.md`（真实 GSC 数据，窗口 2026-11-07 → 2026-12-04）
- 结论依据：gap 报告「该写页 = 0」（13 条缺口全是导航/主播/观察词），故**不新建页**。

## A. 弱页 title/description 修复（4 页）

判定口径来自弱页报告：页面 CTR < 同桶中位数 × 0.5 → 改 title/description。全部 4 页修复后落在 title 40–60 / description 140–160，全站无重复。

| 页面 | GSC 证据（曝光 / CTR / 倍数 / 参考 query） | 旧 title → 新 title | 旧 description → 新 description |
|---|---|---|---|
| `/guides/beginner-guide` | 2031 / 0.44% / 0.35 / "how to play shift at midnight" | "Shift At Midnight Beginner Guide: How to Survive Your First Shift" → **"How to Play Shift At Midnight: Beginner's Guide to Night 1"** (58) | "Complete beginner guide… doppelganger encounters." → **"Learn how to play Shift At Midnight: controls, the register, ID checks, the NET Database, stocking, doppelganger tells, and how to survive your first shift."** (156) |
| `/guides/endings-guide` | 1827 / 0.49% / 0.39 / "final warning the never ending shift" | "Shift At Midnight Endings Guide: How to Get the True Ending" → **"Shift At Midnight Endings: True Ending & All 3 Outcomes"** (55) | "How to get the True Ending… ending achievements." → **"How to get the True Ending in Shift At Midnight: the $250 personal-cash rule, when to call Clyde, and what causes the Grave Decision and Empty Home endings."** (156) |
| `/guides/new-customers-guide` | 601 / 0.50% / 0.40 / "troy howes shift at midnight" | "Shift At Midnight New Customers: 45 Added NPCs & Tells" → **"Shift At Midnight New Customers: 45 NPCs & Their Tells"** (54) | "Shift At Midnight added 45 customers… what is unconfirmed." → **"All 45 customers added to Shift At Midnight after launch, the tell that exposes each doppelganger, and the names still unconfirmed as of the Sep 1 update."** (154) |
| `/guides/faq-content` | 411 / 0.00% / 0.00 / "shift at midnight title" | "Shift At Midnight FAQ: Common Questions Answered" → **"Shift At Midnight FAQ: Price, Co-op, Endings & More Answered"** (60) | "Frequently asked questions… Xbox Game Pass, and more." → **"Answers to the most common Shift At Midnight questions: price, platforms, co-op and crossplay, Game Pass, endings, Endless Mode, and system requirements."** (153) |

说明：本项目模板用 `frontmatter.title` 同时渲染 `<title>` 与页面唯一 H1（`components/GuideLayout.tsx` L39 + `lib/metadata.ts`）。因此改 title 会同步更新 H1 文案；每页仍**有且仅有 1 个 H1**（已线上复核 = 1）。未改框架/配置。

## B. 缺节补齐（1 节，最高曝光的缺口）

**落点页**：`shiftatmidnightwiki/content/guides/all-doppelgangers-list.md`
**query 证据**：gap 报告 `shift at midnight herbert`（40 曝光，rank 8.1）、`herbert shift at midnight`（39，8.0）；GSC 原始数据另有 `herbert the bear`、`is herbert the bear a doppelganger`。该页此前只把 Herbert 列在 Shift 7 表格里，没有专门小节。

**新增内容**：H2 **"Herbert the Bear: Is Herbert a Doppelganger?"** + 两个 H3（社区共识 / 处理方式）。要点：
- Herbert 是 Shift 7 的 doppelganger，即社区名册里的「会说话的熊（talking bear）」；把既有表格里的 "the bear is also fake" 与该名册对齐。
- 熊「cannot be killed / does not trigger the Hunt if he runs off」→ 明确标 community-reported。
- tell 细节存在分歧 → 标 `[Unconfirmed]`，不二选一。
- 反向链接到 Doppelganger Guide / Dentist Guide / Story Walkthrough。

**配套修改**：`### Is the Bear a Doppelganger?` 首句改为指向 Herbert 小节，避免同页自噬；frontmatter `version 1.0→1.1`、`updated 2026-11-04→2026-12-07`、补 3 个 Herbert 相关 keywords、新增 `sources` 块。未改 title/description（该页 TDH 有排名，按 seo 技能「已获排名的页不动 TDH」，只新增正文小节）。

### 使用的来源（写入 frontmatter `sources`）
- **Official** — Steam store page (app 3722330)：doppelganger / non-human 官方框架（未点名 Herbert/熊）。
- **Community** — `shiftatmidnight.wiki/guide/customers/`（2026-12-07 抓取）：Herbert = "Talking bear"；"cannot be killed… does not trigger the Hunt if he runs off"。
- **Community** — `checkpointguides.com/shift-at-midnight-all-doppelgangers-night-list/`（2026-12-07 抓取）：Night 7 `Herbert | Doppelganger`。
- **Community** — `allthings.how/shift-at-midnight-every-doppelganger-across-all-12-nights/`（2026-12-07 抓取）：Herbert 为 Night 7 doppelganger；"a well-mannered bear" 作为 obvious fake。

## C. 未新建页
gap 报告已判「该写页 = 0」；A/B 过程中未发现值得独立成页的非自噬缺口，故不新建页。

## 验证结果
1. **build**：`pnpm build` → exit 0，✓ Compiled successfully，87/87 静态页生成。
2. **SEO**：`node scripts/seo-check.mjs --site shiftatmidnightwiki --live --report logs/seo-fix-shiftatmidnightwiki.md` → **exit 0，ERROR 0 / WARN 83**（WARN 全为存量 length/words/canonical，非本轮引入；已按 2026-10-29 决定不处理存量）。
3. **广告位**：`node scripts/check-ad-slots.mjs shiftatmidnightwiki` → **exit 0**（1 站通过）。
4. **部署**：`NODE_OPTIONS="--require /tmp/vercel-dns-preload.cjs" ./deploy-wiki-site.sh shiftatmidnightwiki`（api.vercel.com 本机 DNS 污染 workaround）。新部署 `shiftatmidnightwiki-kfysm4amr-zhaoq0103s-projects.vercel.app`；`logs/deploy-log.jsonl` status=ok。`vercel inspect` 取别名 3 次失败（已知本机问题），改用直连 HTTP 验证线上内容。
5. **线上 200**（`dig @1.1.1.1 +short` 取 IP=216.198.79.3，`curl --resolve`）：
   - `/guides/beginner-guide` → **200**，H1=1，新 title 生效
   - `/guides/endings-guide` → **200**，H1=1，新 title 生效
   - `/guides/new-customers-guide` → **200**，H1=1，新 title 生效
   - `/guides/faq-content` → **200**，H1=1，新 title 生效
   - `/guides/all-doppelgangers-list` → **200**，H1=1，Herbert H2 小节线上可见，5 slug 均在 sitemap。

## QA
quick 模式 **✅ PASS（0 阻断）**。详见 `logs/qa-expand-shiftatmidnightwiki-2026-12-07.md`。

## 改动文件
- `shiftatmidnightwiki/content/guides/beginner-guide.md`
- `shiftatmidnightwiki/content/guides/endings-guide.md`
- `shiftatmidnightwiki/content/guides/new-customers-guide.md`
- `shiftatmidnightwiki/content/guides/faq-content.md`
- `shiftatmidnightwiki/content/guides/all-doppelgangers-list.md`
- `logs/seo-fix-shiftatmidnightwiki.md`（seo-check 生成/刷新）
- `logs/deploy-log.jsonl`（部署追加）

## 未提交
按指令未 git commit；工作树已一致且已部署上线，待主 Agent 提交。
