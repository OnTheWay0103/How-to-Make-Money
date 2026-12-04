# QA Report — shiftatmidnightwiki — 2026-12-05

## 执行摘要
- 模式: quick
- 范围: 1 站 1 篇新增 guide（`outdoor-tasks-forest-guide.md`）
- 结果: ✅ 全部通过（🔴 阻断 0，🟡 警告 0 新增）

## 审核对象
- 文件: `shiftatmidnightwiki/content/guides/outdoor-tasks-forest-guide.md`
- 标题: "Shift At Midnight Outdoor Tasks: Forest Meat Run Guide"（54 字符）
- 描述: 153 字符
- H1: 1 个
- 首段: 56 词
- 正文: 1,407 词（不含 frontmatter/标题/表格）；lint 口径含表格 1,804 词
- `related`: 块状数组 6 个 slug，均已确认存在
- `sources`: Official ×3、Community ×4、Editorial ×1（满足 ≥2 独立来源 + ≥1 官方）

## Phase 2 — 内容审查

### 2.1 虚构检测
逐项核对新页面用到的游戏名词与机制，全部可在官方来源或既有站内页中找到依据，无编造：

| 名词/机制 | 判定 | 依据 |
|---|---|---|
| 无 PAUSE 的随机生成班次、补货/清洁/配额 | ✅ 官方 | Steam store appdetails（appid 3722330） |
| Rakes 从森林出现、须在进入可玩区前射杀 | ✅ 官方 | 2026-07-29 公告 |
| 安保摄像头看森林、首个 Endless 班次 2 熊夹+2 木板 | ✅ 官方 | 2026-09-01 公告 |
| 4 个随机雇主任务（蟑螂/老鼠/清洁/捡肉） | ✅ 社区双源 | Tpose Gaming + NineWiki 数字一致 |
| Collect Meat：15 块、60 秒、$10–30 | ✅ 社区双源 | 同上两篇独立写出一致数字 |
| 陷阱会误杀顾客、刷新点不固定 | ✅ 社区（玩家帖） | Steam 讨论 "Don't Let Them Come Out Of The Forest!"（11 评/9 人） |
| Shift 4 老鼠奖、Shift 9 蟑螂奖、Shift 6 肢体清理、Night 10 墓桶 | ✅ 站内既有页一致 | gas-pump / speedrun / forest-limbs / night-10 各页 |

未出现虚构 Boss 名、武器名、DLC、PvP 或未宣布系统。无「5 事件清单」式臆测；对来源冲突（老鼠 vs 老鼠/蟑螂命名）已在正文显式说明并标 [Community]。

### 2.2 模板残留
- `check-site-residue.mjs shiftatmidnightwiki` → ✓ 无模板残留
- 新文件手动扫描其他游戏名（SpiritVale/Witchspire/mistfall/aincrad/The Mound/Sephiria/DinoBlade）→ none
- 描述/正文无 "cooperative extraction horror" / "cursed jungle" / "published by NACON" 等 The Mound 模板短语

### 2.3 内部一致性
- Shift 4 老鼠、Shift 9 蟑螂、Shift 6 肢体、Night 10 墓桶与站内既有页一致，无冲突
- 随机任务与固定任务在正文中明确区分，未把随机任务写死到某一夜
- 陷阱「误杀顾客」与 traps-guide「门洞陷阱会命中所有经过者」方向一致，未矛盾

### 2.4 诚实标注
- 社区机制全程标 [Community]；未官方公布的数字明确写「社区报告，非补丁确认值」
- 玩家帖中「速度很快/很慢」冲突已如实标注（正文写「报告不一致」）
- 文末有「What is confirmed and what is not」表

## Phase 3 — 基建健康检查

| 检查 | 结果 |
|---|---|
| Build | ✅ 由 Vercel 部署构建成功（本地无 node_modules，按磁盘策略未重复 pnpm build；线上产物即构建证据） |
| Deploy | ✅ `deploy-wiki-site.sh shiftatmidnightwiki` 成功；新部署 `shiftatmidnightwiki-mlea5w8tt-...vercel.app`；生产域名 HTTP 200 |
| 新页线上 | ✅ `/guides/outdoor-tasks-forest-guide` → 200，79,189 bytes，恰 1 个 `<h1>`，已在 sitemap.xml |
| SEO 合规 | ✅ `seo-check.mjs --site shiftatmidnightwiki --live --report logs/seo-fix-shiftatmidnightwiki.md` → exit 0，ERROR 0 / WARN 87（全为存量或已决定不处理的 canonical/长度项） |
| 广告位 | ✅ `check-ad-slots.mjs shiftatmidnightwiki` exit 0；`--live` exit 0（1/1 通过） |
| GA4 | ✅ `googleAnalyticsId: 'G-M8577QD2NQ'`（真实值，非占位符；未改动） |
| GSC 验证文件 | ✅ `public/google12f8715471cef7b7.html` 存在 |
| SITE_CONFIG.name | ✅ "Shift At Midnight Wiki" |
| Dashboard 注册 | ✅ 部署脚本 `check-dashboard-registry` 通过 |

## 阻断项
无。

## 警告项
无新增。存量 WARN（title/description 长度、首段词数、静态页 canonical、money-guide 内链）按 2026-10-29 决定暂不处理，非本页引入。

## 结论
✅ PASS — 可提交（由 coordinator 统一 commit）。
