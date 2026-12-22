# QA quick — godzillameleewiki（2026-12-23，EXPAND-2026-12-23-calibration）

- 模式：quick（校准本轮修改页，未新增页）
- 范围：`godzillameleewiki/content/guides/controller-rebinding-guide.md`（全文校准）、`godzillameleewiki/content/guides/december-21-update-patch-notes.md`（1 句同步）、`godzillameleewiki/public/images/godzilla-controls-rebind-flow.svg`（流程图更新）
- 站点攻略总数：17（未增减）
- 结论：✅ PASS（0 阻断 / 0 新增 ERROR / 0 新增 WARN）

## 1. Residue Scan

| 站点 | 攻略数 | 模板残留 | 状态 |
|---|---|---|---|
| godzillameleewiki | 17 | `node scripts/check-site-residue.mjs godzillameleewiki` → exit 0（无模板残留）；两篇改动 md + SVG 对 QA 模板他站游戏名清单 grep 0 命中；改动文件无 `TODO/FIXME/lorem`、无中文字符 | ✅ Clean |

## 2. Content Quality Sampling

| 站点 | 本轮改动 | 抽查 | 编造情况 | 备注 |
|---|---|---|---|---|
| godzillameleewiki | 2 篇 md + 1 SVG | 1/1 校准页 + 同步句 = 100% | 无编造 | 见下 |

### 虚构 / 事实核验

- **官方事实**均逐字核对 2026-12-23 经 Steam News API 抓取的「First Major Update - Patch Notes for December 21, 2026」全文（appid 4251460，公告 URL `https://steamcommunity.com/games/4251460/announcements/detail/435323919973484259`）：`Keyboard and mouse bindings customizable on PC.` / `Additional control schemes for controllers added.` / `Allow input remapping on PC keyboards.` / `Allow mouse use during pause menu.` / `Multiple control schemes now supported. Can be changed in settings or via the pause menu.` / `full control remapping for those on PC` / 四条输入修复（Jump、diagonal、weapon tap vs hold、rear opponents）/ `Atari Club` discord 报 bug 指引。
- **社区引文**均逐字核对原帖页面（2026-12-23 抓取）：`Rebindable Keys Don't Work`（12-21 发帖，0 回复，OP 原文含 `UP ARROW` / `W`→`KICK` / `hold ESC` 诉求）；`Keyboard Controls`（11-03 开发者 `No remapping for keyboard.`）；`no rebind controlls?`（35 评论、`zero mouse support` / `BASIC PC game` / `Fix this and I will buy the game.`）；`PS4 Controller`（11-05 回复 `all controller button prompts will be Xbox Icons...`）；`key rebinding` / `Game needs the ability to natively rebind the controls.`（Steam Input 回复与 `I did that tbh.`）。
- **未被官方公告确认的**（鼠标战斗瞄准、主机/手柄逐键重映射、PS 图标提示开关、非英文默认布局是否修复、键位冲突 bug、更新后 PS 图标是否变化）均标 `[Unconfirmed]` 或 `[Community]`，没有写成既定事实。
- 全文未点名任何玩家 ID（只保留开发者名，页面原有惯例；`Rebindable Keys Don't Work` 报告标为 single report + 0 replies + `[Community]`/`[Unconfirmed]`）。
- 无编造日期、回复数、数值或开发者原话；官方未说的菜单里具体子路径明确写作「notes do not print a click-by-click menu path」。

### 一致性

- 旧矛盾已清除：原页 description/H1 下答案/表格/「Why is there no rebinding」/流程图均写「No in-game key rebinding」；校准后改为「Yes, since December 21, 2026」，旧开发者回复标注为 pre-update 历史。
- 全站 grep `rebind|remap|no keyboard|key rebinding|control scheme`：仅 `december-21-update-patch-notes.md` 第 114 行曾写「Our controller and rebinding guide reflects the pre-update build」→ 已同步改为「now covers the post-update PC remapping and controller schemes, with the pre-update "no remapping" answer kept as history」；线上该页已命中新句。其余页面（controls-guide / faq-content / beginner-guide / audio-sound-fix-guide 等）未出现「无改键」陈述或仅作普通内链，无需改动。
- `december-21-update-patch-notes.md` 的 title（56）/ description（150）/ 首段 46 词 / 1 个 H1 / related 块状数组 6 项未改动，仍合规。

### 写作规格（仅本轮修改页）

