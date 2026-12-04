# QA Report — monomoonwiki — 2026-12-04

## 执行摘要

- 模式: quick（本轮新建站全量 7 篇）
- 范围: 1 站 / 7 篇 guide + 4 个站级页（/, /faq, /tier-list, /guides）
- 结果: **✅ PASS（0 阻断 / 1 警告）**
- 警告: 广告位未配置（Adsterra zones 为空），属人工飞书配置缺口，不影响内容与上线

## 内容审查

### 虚构检测

| 检查项 | 结果 | 说明 |
|---|---|---|
| 战斗/Boss/职业/武器数值 | ✅ 未编造 | 全站明确写「无战斗、无职业、无武器分层」；未出现 Boss 名或数值 |
| 多平台结论 | ✅ 有据 | PC/Steam only；Switch/PS5/Xbox 写 "not announced as of 2026-12-04" |
| 价格/发售日/开发商 | ✅ 与官方一致 | $11.99 / 2026-11-11 / Gentle Giant（Steam appdetails + Gamespress） |
| 谜题答案 | ✅ 标注社区来源 | 红神殿 9 码、电梯 79、金羽毛坐标均在正文与 sources 标 `[Community]` |
| 冲突处理 | ✅ 明示 | 红神殿入口 (15,08) vs (16,08) 差异、Puzzle 9 码 9374 的单源风险均写入正文 |
| 不可核实项 | ✅ 不编造 | DLC 内容、具体成就触发、部分坐标写 "not confirmed / community-sourced" |

### 来源与诚实标注

- 每篇 sources ≥2 独立来源且 ≥1 官方；映射见 `keyword-results/monomoon-sources.md`。
- 官方源：Steam appdetails、Steam 商店页、Gamespress 官方新闻稿、Steam 1.0.08 公告。
- 社区源：gamesomg、yekpeak、ninewiki、guidexon、warpnav、ggguides、9to5gaming、grindnstrat、Screen Hype、SteamDeckHQ、Steam Index。
- 中文/机翻痕迹：未发现；正文全英文，[Community] 标注为英文。

### 内部一致性

| 项 | 结果 |
|---|---|
| 发售日 / 价格 / 平台 | ✅ 7 页一致（2026-11-11 / $11.99 / PC-Steam） |
| 无战斗 / 无多人 / 无工坊 | ✅ 一致 |
| 电梯楼层码 16/13/7/2 与 79 顺序 | ✅ elevator 页与 FAQ/其他页一致 |
| 红神殿 9 码 | ✅ 红神殿页与 elevator/golden 引用一致（503/12/616/5297/357/64/523/097/9374） |
| 金羽毛 5 个坐标 | ✅ 与 map 页一致（13,02 / 14,02 / 16,14 / 16,17 / 10,17），并标注社区源 |

## 基建检查

| 项 | 结果 | 证据 |
|---|---|---|
| Build | ✅ | `pnpm build` exit 0；20 个静态页；7 条 `content/guides/*.md` 全部 `●` 预渲染 |
| Deploy | ✅ | `deploy-wiki-site.sh monomoonwiki` 成功；`vercel inspect` 显示生产 alias `https://monomoonwiki.vercel.app` 指向本次部署 `monomoonwiki-icxem3ch9-zhaoq0103s-projects.vercel.app`（id dpl_5nSR62e2vcv4HtjWBqUedXrdXqyo，Ready） |
| 线上可达 | ✅ | `/`、`/guides/beginner-guide`、`/guides/red-temple-puzzle-solutions`、`/guides/faq`、`/tier-list` 全部 HTTP 200；每页 h1 = 1；正文词数 1,030–4,610 |
| SEO（live） | ✅ | `seo-check.mjs --site monomoonwiki --live` exit 0；ERROR 0 / WARN 12（title/desc 长度、静态页 canonical，按 2026-10-29 决定暂不处理） |
| sitemap | ✅ | 15 条 `<loc>`（8 静态 + 7 攻略），与内容文件数一致 |
| robots | ✅ | `Allow: /` + 正确的 `Sitemap:` origin |
| 软 404 | ✅ | 不存在的攻略路径返回 404 |
| GSC 验证文件 | ✅ | `/google12f8715471cef7b7.html` 线上 200 |
| GA4 | ✅ | `lib/seo-config.ts` = `G-R2VWQVZEYH`（非空、非占位符） |
| Dashboard 注册 | ✅ | `check-dashboard-registry.mjs --site monomoonwiki` exit 0 |
| 模板残留 | ✅ | `check-site-residue.mjs` 无残留；跨游戏名 grep 0 命中 |
| 广告位 | ⚠️ | `check-ad-slots.mjs --live` exit 1：`global/SocialBar` 与 `guide/NativeBanner` 无广告 ID（zones 为空）；需人工在飞书「站点台账(人工)」填两列后 20:00 回填脚本注入 |

## 发现清单

| # | 严重度 | 文件/位置 | 问题 | 建议 |
|---|---|---|---|---|
| 1 | 🟡 | `lib/adsterra-zones.ts` | 两个 Adsterra zone 为空，`check-ad-slots --live` exit 1；`ads.txt` 404 | 人工在飞书「站点台账(人工)」填广告位代码；不代填、不编 ID。回填后重跑 `check-ad-slots.mjs --live` |
| 2 | 🟢 | `content/guides/beginner-guide.md` | 正文 1,657 词，略超 lint 建议 800–1600（WARN，不阻断） | 可选：下轮压缩约 60 词；不影响规范 ≥1,200 |
| 3 | 🟢 | 静态页 metadata | `/`、`/guides`、`/faq`、`/tier-list` title/description 长度与 canonical 为已知缺口 | 按 2026-10-29 决定暂不处理 |

## 结论

**QA 判定：✅ PASS（0 阻断）。**

内容层没有编造 Boss/职业/武器/多人/工坊；所有谜题答案与坐标均标社区来源并注明冲突；官方事实与 Steam/Gamespress 一致。基建 build、deploy、alias、SEO live、sitemap、robots、404、GA4、Dashboard 全部通过。

唯一上线后待办是**广告位人工配置**：飞书「站点台账(人工)」的 `广告位1-global` / `广告位2-guide` 两列填好后，由 20:00 回填脚本调 `adsterra-sync.mjs` 写入 `lib/adsterra-zones.ts` 并自动部署；在此之前 `check-ad-slots --live` 会保持失败，属预期状态。
