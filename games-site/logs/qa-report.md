# QA Report — killerbeanwiki（quick）

- 日期：2026-11-18
- 范围：`killerbeanwiki/content/guides/` 全部 8 篇首批页 + 首页 / FAQ / tier-list 同步
- 结论：**PASS（内容与基建）**；**广告位待人工**（zone 未配置，不计内容 FAIL）
- 证据：本地 lint/SEO、`pnpm build`、两轮 `deploy-wiki-site.sh`、线上 `seo-check --live`、线上 curl 抽查

## 1. 内容审查

### 1.1 虚构检测

| 检查项 | 结果 | 证据 |
|---|---|---|
| 武器名 | 通过 | 只写官方确认的「4 guns（联机）」「rifle（教程拾取）」「knife」「grenades」；未写 Rifle 888 / Golden Pistols 等第三方攻略站名称 |
| Boss 名 | 通过 | 只写官方「4 bosses + 4 mini-bosses」；明确写「开发者未公布 Boss 名/血量/阶段」，未编造 |
| 角色/阵营 | 通过 | 只写 Killer Bean、Shadow Agency、Shadow Beans、Bad Beans、Mercenaries、Pirate Commandos、Shadow Troops、Jet Bean（roadmap）；未把电影角色写成游戏单位 |
| 联机/合作 | 通过 | PvP 写「已上线 beta」；co-op 写「roadmap，无日期」，未把路线图当现有功能 |
| 版本/价格/评测 | 通过 | v0076；$14.99；1,672 条英文评测 76% 好评、近 30 天 19 条 94%、全语言 recommendations 2,317；均标 2026-11-18 |
| 未确认信息 | 通过 | 用 `unconfirmed` / `not published` / `editorial` 明确标注；Boss 名与武器名有专门「不会发布无来源内容」段落 |

### 1.2 内部一致性

- 发售日 2026-06-08、平台 Windows only、价格 $14.99、EA 约 2 年、每 2 个月大更新、PvP 已上线 / co-op roadmap：8 页 + 首页 + FAQ 一致。
- 4 Boss + 4 Mini Boss、4 阵营、4 biomes、10 张联机地图：跨页一致，均来自 Steam 商店页/官方新闻。
- 系统需求在 FAQ 页与 `controls-settings-guide` 一致（Win10、3 GHz、8/16 GB、GTX 950 / 10 GB VRAM、19 GB SSD）。

### 1.3 页面规格

| slug | 词数 | title | desc | H1 | 站内链 | related 块状 | sources Official |
|---|---:|---:|---:|---:|---:|---|---:|
| beginner-guide | 1,571 | 60 | 160 | 1 | 5 | ✓ | 2 |
| controls-settings-guide | 1,405 | 58 | 157 | 1 | 3 | ✓ | 3 |
| weapons-combat-guide | 1,589 | 59 | 154 | 1 | 3 | ✓ | 4 |
| campaign-bosses-guide | 1,495 | 56 | 149 | 1 | 3 | ✓ | 4 |
| characters-factions-guide | 1,318 | 59 | 157 | 1 | 4 | ✓ | 3 |
| maps-game-modes-guide | 1,370 | 58 | 147 | 1 | 5 | ✓ | 5 |
| multiplayer-coop-guide | 1,290 | 60 | 152 | 1 | 4 | ✓ | 4 |
| faq-platforms-guide | 1,247 | 50 | 160 | 1 | 6 | ✓ | 3 |

- 总计 11,285 词；单页均 ≥1,200；首段 44–60 词。
- `related` 全部块状数组，目标文件全部存在（lint 校验）。
- 每页 `sources` ≥3 条且 ≥2 条 Official。
- 每页含 3+ 条 `/guides/...` 内链。

### 1.4 模板残留与主题一致性