| 页 | 页型 | title 字符 | description 字符 | 首段词数 | 正文词数（lint countWords） | H1（md / 线上） | H2 | 表格 | 非文字元素 |
|---|---|---|---|---|---|---|---|---|---|
| controller-rebinding-guide.md | beginner/mechanic（控制与重绑定） | 60 | 155 | 54 | 1,499（≤1500，未触发校准超限例外） | 1 / 1 | 8 | 2 张（7 行 + 10 行） | 2：更新后的原创 SVG 流程图 `godzilla-controls-rebind-flow.svg`（1200×680，带 `<title>`/`<desc>`、alt、图注）+ 2 张 ≥5 行数据表 |
| december-21-update-patch-notes.md | patch notes | 56 | 150 | 46 | 1,389 | 1 / —（仅 1 句同步，未重部署验证 H1 但共享模板；线上前轮已验 H1=1） | 10 | 2 | 沿用既有 |

- frontmatter：`updated: 2026-12-23` / `date: 2026-12-23`；`related` 块状数组 7 项，全部真实存在；正文内链 8 处 / 7 个不同落点，全部存在。
- sources：18 条 = Official 5 / Community 12 / Editorial 1（≥2 独立来源且 ≥1 官方，三层齐全，每条带 URL + 访问日期 + 核实原文；官方公告与 bug 帖为 2026-12-23 新抓取，商店与 hotfix 等为 2026-12-18 已核实访问）。Steam 商店 appdetails 本轮 2026-12-23 复抓超时（exit 28），保留 2026-12-18 访问记录，未伪更日期。
- 批量痕迹：单页校准，非批量生成。

## 3. 基建健康检查

| 项 | 命令 | 结果 |
|---|---|---|
| 本地 lint | `node scripts/lint-guides.mjs godzillameleewiki --changed` | ✅ exit 0，0 ERROR / 0 WARN（2 篇） |
| 模板残留 | `node scripts/check-site-residue.mjs godzillameleewiki` | ✅ exit 0 |
| 构建 | `cd godzillameleewiki && pnpm install && pnpm build` | ✅ exit 0，30/30 静态页；构建产物 `controller-rebinding-guide.html` H1=1、H2=8、`<tr>`=19、图片带 alt、`container-`=1 |
| 部署 | `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh deploy-wiki-site.sh godzillameleewiki` | ✅ 两次 exit 0（04:08 首次部署，04:09 精简 11 词后重部署）；新部署 `https://godzillameleewiki-4u5iku6me-zhaoq0103s-projects.vercel.app`；`vercel inspect` 3 次取不到 alias，已按内容级验证补证；deploy-log 追加两行 `status:"ok"`（`2026-12-23T04:08:04+0800`、`2026-12-23T04:09:23+0800`） |
| 线上页面 | `dig +short @1.1.1.1 godzillameleewiki.vercel.app` → 216.198.79.67 + `curl --resolve .../guides/controller-rebinding-guide` | ✅ HTTP 200（85,466 bytes）；`<title>` 含新标题；H1=1、H2=8、`<tr>`=19；命中「That thread shows why rebinding led controls requests」「Allow input remapping on PC keyboards」「Rebindable Keys Don't」「December 23, 2026」 |
| 线上 SVG | 同上抓 `/images/godzilla-controls-rebind-flow.svg` | ✅ HTTP 200，`image/svg+xml`，7,301 bytes；命中「After the December 21, 2026 update」 |
| sitemap | 生产域 `/sitemap.xml` | ✅ HTTP 200，25 条 URL（未增减） |
| /guides 列表 | 生产域 `/guides` | ✅ HTTP 200，列出 `controller-rebinding-guide` |
| 同步句线上 | 生产域 `/guides/december-21-update-patch-notes` | ✅ HTTP 200，命中「now covers the post-update PC remapping」 |
| seo-check（本地） | `node scripts/seo-check.mjs --site godzillameleewiki` | ✅ exit 0，ERROR 0 / WARN 1（存量 S-CANONICAL-STATIC） |
| seo-check（线上） | `node scripts/seo-check.mjs --site godzillameleewiki --live --report logs/seo-fix-godzillameleewiki.md` | ✅ exit 0，ERROR 0 / WARN 9（均为存量：L-CANONICAL×4、L-TITLE-LEN×3、S-CANONICAL-STATIC×1、L-DESC-LEN×1；无结构层 ERROR 需交修） |
| 广告位（render） | `node scripts/check-ad-slots.mjs godzillameleewiki` | ✅ exit 0 |
| 广告位（live） | `node scripts/check-ad-slots.mjs godzillameleewiki --live` | ✅ exit 0，通过 1/1 |
| 仪表盘注册 | `node scripts/check-dashboard-registry.mjs --site godzillameleewiki` | ✅ exit 0，已注册（未改配置） |

## 4. 质量问题清单

无 🔴 / 🟡 阻断项。`logs/qa-issues-2026-12-23.json` 无需新增行。
