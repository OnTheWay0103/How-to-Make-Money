# QA — shiftatmidnightwiki expansion (2026-12-07)

- Mode: quick (本轮变更)
- Scope: 1 site, 5 changed guides — beginner-guide, endings-guide, new-customers-guide, faq-content, all-doppelgangers-list
- Verdict: **✅ PASS** (0 阻断)

## 1. 内容审查

### 1.1 虚构检测
- 新增 Herbert 小节的所有事实均来自可核验来源，无编造：
  - `shiftatmidnight.wiki/guide/customers/`（Community，直接抓取）：Herbert = "Talking bear"；"Community reports he cannot be killed and does not trigger the Hunt if he runs off." → 写为 community-reported。
  - `checkpointguides.com`（Community，直接抓取）：Night 7 `Herbert | Doppelganger`。
  - `allthings.how`（Community，直接抓取）：Herbert 为 Night 7 doppelganger；"a well-mannered bear" 作为 obvious fake 示例。
  - `store.steampowered.com/app/3722330`（Official）：doppelganger / non-human 官方框架。
  - 对存在分歧的细节（某一方把 talking bear 归给别的顾客）标 `[Unconfirmed]`，未二选一当事实。
- 未新增任何数值、伤害、掉落、Boss/武器专名。

### 1.2 模板残留
- `node scripts/check-site-residue.mjs shiftatmidnightwiki` → exit 0，✓ 无模板残留。

### 1.3 内部一致性
- Herbert 与既有 "Is the Bear a Doppelganger?" H3 已对齐：两处均表述「Shift 7 的熊是 fake，社区名册称其为 Herbert」，无冲突。
- Shift 7 名单与 Story Walkthrough / Speedrun Guide 一致（Driver、Louisa Mari 1st、Herbert、Richard McCree + 熊）。

### 1.4 诚实标注
- 熊的 kill/hunt 行为标 community-reported；分歧的 tell 细节标 `[Unconfirmed]`。无中英混用、无机翻套话。

## 2. 基建检查

| 项 | 结果 |
|---|---|
| `pnpm build` | ✅ exit 0，87/87 页生成，Compiled successfully |
| 渲染 H1（5 页） | ✅ 均 = 1 |
| `seo-check.mjs --site --live --report` | ✅ exit 0，ERROR 0 / WARN 83（全部为存量 length/words/canonical，不阻塞） |
| `check-ad-slots.mjs` | ✅ exit 0 |
| 部署 | ✅ 新部署 `shiftatmidnightwiki-kfysm4amr-…`，deploy-log status=ok |
| 线上 200（5 URL） | ✅ 全部 200，新 title 已生效，Herbert 小节线上可见 |
| sitemap | ✅ 5 个 slug 均在 |
| 标题/描述唯一性 | ✅ 全站 74 页 0 重复 |

## 3. 结论
PASS。仅剩项目级存量 WARN（title/desc 超长、正文词数、静态页 canonical），按 2026-10-29 决定暂不处理，非本轮引入。
