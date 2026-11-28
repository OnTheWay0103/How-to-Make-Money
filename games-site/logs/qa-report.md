## QA Report — 2026-11-28

### 执行摘要
- 模式: quick
- 范围: 1 站（spiritcrossingwiki）/ 6 篇新增 guide + `/faq` + `/tier-list`
- 结果: ✅ 内容 PASS（0 阻断 / 0 内容警告）；⚠️ 1 项人工待办（Adsterra 广告位代码未填）

### 变更清单

| 页面 | 页型 | lint 词数 | 来源 |
|---|---|---:|---|
| beginner-guide | beginner | 2,020 | Official 5 / Editorial 1 |
| money-guide | boss-or-mechanic（经济系统） | 2,070 | Official 4 / Editorial 1 |
| multiplayer-guide | boss-or-mechanic（社交系统） | 1,691 | Official 4 / Editorial 1 |
| customization-guide | boss-or-mechanic（外观系统） | 1,677 | Official 5 / Editorial 1 |
| fluffalo-fishing-guide | boss-or-mechanic（钓鱼系统） | 1,642 | Official 5 / Editorial 1 |
| platforms-price-faq | faq | 1,645 | Official 6 / Editorial 1 |

合计 10,745 词（lint 口径），每篇 ≥1,200；总词数 ≥8,000。

### 内容审核

| 项 | 结果 |
|---|---|
| 虚构检测 | ✅ 通过。开发商/发行商 Spry Fox、发售 2026-11-16、$29.99、平台 PC/Switch/Switch 2/iOS、527 条评测 Very Positive、灵体报酬 50/200/750、Tiny Scrap 15、锦标赛上限、礼物上限 125,000 均可在 Steam 商店页或官方公告逐条复核 |
| 专名核验 | ✅ 所有 NPC/地点名（Amano、Candlewic、Hardtack、Kasu、Marj、Nibbit、Roomie、Tanice、Maya、Joule、Rudi、Taylor、Stylesmith、Pascale、Dusty、Mr. Kit、Lars；Entry Lands、Village、Wilderness、Waystation、Crosslands）均出自官方 15.3/15.4/16.0 公告，无自造名 |
| 诚实标注 | ✅ 改名、改脸/体型、染发、个人 Fluffalo 坐骑、鱼饵、完整鱼表、iOS 价格、Steam Deck 等级均标 `[Unconfirmed]`，未写成事实 |
| 内部一致性 | ✅ 价格 $29.99 / ¥68、发售日、平台列表、Tiny Scrap 15、灵体 50/200/750 在 6 页与 FAQ 中一致 |
| 模板残留 | ✅ `check-site-residue.mjs` exit 0；无他站游戏名、无 `{{PLACEHOLDER}}` |
| AI 套话/占位 | ✅ 无 "In the world of" / "Whether you're a" 类模板句；无空页 |
| 中文泄漏 | ✅ 正文与 metadata 无中文；仅组件注释保留中文（不渲染） |
| 页面矩阵 | ✅ `keyword-results/spiritcrossing-matrix.md` 6 行 P0 全部有落地页，P0 覆盖率 100% |
| 素材双源 | ✅ `keyword-results/spiritcrossing-sources.md` 每页 ≥2 源且 ≥1 Official，URL + 抓取日期齐全 |

### 基建检查

| 站点 | Build | Deploy | 首页 | Guide | Sitemap | GA4 | GSC 文件 | Dashboard |
|------|:--:|:--:|:--:|:--:|:--:|:--:|:--:|:--:|
| spiritcrossingwiki | ✅ | ✅ | 200 | 200 | 14 loc | G-G18M96ZJ4Z | ✅ | ✅ |

### SEO 合规

```
node scripts/seo-check.mjs --site spiritcrossingwiki --live --report logs/seo-fix-spiritcrossingwiki.md
→ ERROR 0 / WARN 11，exit 0
```

WARN 全部为已决定暂不处理项：canonical（静态页已知缺口）、title/description 长度、`/guides` description 135 字符。无结构层 ERROR。

### 广告位

```
node scripts/check-ad-slots.mjs spiritcrossingwiki
→ FAIL：zone global/SocialBar 无广告 ID；zone guide/NativeBanner 无广告 ID
```

原因与处理：新站 Adsterra 代码尚未填入飞书「站点台账(人工)」。`adsterra-sync.mjs --site spiritcrossingwiki` dry-run 返回「台账里没有填广告位代码」。按项目规则，广告位是人工任务，建站 Agent MUST NOT 手改 `lib/adsterra-zones.ts`；因此本项记为**人工待办**，不是内容缺陷。渲染层结构（layout global + PageAdBanner + GuideLayout）由模板继承，未改动。

### 结论

✅ 内容与基建 PASS，可提交。⚠️ 人工待办：在飞书人工表填 `spiritcrossingwiki` 的两个 Adsterra 广告位代码，20:00 回填脚本会注入并部署；回填后重跑 `check-ad-slots.mjs --live` 应 exit 0。
