# QA Report — shroomandgloomwiki (2026-11-25)

## 执行摘要

- 模式: quick
- 范围: 1 站 / 6 篇 guide + 3 个站级页面（home, faq, tier-list）
- 结果: **✅ PASS**（0 阻断 / 2 项非阻断待办）
- 审核依据: `.claude/skills/quality-assurance.md`；SEO 判定以 `scripts/seo-check.mjs` 为准

## 基建检查

| 项目 | 结果 | 证据 |
|---|---|---|
| Build | ✅ | `pnpm build` exit 0；`✓ Compiled successfully`；19 个静态页含 6 篇 guide |
| Lint guides | ✅ | `node scripts/lint-guides.mjs shroomandgloomwiki` → 0 ERROR / 0 WARN |
| SEO 本地 | ✅ | `node scripts/seo-check.mjs --site shroomandgloomwiki` → ERROR 0 / WARN 1（canonical 已知缺口） |
| SEO 线上 | ✅ | `node scripts/seo-check.mjs --site shroomandgloomwiki --live --report logs/seo-fix-shroomandgloomwiki-2026-11-25.md` → ERROR 0 / WARN 12 |
| 部署 | ✅ | `https://shroomandgloomwiki.vercel.app/` HTTP 200；`vercel inspect` 显示 production / Ready，alias 指向本次 `dpl_AwsNfNf9y2EVHbEmYpWoWGkSaTt4` |
| Sitemap | ✅ | 14 条 URL，含全部 6 篇 guide；`/sitemap.xml` HTTP 200 |
| 页面模板残留 | ✅ | 两个 grep（A 组游戏名 / B·C 组模板描述与发行商）均无命中 |
| GA4 | ✅ | `lib/seo-config.ts` → `G-48J7Y5NVTH`（非占位符） |
| GSC 验证文件 | ✅ | `public/google12f8715471cef7b7.html` 存在 |
| Dashboard 注册 | ✅ | `node scripts/check-dashboard-registry.mjs --site shroomandgloomwiki` → exit 0 |
| 广告位 | 🟡 | `check-ad-slots` 失败：`lib/adsterra-zones.ts` 两个 zone 均无广告 ID（结构性挂载均通过） |
| ads.txt | ⚪ | 404；AdSense 已暂停，Adsterra 不使用 ads.txt，新站无此文件属预期（存量站的 ads.txt 是 `pub-` AdSense 遗留） |

## 发现清单

| # | 严重度 | 站点 | 文件 | 问题类型 | 描述 | 建议操作 |
|---|---|---|---|---|---|---|
| 1 | 🟡 P1 | shroomandgloomwiki | `lib/adsterra-zones.ts` | 配置缺口 | 两个广告 zone 为空，线上无广告容器（实测 `container-` 计数 0）。文件为 `adsterra-sync.mjs` 自动生成，禁止手改 | 人工在飞书「站点台账(人工)」填两列广告位 → 20:00 `sync-ledger-manual` 回填并部署 |
| 2 | 🟢 P3 | shroomandgloomwiki | `/`、`/guides`、`/faq` | SEO WARN | 静态页 title/description 长度偏离 40–60 / 140–160，且无 canonical。2026-10-29 已决定暂不处理 | 不修，按战略口径保留 |

### 线上 SEO WARN 明细（共 12 条，均非阻断）

- `L-TITLE-LEN` ×5：`/` 21 字符、`/guides` 34、`/faq` 75、另 2 条（tier-list 等）
- `L-CANONICAL` ×4：静态页无 rel=canonical（已知缺口）
- `L-DESC-LEN` ×2：`/` 与 `/guides` 的 description 136 字符
- `S-CANONICAL-STATIC` ×1：canonical 只在攻略页生成

以上均为项目明确“暂不处理”的 WARN，不列入缺陷。

## 内容审查

### 虚构检测（游戏专有名词）

| 名词 | 验证方式 | 判定 |
|---|---|---|
| Paperboy / Janitor / Lunchlady / Activist / Concerned Parent | 官方 Steam 发布日志（2026-09-10）逐字名单 | ✅ 官方 |
| Forgotten Path / The Facility / P3 | 官方发布日志 + 2026-10-30 路线图 | ✅ 官方 |
| Foresight card | 官方发布日志：“base Foresight card that changes how they play” | ✅ 官方 |
| Gloom Worm | 官方 0.6.60 补丁（美术重做） | ✅ 官方 |
| Gunkworm / Megashroom / Lekker Limbs / Whatever Man | 仅社区成就/任务页 + Steam 成就名 | 🟡 已在正文标 [Community]，未当官方事实 |
| Shivering Horror / Creeping Horror / Bloat Shroom / Mechamuck | 官方 0.6.39 / 0.6.41 补丁 | ✅ 官方 |
| Soup Pot / Nutrient Fabricator / Workbench / Grimoire / Stray dog | 官方 0.6.39 / 0.6.41 / 0.6.60 补丁 | ✅ 官方 |
| Hot Poker / Clunker / Cover Fire / Cell Overdrive / Scavenger Blade / Vicarious Mace / Parental Instinct / Hysterical Strength / Mama Bear | 仅社区构筑页 | 🟡 正文均标 [Community] |
| Gloom Levels / The Lab Tech / Deeper Underground / Infestation | 官方 2026-10-30 路线图 | ✅ 官方 |

结论：未发现把社区内容写成官方事实的情况；无 PvP / 联机 / DLC / Season Pass / New Game+ 等虚构系统。多人问题明确写为 Single-player（Steam categories）。

### 诚实标注

- 6 篇均有 `[Official]` / `[Community]` / `[Unconfirmed]` 行内标注与 `sources` 块。
- 不可核实项已标 [Unconfirmed]：主机版、Game Pass、Demo 存档继承、1.0 是否清档、Activist 具体 kit、Boss 完整名单与血量。
- 未发现机翻痕迹或 “In the world of…” 类 AI 套话。

### 一致性

| 检查项 | 结果 |
|---|---|
| 价格 | 全站统一 $14.99（¥59 仅出现一次并注明区域） |
| EA 日期 | 全站统一 2026-09-10 |
| 成就数 | 全站统一 14 |
| EA 时长 | 全站统一 12–24 个月 |
| Steam Deck | 全站统一 Playable（并说明非 Verified） |
| 角色名拼写 | Lunchlady 为主；引用社区 “Lunch Lady” 时未混用为官方名 |
| Gloom Levels 状态 | 全站统一“已公布未上线，截至 0.6.74” |
| 内链 | 6 篇全部内链存在；无指向不存在 slug 的链接（脚本校验 0 条坏链） |

### 与二手资料的差异（已按官方修正）

搜索摘要曾称 Steam Deck “Unsupported”。实测 Deck 兼容 API `resolved_category: 2` = Playable，本站按 API 写。搜索摘要另有一处把 EA 发售写成 2025，已按 Steam 官方 2026-09-10 写。

## 结论

- **QA 结果: ✅ PASS (6/6 篇)**，无阻断项。
- 唯一影响收入的事项是广告位未配置，属人工飞书回填，不属内容缺陷。
- 静态页 title/description 长度与 canonical 为项目既定暂缓项，不作为缺陷上报。