- `check-site-residue.mjs killerbeanwiki`：exit 0，无 `{{UPPER_SNAKE}}`、无 Digital Vortex。
- 其他游戏名（SpiritVale / Witchspire / mistfall / aincrad / The Mound / Shift At Midnight 等）0 命中。
- 模板描述残留（extraction horror / cursed jungle 等）0 命中。
- Header = Killer Bean Wiki；Footer 版权 = Killer Bean Wiki + Killer Bean Studios LLC trademark；Privacy/Terms/Contact 站名、域名、邮箱 `zhaoq8278@gmail.com` 正确。
- 无 codes 页；矩阵「不做」清单覆盖电影/周边/梗图意图。
- 正文无中文标记（仅模板代码注释含中文，不渲染给用户）。

## 2. 基建检查

| 项 | 命令 | 结果 |
|---|---|---|
| 攻略 lint（全站） | `node scripts/lint-guides.mjs killerbeanwiki` | exit 0（8 篇，0 ERROR / 0 WARN） |
| 攻略 lint（改动） | `... --changed` | exit 0（git 路径前缀为 `games-site/...`，脚本识别 0 篇；全站 lint 已覆盖） |
| 模板残留 | `node scripts/check-site-residue.mjs killerbeanwiki` | exit 0 |
| 本地 SEO | `node scripts/seo-check.mjs --site killerbeanwiki` | exit 0（ERROR 0 / WARN 1 canonical 静态页已知缺口） |
| 构建 | `cd killerbeanwiki && pnpm install && pnpm build` | exit 0；`✓ Compiled successfully`；21 页；8 个 guide SSG |
| 部署 1 | `./deploy-wiki-site.sh killerbeanwiki` | exit 0；`killerbeanwiki.vercel.app` HTTP 200 |
| 部署 2（FAQ desc 修正后） | 同上 | exit 0；线上已服务新 FAQ description |
| 线上 SEO | `node scripts/seo-check.mjs --site killerbeanwiki --live --report logs/seo-fix-killerbeanwiki.md` | exit 0（ERROR 0 / WARN 11，均为 canonical / 静态页长度已知项） |
| 广告位（本地） | `node scripts/check-ad-slots.mjs killerbeanwiki` | exit 1：两个 zone 无广告 ID（人工任务） |
| 广告位（线上） | `... --live` | exit 1：同上 |

### 线上抽查（dig @1.1.1.1 + curl --resolve）

| URL | HTTP | H1 |
|---|---:|---:|
| `/` | 200 | 1 |
| `/guides/beginner-guide` | 200 | 1 |
| `/guides/weapons-combat-guide` | 200 | 1 |
| `/faq` | 200 | 1 |
| `/tier-list` | 200 | 1 |
| `/sitemap.xml` | 200 | — |

- sitemap 含 8 个 `/guides/*` URL。
- 首页渲染 8 张 guide 卡片 + 6 条 FAQ。
- `/faq` meta description 已为 157 字符（修正后上线）。
- `vercel inspect` 三次未返回 alias，但线上 FAQ description 与首页 8 卡均为本次构建内容，可判定 alias 已指向新部署（HTTP 200 + 内容比对）。

## 3. 发现与处置

| 级别 | 项 | 处置 |
|---|---|---|
| 待人工 | Adsterra `global` / `guide` zone 为空 | 已写入 `logs/seo-fix-killerbeanwiki.md` 的「待人工」段；MUST NOT 手改 zones |
| 待人工 | GSC 尚未提交 sitemap | 同上 |
| 说明 | 任务书 1,672 评测数 = 英文评测数；全语言 recommendations 2,317 | 页面统一写英文评测数并标注日期，避免口径混用 |
| WARN | 静态页 title/description 长度、canonical | 按 2026-10-29 决定不处理 |
| 说明 | `--changed` 因 monorepo git 路径前缀未识别改动 | 已跑全站 lint 兜底，exit 0 |

## 4. 结论

**PASS**：8 页内容、首页/FAQ/tier-list 同步、构建、部署、线上 SEO、线上可达性均通过；未发现编造武器名/Boss 名/角色/联机功能。唯一未闭环项是 Adsterra 两个广告位 zone 与 GSC 提交，均属人工任务，已在 SEO 修复清单中登记。
