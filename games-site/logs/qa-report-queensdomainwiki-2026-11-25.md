# QA Report — 2026-11-25

站点：`queensdomainwiki`（https://queensdomainwiki.vercel.app）
模式：quick（本轮新建站全量）
范围：1 站 / 6 篇 guide / 4 个站级页面（`/`、`/faq`、`/tier-list`、`/guides`）

## 执行摘要

- 结果：✅ **PASS**（0 阻断 / 1 项人工待办 / SEO WARN 均为已知口径偏差）
- 内容：6 篇 guide 全部有来源、无中文残留、无他站游戏名、无未标注的编造名词
- 基建：Build ✅ / Deploy ✅ / Sitemap ✅（14 条）/ GA4 ✅ / GSC 验证文件 ✅ / Dashboard ✅
- 广告位：❌ 未配置（Adsterra zones 为空，属人工填飞书后的自动回填，非建站可修）

## 发现清单

| # | 严重度 | 文件 | 问题类型 | 描述 | 建议操作 |
|---|---|---|---|---|---|
| 1 | 🟡 | `lib/adsterra-zones.ts` | 配置缺口 | 两个 zone 为空，`check-ad-slots.mjs` exit 1；线上 Adsterra container 数 = 0 | 人工在飞书「站点台账(人工)」填 `广告位1/2` 代码，20:00 `sync-ledger-manual.mjs` 回填并部署 |
| 2 | 🟢 | 全站 | SEO WARN | `/faq`、`/tier-list`、guide 页 title 因模板追加 `· Queen's Domain Wiki` 超过 60 字符；description 因 HTML 实体计数偏长 | 按 2026-10-29 决定，canonical 与长度 WARN 暂不处理；不计缺陷 |
| 3 | 🟢 | 全站 | 无 canonical | 静态页无 rel=canonical（`lib/metadata.ts` 已知缺口） | 同上，已知缺口，暂不处理 |

## 内容审查（6 篇）

| 文件 | 词数 | 来源 | H1 | 虚构检测 | 一致性 |
|---|---:|---:|---:|---|---|
| beginner-guide.md | 1,480 | 4（1 Official） | 1 | ✅ | ✅ |
| weapons-and-evolutions.md | 1,397 | 4（1 Official） | 1 | ✅ | ✅ |
| all-bosses.md | 1,594 | 5（1 Official） | 1 | ✅ | ✅ |
| tower-of-knowledge-walkthrough.md | 1,600 | 5（1 Official） | 1 | ✅ | ✅ |
| map-and-treasure-rooms.md | 1,596 | 5（1 Official） | 1 | ✅ | ✅ |
| endings-and-achievements.md | 1,402 | 5（1 Official） | 1 | ✅ | ✅ |
| **合计** | **9,069** | — | — | — | — |

### 虚构检测

抽查并逐一回源的游戏专有名词：Shrine Guardian、Dagoom the Sea King、The Necronomicon、Skeletal Executioner、Manticore、Poenir & Duenir、Obetda、Ubhaer、Queen Siraatsu、Soul of Sipeha、Holy Sword Endu、True Holy Sword Akunra、Okbujo's Judgement、Memento Mirror、Strange Silver Etched Skulls、Crystal Monument、Power Meter、Azure Torch、Gargoyle Arbelists、Candle Crawler、Tourmaline Eye Charm、Orbewa Egg、Knowledge Keeper Wourha、Mechanical Lance、Wodaso's Embrace、Wind Rapier、Occult Knives/Spear、Rusted Greatsword / Great Morning Star / Leaf Blade、Pandora Blade、Cestus、Splash Hammer、Vampiric Scimitar、Blood Moon、Throwing Dagger / Occult Knife / Paralytic Needle / Piercing Needle / Chakram / Strange Stone Block / Throwing Axe、Blood/Velvet/Jade Key Stone、Dark Triangular Slate、Trident Keys、Lenses、Mask of Second Sight、Flying Mushroom Fossil。

- 全部能在 `keyword-results/queensdomain-sources.md` 记录的一手/二手来源中找到对应条目。
- 高不确定项已显式标注：两个 Boss 房间位置 `[Unconfirmed]`、Demo 进度继承 `[Unconfirmed]`、boss HP 标注「社区报告」、结局条件标注「开发者未公布」。
- **主动剔除**：`Data Modules`（10 个）在官方页与全部已查攻略站均无对应条目，未写进正文；`queen's domain beyond` 指向不明，未写；`character creation` 与固定主角冲突，改在 BEGINNER 页说明而非单独建页。
- 未发现「单机游戏声称联机」「编造 DLC/New Game+」类历史高频虚构。

### 一致性

