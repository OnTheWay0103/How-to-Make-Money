# QA quick — winxclubmoonlightquestwiki（2026-12-18 建站验收）

> 审查范围：新站全部 8 篇 `content/guides/*.md` + `/faq` + `/tier-list` + 基建（build / deploy / GA4 / dashboard / SEO / ad-slot）
> 审查方式：机械检查（lint-guides / seo-check / residue / keyword-coverage / live curl）+ 人工事实核验（对照官方 Steam News 9 条公告、Steam IStoreBrowseService、社区/媒体源）

## 结论

**QA 结果：✅ PASS（8/8 篇上线，0 🔴 阻断，0 P0/P1 内容问题）**

遗留运营项：广告位 zone 待人工在飞书人工台账填写（不是代码缺陷，按红线不可代改 `lib/adsterra-zones.ts`）；GSC 属性待人工验证；静态页 title/canonical/description 长度 WARN 按既有政策不追；模板图标 `public/icon.png` 待人工替换。

## 1. 内容审查

### 1.1 虚构/编造检测

- 全部事实均来自：Steam 官方接口（IStoreBrowseService / News API 9 条公告）、官方预告与公告原文、2UpSkill/RedReactions/PSNProfiles 等标注为 Media/Community 的源。
- 未出现虚构兑换码（明确回答「无兑换码」，cloud tower / abandoned room code 标 `[Unconfirmed]`，未编造答案）。
- 未声称游戏有在线联机/跨平台/实体版/Game Pass/Steam Deck 认证；均按官方与媒体口径回答并标 `[Unconfirmed]`。
- 数值均带口径：$39.99、531 评测 55% Mixed、11-29 22:55 UTC vs 11-30 全球发售、26 语言、5 种全语音、32 挑战/4 模式/24 角色（官方）+ 奖杯摘要标 Community。
- 角色/技能/Boss 名称只在官方接口/公告/社区 Fandom 摘要中出现；未点名官方未公布的 24 名完整名单，明确写 [Unconfirmed]。

### 1.2 模板残留检测

- `node scripts/check-site-residue.mjs winxclubmoonlightquestwiki` → exit 0（✓ 无模板残留）
- 手工 grep `codes` → 仅 `/faq` 与 `story-walkthrough` 的诚实回答（无兑换码）；无 "Winx Club - Moonlight Quest codes" 关键词残留（已从 `lib/metadata.ts` 删除）
- 无 `ca-pub` AdSense 注入

### 1.3 规格

| 检查 | 结果 |
|---|---|
| 8 篇 ≥1,200 词（实测 1,224–1,441，总 10,462） | ✅ |
| title 40–60 / description 140–160 | ✅ 全部通过（57–58 / 149–159） |
| 正文 markdown H1 = 1 | ✅ 8/8 |
| 首段 40–60 词 | ✅ 47–57 |
| 每篇 ≥1 个非文字元素（≥5 行有列头表） | ✅ 每篇 2–8 表 |
| 每篇 ≥3 条站内攻略链接 | ✅ 4–6 |
| sources 含 Official 级、≥2 独立源 | ✅ 每篇 3–6 条（Official + Community/Media） |
| related 块状数组 | ✅ |
| lint-guides | ✅ 0 ERROR / 0 WARN |
| keyword-coverage P0 | ✅ 8/8 100% |

## 2. 基建审查

| 项 | 结果 |
|---|---|
| `pnpm build` | ✅ exit 0，21/21 静态页生成，8 篇 guide SSG 全部生成 |
| 部署 | ✅ `deploy-wiki-site.sh` exit 0；生产域名 HTTP 200 |
| 线上页面 | ✅ 13 个 URL 全部 200 / H1=1 / GA4 `G-YSGC69H4BE` |
| sitemap | ✅ 16 个 `<loc>`（8 篇 guide + 8 核心页） |
| robots | ✅ Allow: / + Sitemap 正确 |
| GSC 文件 | ✅ `public/google12f8715471cef7b7.html` 在位 |
| SEO live check | ✅ exit 0，ERROR 0 / WARN 10（canonical/长度已知不追） |
| Dashboard 注册 | ✅ `check-dashboard-registry.mjs` exit 0 |
| GA4 | ✅ 自动建属性 G-YSGC69H4BE / property 570944780；飞书人工表已补站点+GA4 两列 |
| Adsterra 广告位 | ❌ 待人工填飞书（zone 空 → check-ad-slots exit 1，非渲染层缺陷） |
| check-new-sites | 新站 D+0：GA4 有、看板有、GSC 文件有；广告位两位待人工 |

## 3. 遗留与交接

1. 飞书「站点台账(人工)2026-12」→ `winxclubmoonlightquestwiki` 行填两个 Adsterra 代码（global 14 / guide 21）。
2. GSC 建属性 + 验证（`gsc-submit-sitemaps.mjs` 自动补提交）。
3. 后续扩充：生命周期判 **长期候选**（本地多人 + 发售 2 周 3 补丁 + 系列续作），D+30 复核 GSC 收录与 PV；PV30 > 1000 才进自动扩充名单。
4. 每轮补页/更新页须保留 ≥1 非文字元素（原创 SVG 或 ≥5 行数据表）。
