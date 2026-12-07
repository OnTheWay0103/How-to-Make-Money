# Expansion — shiftatmidnightwiki — 新增页 `stuck-escape-menu-mouse-cursor-guide`（2026-12-07）

- 站点：**Shift At Midnight Wiki** — `shiftatmidnightwiki/` — https://shiftatmidnightwiki.vercel.app
- 模式：内容扩充（新增 1 篇攻略；本站当日早前已由另一轮完成弱页 CTR 修复 + Herbert 小节，见 `logs/expand-shiftatmidnightwiki-2026-12-07.md`；本页为额外的真空缺口补页）
- 新页：`shiftatmidnightwiki/content/guides/stuck-escape-menu-mouse-cursor-guide.md`
- 线上 URL：https://shiftatmidnightwiki.vercel.app/guides/stuck-escape-menu-mouse-cursor-guide

## 选题：Esc / 暂停菜单卡死 + 主菜单无鼠标光标

**为什么算真空缺口**：全站 74 篇 grep `escape menu` / `pause menu` / `cursor` / `can't click` **没有任何专门页**；只有 `black-screen-stuck-kwalee-logo-guide`、`mid-game-crash-black-screen-guide`、`bug-fixes-stuck-items-softlocks` 顺带引用过 2026-07-23 day-1 补丁里的一句「unable to interact with the cursor or any buttons」。已有页面分别覆盖「黑屏/启动崩溃」「CCTV 视角锁」「补货界面锁」，与本页触发点不同，不存在同意图页。

**真实反馈（Steam 讨论区，2026-07-22～10-19，共 9＋条）**：
- `Menu Bug`（07-31）：与电脑/NPC 交互时按 Esc 卡菜单，「I can't close the escape menu」；08-01 另一玩家确认；**开发者 08-03 回复「I have logged it to be investigated!」并索要截图/录像**。
- `Esc Menu Causes Freezing`（08-07）：扫描 ID 时误按 Esc，菜单条卡住，鼠标不能看/点/交互，两次均须整局重启；0 回复。
- `Get stuck in the mene bug`（08-29）：同型；「I can't close the escape menu or move my mouse」；09-01 回帖称 `Tab + Escape` 可解（单帖）。
- `computer/pause menu bug`（10-19）：离开电脑按 Esc 同时触发暂停菜单，菜单不可退/不可点，须强退；持枪时点击仍开火。
- `Stuck in dialog`（07-27）：对话中按 Esc 进入无选项的 dialog mode，无法退出；**开发者 07-28 回复「Thanks for reporting! I have logged this」**。
- 主菜单无光标簇（07-22～24，5 条）：`Stuck on menu "Demo" bug`、`cant see my mouse in menu`、`cursor and porfomance issuse`、`I bought the game... demo` 等——光标不可见、常伴「DEMO」标签；**Kwalee 07-24 回复「Tryign to figure this one out rn」**；一条原帖者自称用「删 `HKCU\Software\kwalee` + LocalLow `kwalee`」恢复光标（单帖，非官方）。

**官方口径**：2026-07-23 day-1 补丁承认「崩溃后无法操作光标或按钮」；截至 2026-09-01 最新 gameplay changelog 只有「Lots of various bug fixes and crash fixes」，**无任何 changelog 点名菜单锁或光标修复**；其后均为促销/捆绑/奖项。正文未把社区修复写成官方修复。

## 规格

- title 58 字符、description 152 字符、H1 = 1、首段 53 词、正文 **1500 词**、站内上下文链接 8 条、`related` 为块状数组。
- 来源：官方 6 条（day-1 补丁 + 3 条开发者/发行商徽章回复 + Steam News 全量扫描 + 商店页）+ 社区 7 条 + 编辑整理 1 条；逐条 URL/日期/引文写入 frontmatter `sources`，并追加到 `keyword-results/shiftatmidnightwiki-sources.md`。

## 验证

1. **build**：`pnpm build` → ✓ Compiled successfully，88/88 静态页生成，路由含 `/guides/stuck-escape-menu-mouse-cursor-guide`。
2. **SEO（本地）**：`node scripts/seo-check.mjs --site shiftatmidnightwiki` → exit 0，ERROR 0 / WARN 73（全部存量）。
3. **SEO（线上）**：`node scripts/seo-check.mjs --site shiftatmidnightwiki --live --report logs/seo-fix-shiftatmidnightwiki.md` → exit 0，ERROR 0 / WARN 83（全部存量 length/words/canonical）。
4. **广告位**：`node scripts/check-ad-slots.mjs shiftatmidnightwiki` → exit 0（1 站通过）。
5. **部署**：首次裸跑 `./deploy-wiki-site.sh shiftatmidnightwiki` 因本机 `api.vercel.com` DNS 污染报 `fetch failed`（exit 1）；改用 `NODE_OPTIONS="--require /tmp/vercel-dns-preload.cjs"`（把 api.vercel.com 指到 76.76.21.9）后成功，新部署 `shiftatmidnightwiki-5inl4z0lg-zhaoq0103s-projects.vercel.app`。
6. **线上验证**（dig @1.1.1.1 取 IP=64.29.17.131，`curl --resolve`）：
   - 新页 → **HTTP 200**，`<h1>` 数 = 1，title 为 `Shift At Midnight Stuck in Escape Menu: Mouse Cursor Fixes · Shift At Midnight Wiki`
   - `/sitemap.xml` → **HTTP 200**，含本页 slug 1 条

## 改动文件

- `shiftatmidnightwiki/content/guides/stuck-escape-menu-mouse-cursor-guide.md`（新增）
- `keyword-results/shiftatmidnightwiki-sources.md`（追加 2026-12-07 轮来源清单）

## 备注

- 记录位置按项目 CLAUDE.md「`.agent/` 只放规则、带日期产物进 `logs/`」放在 `logs/`，未写入 `.agent/`。
- 未改 `lib/seo-config.ts`、`lib/adsterra-zones.ts`，未动其他站点目录。
