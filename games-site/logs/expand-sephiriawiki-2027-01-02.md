# 扩充记录 — sephiriawiki（2027-01-02 反馈驱动轮）

> 任务：feedback-driven +1 guide
> 站点：`sephiriawiki`（Sephiria, TEAM HORAY, Steam appid 2436940）
> 准入：`node scripts/expansion-targets.mjs --verify sephiriawiki` → exit 0（PV30=1278 状态=加码）
> 结果：built — **1 新页** `controller-menu-opening-cannot-open-during-combat-guide`

## 1. 选题依据（玩家反馈，Steam 讨论帖）

**所选问题**：**「手柄block+攻击时弹出 'Cannot open during combat' —— 左摇杆按下（L3）绑定了菜单键」**。
- Steam 讨论帖 `I keep getting "cannot open during combat" when blocking/attacking?`（OP 2026-12-25；2 条回复，2026-12-26）：
  - OP 原话："Often while fighting enemies and I block (LB) and attack (X), I get a big line of text that says 'Cannot open during combat'. ... I didn't make any changes to controls so I have no idea what's causing this."
  - 回复 #1（Bone_Reaper）："you might have the inventory or some other menu bound to 1 of those buttons, remember to check if you have something bound in steam controller inputs too"
  - 回复 #2（OP，自证）："I didn't realize i was clicking down on my left stick as I was in combat, and I found out at least in the town between runs that it opens up a menu."
- 官方侧佐证：1.0.26 补丁 "Fixed a bug where stick tilt could be assigned as a control key in the key settings."；置顶 Technical Support FAQ："Sephiria does not use Steam Input by default"；1.1.4 / 1.1.5 控制器相关条目（无此消息的修复）。
- 旁证（非同一原因）：`Mouse Button 1 stops working intermittently`（2026-11-28，3 回复）— 另一条输入间歇性报告。

**候选比较（为什么选这条）**：
- 「AI Disclosure」帖（29 回复，2026-12-18 起）—— 覆盖已有 `skip-cutscene-dialogue-guide.md`（含 "The AI Translation Question Players Ask About" 一节），不选；
- 「Mid Run Save a thing?」帖（2026-12-28 有新回复）—— 覆盖已有 `mid-run-save-guide.md`（2026-12-29 已更新并引用同帖），不选；
- 「Survival 20」「Defeated Hard Mode 50」「star mod tier 80+」「Anvil on every path」—— 覆盖已有 hard-mode / endgame / anvil 页，不选；
- 「Controller doesn't work on Mac」（16 回复）—— 覆盖已有 `mac-controller-not-working-guide.md`（2026-12-24），不选。

**与现有 57 篇查重**：
- `controller-casting-keybind-fix-guide` 讲手柄施法（LT/L2 组合键、1.0.26 quick-cast），不涉及「战斗中菜单键误触」消息；
- `controls-settings-guide` 讲核心键位与手柄基础，未提 stick click / 菜单绑定 / 该消息（grep "cannot open"、"during combat" 0 命中）；
- `mac-controller-not-working-guide` 讲 macOS 检测问题（左摇杆能动、按钮无反应），与本页原因/平台不同；
- grep `left stick` 仅命中 `controller-casting-keybind-fix-guide` / `mac-controller-not-working-guide`（布局描述），无本主题。
- 新页 `controller-menu-opening-cannot-open-during-combat-guide`，与 `controller-casting-keybind-fix-guide`、`controls-settings-guide`、`mac-controller-not-working-guide` 互链并写清分工。

**素材**：4 条 Official + 3 条 Community + 1 条 Editorial = 8 sources
- Official：1.0.26 Update（gid 1840944183776721，steamnews API 2027-01-02 抓取，已对照 store 页面 200）；1.1.5 Update（gid 1851095567577006，source text 同时引用 1.1.4 gid 1849458702689615）；Technical Support FAQ（置顶帖，2027-01-02 抓取）；Steam appdetails（2436940，controller 分类）。
- Community：`cannot open during combat` 帖（全文抓取，逐字引 OP + 2 回复）；`Mouse Button 1 stops working intermittently` 帖（2027-01-02 抓取正文，仅上下文，已标明非同一原因）；`Grimoires and casts keep unbinding`（仅讨论列表看到标题，source text 已声明正文未读、不引用内容）。
- 无编造数字：正文未给任何自算数值；未声称官方确认「stick click 默认绑定」——已标 [Unconfirmed]（「exactly which menu a stick click opens by default is [Unconfirmed]」）。

## 2. 新页规格

