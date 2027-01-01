# 扩充记录 — sephiriawiki（2027-01-01 反馈驱动轮）

> 任务：feedback-driven +1 guide
> 站点：`sephiriawiki`（Sephiria, TEAM HORAY, Steam appid 2436940）
> 准入：`node scripts/expansion-targets.mjs --verify sephiriawiki` → exit 0（PV30=1255 状态=加码）
> 结果：built — **1 新页** `artifact-drop-rates-wisdom-guide`

## 1. 选题依据（玩家反馈，全部来自真实 Steam 讨论帖）

**所选问题**：**「为什么 Sephiria 老是给重复/不对的 artifact —— 掉落率到底受什么影响」**。实际指的是：
- 开锁越多，item pool 越稀 → 想要的东西越难出（玩家原话："every time you unlock new items it thins out the item pool further"；"They dilute the item pool."）
- 有没有「banish」机制（答："not for now"）
- 重复 artifact 能不能叠（答：10 点 Wisdom 才会合并升级）
- Luck 到底管什么（答：稀有度上限提升，不影响想拿哪个 combo）
- Bond Artifact 为什么会在没跑的 combo 上掉（0.10.10 起「只激活一侧」也有可能掉）

**与现有 56 篇查重**：
- `combo-system-guide` 讲 combo 体系与 Fruit Skewer 怎么设（已覆盖技能设定），但**没有系统回答「为什么老是给同样的 / 怎么解决」**：不讲 adaptive drop-rate 系统的历史（0.7.23&24 首次加入、0.10.6→0.10.8 回滚）、不引用玩家讨论、不讲 Wisdom 10 叠重复、不讲 Luck 在掉落里的定位、不讲 Bond Artifact 0.10.10 只激活一侧的情况
- `stats-explained-guide` 只有 Luck「提升高稀有度掉率」一小节（引用 Reddit），不涉及 drop-rate 调整机制
- `talents-guide` 完全没提 Wisdom 的 10 点合并（只列了 Combat/Resilience/Utility 三棵树）
- 所以新开 `artifact-drop-rates-wisdom-guide`，与 `combo-system-guide` 互链并明确分工（combo 页讲 combo 体系，本页讲掉率与重复问题）

**素材**：17 条 sources = Official 10（Steam News API 全量 114 条公告，2024-06-10 → 2026-12-04 中逐条核对）+ Community 6（Steam General Discussions，逐帖抓全文并记录 OP/回复日期）+ Editorial 1。
- 官方关键引用：0.7.23&24（adaptive drop 实验性功能首次加入）、0.5.3（Luck 掉落加成界面显示）、0.8.3（Gambler miracle 改 Luck +7）、0.7.28（Bunnyville Guard Helmet 去掉 luck penalty）、0.1.26（Six-leaf Clover 改 Luck effect）、0.10.6（skewer 从 +50%/fruit 改 +25%，负数翻倍；Bond artifact 随 combo 数量增加频率）、0.10.8（容量 5→6，+25%→+50%，adaptive rate 25%，Bond 默认享受 adaptive rate、carrot 翻倍；Hard 20-30 层胜率 -3~4% 回滚）、0.10.10（只激活一侧 combo 时 Bond Artifact 掉率过高修复）、1.1.0 Beta（Magic Fountain 重做）。
- 社区线程：`Suggestion: Way to skew set drop probability`（OP 2025-04-17）、`Ability to "Banish" unlocked items`（OP 2025-06-07）、`Is there a way to stack multiple of same artifact?`（OP 2026-08-02）、`drop rate of Bond Artifacts`（OP 2026-09-09）、`Bond Artifact for unused combo`（OP 2026-03-16）、`Luck builds suggestions`（OP 2026-05-27）。
- 无编造数字：正文只引用官方公告中的百分比（+50% / −50% / 25% / 3–4%），未给任何自算掉率。

## 2. 新页

- 文件：`sephiriawiki/content/guides/artifact-drop-rates-wisdom-guide.md`
- title（56 字符）：`Sephiria Artifact Drop Rates: Why You Get the Same Items`
- description（159 字符）：`Why Sephiria keeps offering the same artifacts: the adaptive item drop system, the Fruit Skewer, Bond Artifact odds, Luck, and how 10 Wisdom merges duplicates.`
- 字数：lint 口径 1,597（800–1,600 区间、≥1,200）；首段 43 词
- H1：正文 1 个 markdown `#`；线上 `<h1` ×1
- 非文字元素：原创 SVG `public/images/artifact-drop-rates-wisdom-guide-flow.svg`（920×640，英文，`<title>`/`<desc>`，xmllint OK，0 CJK，6,578 bytes，线上 200 `image/svg+xml` 同字节）+ 1 张「Five levers」汇总表（表头 + 5 数据行）
- related（块状数组 7 个，均存在）：`combo-system-guide` / `stats-explained-guide` / `artifacts-guide` / `talents-guide` / `mystic-pot-guide` / `builds-guide` / `wishing-fountain-capacity-guide`
- 正文站内链接 3 个：`combo-system-guide` / `stats-explained-guide` / `mystic-pot-guide`
- `updated` / `date` = 2027-01-01；`version` = 1.1.5

## 3. 验证与部署

- `node scripts/lint-guides.mjs sephiriawiki --changed` → exit 0，0 ERROR / 0 WARN
- `node scripts/seo-check.mjs --site sephiriawiki --live --report logs/seo-fix-sephiriawiki.md` → exit 0，ERROR 0 / WARN 103（均为存量页 WARN，新页 0 条）
- `node scripts/check-ad-slots.mjs sephiriawiki --live` → exit 0
- `cd sephiriawiki && pnpm install && pnpm build` → 成功，路由表含 `/guides/artifact-drop-rates-wisdom-guide`
- 部署：`NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh ./deploy-wiki-site.sh sephiriawiki` → exit 0（两次：首部署 + 去掉 source 里 CJK 引文后的重部署）
- 线上验收（dig @1.1.1.1 + curl --resolve）：
  - `/guides/artifact-drop-rates-wisdom-guide` → HTTP 200，85,591 bytes，`<h1` ×1，CJK 0，可见广告容器 1
  - `/images/artifact-drop-rates-wisdom-guide-flow.svg` → HTTP 200，`image/svg+xml`，6,578 bytes，与本地同字节（`cmp` OK）
  - `/sitemap.xml` → HTTP 200，65 条 `<loc>`，含 slug 1 次
  - `/guides` → HTTP 200，含 slug
- 质量：`node scripts/check-site-residue.mjs sephiriawiki` → 无模板残留

## 4. QA quick

**QA: ✅ PASS**（1/1 页，0 阻断 / 0 警告）
- 引文逐字核对于 2027-01-01 抓取的 Steam News API（114 条）与 6 个 Steam 讨论帖 HTML；
- 无编造机制/数值：正文所有百分比均带官方公告出处；
- 无模板残留、无 CJK 正文、无占位符；related 块状数组 7 项全部命中既有 slug；
- 线上页面：HTTP 200 / H1=1 / 广告位 1 / SVG 200 / sitemap 收录。

## 5. 下一个候选（本轮未做）

- `Steam Deck hard mode tablet difficulty can't be adjusted`（社区帖）— 若后续有官方 patch 佐证再评估
- `Motion sickness issue`（上一轮已记，仍无官方源）