- 第一 Boss：弱 Impact、掉 Stone Duck Figurine、给 Endu + Wind Dash —— beginner / bosses / weapons 三页一致。
- 武器成长：命中给经验、每级 +3%、10 级 +30% 并进化、3 近战 + 3 投掷 —— weapons / beginner / tower 一致。
- 存档：无自动存档、Crystal Monument 手动存档、死亡回上次存档、休息刷怪 —— beginner / map / tower 一致。
- 宝库：5 个（2 Blood / 2 Velvet / 1 Jade）、Blood Key Stone 24 Ancient Coins、钥匙链 —— map / tower / endings 一致。
- 结局：4 个、由击杀 Queen Siraatsu 的武器决定、可同一存档完成、顺序 1→2→3→4 —— endings / bosses / weapons 一致。
- 唯一记录在案的来源冲突：Rusted 宝库武器的「10 级进化名」两站写法不同；正文只写「10 级进化 + 商店解锁同系武器」，未把具体进化名当事实。

### 诚实标注与文风

- 英文站，无中文标记；`[Unconfirmed]` 共 3 处（两个 Boss 房间、Demo 继承）。
- 无 TODO/FIXME/lorem ipsum；无「In the world of…」「Whether you're a…」套话。
- 首段均为 40–60 词直答（实测 50–60）。

## 模板残留

```
node scripts/check-site-residue.mjs queensdomainwiki   → exit 0
grep -rn "SpiritVale|Witchspire|mistfall|aincrad|The Mound|Skills & Raids|…(QA 全表)" queensdomainwiki/
  --include=*.tsx --include=*.ts --include=*.md | grep -v node_modules  → 0 命中
```

- `app/page.tsx`、`app/faq/page.tsx`、`app/tier-list/page.tsx`、`content/home-content.md` 均为 Queen's Domain 专属内容。
- 首页 FEATURED_GUIDES 为 6 个本站 slug；FAQ_ITEMS 为 6 条可回源问答。
- `PRIORITY_TIERS` 已填 4 层 + Sources，`S-PLACEHOLDER` 不触发。

## 基建检查

| 项 | 结果 | 证据 |
|---|:--:|---|
| `pnpm build` | ✅ | `✓ Compiled successfully`；19/19 静态页；`/guides/[slug]` 6 条 |
| `lint-guides.mjs queensdomainwiki` | ✅ | 0 ERROR / 0 WARN |
| `seo-check.mjs --site queensdomainwiki` | ✅ | ERROR 0 / WARN 1（canonical 已知缺口） |
| `seo-check.mjs --live --report …` | ✅ | ERROR 0 / WARN 14（全部为 title/desc 长度与 canonical；按 2026-10-29 口径不处理） |
| 线上可达 | ✅ | `/`、`/guides`、`/faq`、`/tier-list`、`/about`、`/privacy`、`/terms`、`/contact` 与 6 个 guide URL 全部 HTTP 200 |
| H1 | ✅ | 首页 + 6 guide + 4 信任页 全部 `<h1>` 计数 = 1 |
| noindex | ✅ | 0 命中 |
| sitemap | ✅ | 14 条 = 8 静态 + 6 guide；`<loc>` 逐条含 6 个 guide |
| robots.txt | ✅ | HTTP 200 |
| GA4 | ✅ | 线上 HTML 含 `G-09Q43LD5XF` |
| GSC 验证文件 | ✅ | `/google12f8715471cef7b7.html` HTTP 200 |
| Dashboard 注册 | ✅ | `check-dashboard-registry.mjs --site queensdomainwiki` exit 0 |
| 广告位（静态） | ❌ | `check-ad-slots.mjs` exit 1：两个 zone 无广告 ID |
| 广告位（线上） | ❌ | `--live` 同上；线上 `container-` 计数 = 0 |

## 部署记录

- 部署命令：`NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" ./deploy-wiki-site.sh queensdomainwiki`
- 部署 URL：`https://queensdomainwiki-mt17r80sx-zhaoq0103s-projects.vercel.app`（Ready, Production）
- 生产别名：`https://queensdomainwiki.vercel.app/`（HTTP 200；脚本无法从 inspect 读到 alias，已用线上内容逐页核验）
- 首次部署前项目未关联 Vercel（`.vercel/project.json` 缺失，scaffold 未生成），已用 `vercel link --yes --project queensdomainwiki` 创建并关联；未改动任何站点内容配置的值。

## 人工待办（不阻断内容上线）

1. **Adsterra 两个广告位**：在飞书「站点台账(人工)」填该站两列广告代码，等 20:00 回填脚本写 `lib/adsterra-zones.ts` 并自动部署。完成后重跑 `check-ad-slots.mjs queensdomainwiki --live`，应 exit 0 且线上每页 2 个 container。
2. **GSC**：确认属性已建（`node scripts/gsc-auth.mjs --status` 逐站对账），提交 `https://queensdomainwiki.vercel.app/sitemap.xml`。
3. **图标**：`public/icon.png` 与 `app/favicon.ico` 已存在（模板默认图），若需专属图标由人工替换。
4. **台账**：主 Agent 在本轮收尾时回填自动化/人工台账与 `STATS-游戏站点统计.md`（本 Agent 未改，避免越权）。

## 结论

**QA 结果：✅ PASS（6/6 内容页）** — 内容无阻断问题，基建除广告位外全部通过。广告位缺失是已知人工流程，不判内容 FAIL。
