# QA Report — shiftatmidnightwiki — 2027-01-01（quick）

## 执行摘要
- 模式: quick（仅新页 1 篇）
- 范围: 1 站 1 篇新增 guide（`cant-interact-with-items-traps-guide.md`）
- 结果: ✅ 全部通过（🔴 阻断 0，🟡 警告 0 新增）

## 审核对象
- 文件: `shiftatmidnightwiki/content/guides/cant-interact-with-items-traps-guide.md`
- 标题: "Shift At Midnight Can't Interact With Traps or Items: Fixes"（59 字符，40–60）
- 描述: 159 字符（140–160）
- H1: 1 个（线上渲染 `<h1>` = 1）；H2 7 / H3 6（4 FAQ + Related Guides + Verification）
- 首段: 55 词（40–60，直接给答案）
- 正文: lint 口径 1,249 词（800–1,600）；去 markdown 后自然词 ~1,296（≥1,200）；无 `P-WORDS` WARN
- 非文字元素: 原创 SVG `public/images/cant-interact-with-items-traps-guide-flow.svg`（900×820，英文，`<title>`/`<desc>`，xmllint 通过，11,168 bytes，0 CJK，文本不溢出框体）+ 1 张数据表（5 数据行 + 表头，共 7 行）
- `related`: 块状数组 6 个 slug，均已确认存在
- `sources`: Official ×5、Community ×4、Editorial ×1（满足 ≥2 独立来源 + ≥1 官方）

## Phase 2 — 内容审查

### 2.1 虚构检测
逐项核对新页面用到的引文与事实，均可在 2027-01-01 抓取的 Steam 讨论页 / 公告 hub / 商店页原文中找到：

| 断言 | 判定 | 依据 |
|---|---|---|
| Gripper Broth 12-17 帖（Blood Moon 后 traps/boards 交互失效，"around 15-20 traps and weapons"） | ✅ 逐字命中 | Steam 帖 `discussions/0/743820496266693982/` + Bugs 版 `discussions/1/743820496266694027/`（同文 5:27:02 / 5:27:47 pm PST） |
| ryuu 07-31 帖（"frozen in the interaction state …"） | ✅ 逐字命中 | `discussions/1/581678128090541337/` |
| hermionekw [developer] 回复 "this is an issue we are aware of and are working on!"（08-03） | ✅ 逐字命中，含 developer 徽章 | 同上（`commentthread_author_developer` + 08-03 3:50:03 am PST） |
| 4 Sep 回复 "you cant pick any items up … right trough … after rejoining a save" | ✅ 逐字命中 | 同上 reply #2 |
| Slushified Milk 07-30 帖 + hermionekw [developer] 提问 + 回复 "running in place" | ✅ 逐字命中，含 developer 徽章 | `discussions/1/581678128090505920/` |
| DarkTechObserver 12-24 Robber Bug 帖 | ✅ 逐字命中 | `discussions/1/743820933935164544/` |
| 23 Jul day-one patch "unable to interact with the cursor or any buttons" | ✅ 官方原文 | 公告 `announcements/detail/1839041357027013`（News hub 37 条中重读） |
| 37 条 News hub 扫描：无 trap / board / item-interaction 修复条目；Update 1.2 "Many bug fixes and optimizations" | ✅ 已扫全量 37 条 | `store.steampowered.com/news/app/3722330`（01-01 抓取） |

正文 20 处双引号片段对抓取语料逐条匹配，20/20 命中；无编造。装饰值 / 陷阱数等数字均标 `[Unconfirmed]` / `[Community]`，未写成确定事实。

### 2.2 模板残留
- `check-site-residue.mjs shiftatmidnightwiki` → ✓ 无模板残留
- 新 md / SVG 0 CJK；无 TODO/FIXME/lorem；无 Hugo shortcode
- 未引用他站游戏名或域名

### 2.3 内部一致性
- 与 `bug-fixes-stuck-items-softlocks`（晚期拾取失效）/ `forest-limbs-stuck-guide`（森林肢体）/ `restocking-stuck-guide`（补货卡死）/ `stuck-escape-menu-mouse-cursor-guide`（菜单光标）/ `night-10-bucket-stuck-guide`（桶）明确分工，正文「Which page fits your failure」一节给出分流
- "we are aware" 的归属已写清是「restocking report 的回复」，未夸大为对 Blood Moon 陷阱问题的官方确认

### 2.4 诚实标注
- 玩家猜测（item numbers / 装饰值 400s）标 `[Unconfirmed]`
- 官方确认仅限 developer 徽章回复 + 公告原文，均带 `[Official]`
- 未写「已修复」；「no patch has named a fix」基于 37 条 News hub 全量扫描并写明检查日期 1 January 2027

## Phase 3 — 基建健康检查

| 检查 | 结果 |
|---|---|
| Lint | ✅ `node scripts/lint-guides.mjs shiftatmidnightwiki --changed` → exit 0，全部通过 |
| Residue | ✅ `node scripts/check-site-residue.mjs shiftatmidnightwiki` → exit 0 |
| Build | ✅ `cd shiftatmidnightwiki && pnpm build` → exit 0（110 静态页，含 `/guides/cant-interact-with-items-traps-guide`） |
| 本地渲染 | ✅ `.next/server/app/guides/cant-interact-with-items-traps-guide.html`：H1=1 / H2=7 / H3=6 / table=1 / tr=6 / SVG 引用 2 |
| 部署 | ✅ `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh ./deploy-wiki-site.sh shiftatmidnightwiki` → exit 0（首次 Not authorized，脚本自动刷新会话重试后成功；`shiftatmidnightwiki-676j46avy-...`） |
| 线上新页 | ✅ `/guides/cant-interact-with-items-traps-guide` → HTTP 200（72,180 bytes）；H1=1；canonical 自指；`id="container-"` = 1；Figure 1 / 引文命中 |
| 线上 SVG | ✅ `/images/cant-interact-with-items-traps-guide-flow.svg` → 200 `image/svg+xml` 11,168 bytes，与本地 diff 一致 |
| sitemap / `/guides` | ✅ sitemap 105 条 `<loc>` 含新 slug；`/guides` 列出新页（HTTP 200） |
| SEO 合规（线上） | ✅ `node scripts/seo-check.mjs --site shiftatmidnightwiki --live --report logs/seo-fix-shiftatmidnightwiki.md` → exit 0，ERROR 0 / WARN 80（全为存量；新页 0 条 WARN） |
| 广告位（线上） | ✅ `node scripts/check-ad-slots.mjs shiftatmidnightwiki --live` → exit 0（通过 1，失败 0） |
| 本地广告位 | ✅ `node scripts/check-ad-slots.mjs shiftatmidnightwiki` → exit 0 |

## 阻断项
无。

## 警告项
无新增。存量 WARN（title/description 长度、首段词数、静态页 canonical、money-guide 内链）按 2026-10-29 决定暂不处理，非本页引入。

## 结论
✅ PASS — 可提交（由 coordinator 统一 commit）。