- 文件：`sephiriawiki/content/guides/controller-menu-opening-cannot-open-during-combat-guide.md`
- title（55 字符）：`Sephiria Cannot Open During Combat: Controller Menu Fix`
- description（144 字符）：`Why Sephiria shows "Cannot open during combat" while you block and attack on a controller: the default stick-click menu bind and how to stop it.`
- 字数：lint 口径 1,339（800–1,600 区间、≥1,200）；首段 52 词
- H1：正文 1 个 markdown `#`；线上 `<h1` ×1
- 非文字元素：原创 SVG `public/images/controller-menu-opening-cannot-open-during-combat-guide-flow.svg`（920×600，纯 ASCII/英文，`<title>`/`<desc>`，xmllint OK，0 CJK，6,678 bytes，线上 200 `image/svg+xml` 同字节）+ 1 张「Suspect / Where to look / How to test / Source」表（表头 + 4 数据行）
- related（块状数组 5 个，均存在）：`controller-casting-keybind-fix-guide` / `controls-settings-guide` / `mac-controller-not-working-guide` / `coop-guide` / `faq-content`
- 正文站内链接 4 个（去重后：controller-casting-keybind-fix-guide ×2、mac-controller-not-working-guide ×2、controls-settings-guide ×2、coop-guide ×1）
- `updated` / `date` = 2027-01-02；`version` = 1.1.5

## 3. 验证与部署

| 步骤 | 命令 | 结果 |
|---|---|---|
| 准入 | `node scripts/expansion-targets.mjs --verify sephiriawiki` | exit 0 — PV30=1278 状态=加码 |
| lint | `node scripts/lint-guides.mjs sephiriawiki --changed` | exit 0，全通过（全站 57→58 篇：0 ERROR / 14 WARN，均为存量页） |
| residue | `node scripts/check-site-residue.mjs sephiriawiki` | exit 0 — 无模板残留 |
| seo-check 本地 | `node scripts/seo-check.mjs --site sephiriawiki` | exit 0 — ERROR 0 / WARN 90 |
| build | `cd sephiriawiki && pnpm build` | exit 0，路由表含 `/guides/controller-menu-opening-cannot-open-during-combat-guide` |
| 部署 | `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh ./deploy-wiki-site.sh sephiriawiki` | exit 0（新部署 `sephiriawiki-pf6hvxms3-…vercel.app`；`vercel inspect` 3 次取不到 alias → 已按内容级验证补证） |
| seo-check 线上 | `node scripts/seo-check.mjs --site sephiriawiki --live --report logs/seo-fix-sephiriawiki.md` | exit 0 — ERROR 0 / WARN 101 |
| 广告位线上 | `node scripts/check-ad-slots.mjs sephiriawiki --live` | exit 0 — 1 站通过 |
| 线上页面 | dig @1.1.1.1 → 216.198.79.3 + curl --resolve `/guides/controller-menu-opening-cannot-open-during-combat-guide` | HTTP 200，69,906 bytes，`<h1` ×1，title/description 命中，新文本命中（4 处），广告容器 1，CJK 0 |
| 线上 SVG | curl --resolve `/images/controller-menu-opening-cannot-open-during-combat-guide-flow.svg` | HTTP 200，`image/svg+xml`，6,678 bytes，`cmp` 与本地同字节 |
| sitemap | curl --resolve `/sitemap.xml` | HTTP 200，66 条 `<loc>`，含 slug 1 次 |
| /guides 索引 | curl --resolve `/guides` | HTTP 200，含 slug 1 次 |
| 昨日页 | curl --resolve `/guides/artifact-drop-rates-wisdom-guide` | HTTP 200，`<h1` ×1（未被破坏） |

证据目录：`/tmp/expand-2027-01-02/sephiriawiki/`（news.json、disc_page_*.html、t_*.html、build.out、deploy.out、seo_live.out、adslots_live.out、live_page.html、live_svg.svg、live_sitemap.xml 等）

## 4. QA quick

**QA: ✅ PASS**（1/1 页，0 阻断 / 0 警告）
- 引文逐字核对于 2027-01-02 抓取的 Steam 讨论帖 `362141141430314991` 全文（OP 25 Dec + 回复 26 Dec）与 Steam News API（114 条公告中 1.0.26 gid 1840944183776721、1.1.4 gid 1849458702689615、1.1.5 gid 1851095567577006）+ 置顶 FAQ HTML；
- 无编造：未给自算数值；「stick click 默认绑定哪个菜单」标 [Unconfirmed]；未把社区诊断写成官方声明；
- 无模板残留、无 CJK 正文/图片；related 块状数组 5 项全部命中既有 slug；站内链接 ≥3；
- 线上：HTTP 200 / H1=1 / 广告位 1 / SVG 200 同字节 / sitemap 收录 / /guides 索引收录。

## 5. 备注 / 下一个候选（本轮未做）

- 官方 notes 未在 1.0.26–1.1.5 中提及该消息（已如实写明）；若后续 patch 改动默认手柄布局需重查本页。
- 下一候选：`Mouse Button 1 stops working intermittently`（输入间歇性失效，只有 OP 一句话、3 回复，素材不足，暂不做）；`AI Disclosure`（已由 skip-cutscene-dialogue-guide 覆盖，不做）。
- 本轮未改 `lib/seo-config.ts`、`lib/adsterra-zones.ts`、`keyword-results/CANDIDATE-POOL.md`、`logs/expand-daily.json`；未 git commit。
