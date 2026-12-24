# QA (quick) — shiftatmidnightwiki — 2026-12-24

## 范围

- 本轮变更：新增 1 篇 `content/guides/stutter-fps-cap-not-working-guide.md`；新增 1 个原创 SVG `public/images/stutter-fps-cap-guide-flow.svg`；未改任何既有页
- 线上：https://shiftatmidnightwiki.vercel.app/guides/stutter-fps-cap-not-working-guide

## 结果

**QA: ✅ PASS（1/1）**

| 检查项 | 结果 | 证据 |
|---|---|---|
| Residue 扫描 | ✅ | `node scripts/check-site-residue.mjs shiftatmidnightwiki` → `✓ shiftatmidnightwiki 无模板残留`，exit 0；新 md / SVG 均 0 个 CJK 字符；无 `TODO/FIXME/lorem/TBD`；无 Hugo shortcode `{{<`；无他站游戏名/域名残留；未动既有页 |
| 虚构检测（具名实体/数值） | ✅ | 具名实体只有来源逐字支持的玩家名（ShatteredPumpkin / Judge Bredd / Bloody Bubba / HURTN4ASQUIRTN / cautr / Starving11 / cjgonyea2）、工作人员账号 `sarahmkwalee`（Steam 开发者徽章）、官方公告名 `MAJOR UPDATE 1.2`；数值 60 FPS / 1080p / 4K / 1440p / 30 全部来自来源原文；未编造开发者引述、修复承诺或发布日期 |
| 引文核对 | ✅ | 正文引文对 2026-12-24 抓取的原始页面归一化/去标签后逐条命中：4 条 Steam 讨论帖（Constant Stuttering 12-22、game stutters like crazy 12-17、Stutter/Physics >60 12-21、FPS drops 07-22 含开发者徽章回复）、Huge frame drops 08-26、dropped-item 08-02、Refund Request 10-17；News API 39 条 JSON（`Many bug fixes and optimizations`、`If you come across any bugs or crashes…`、`Lots of various bug fixes and crash fixes`）；`stutter`/`frame rate`/`fps` 在 39 条全量中 0 命中（脚本扫描）。改稿时修正了 2 处转述引号（`still had some issues at 1440p` → `still had some issues with it at 1440p`）并重新部署，线上已复验 |
| 官方数据范围限定 | ✅ | `Many bug fixes and optimizations` 明确写为 1.2（12-15）唯一性能相关句；`39 条` 写明 12-24 读取；无官方修复日期 → `[Unconfirmed]`；开发者回复注明为「developer-badged reply」、来自 7-22 帖，未写成「官方确认修复」 |
| 内部一致性 | ✅ | 与 `frame-drops-slow-items-fps-guide`（12-15，high-FPS 悬停/掉落慢动作 + 60 FPS 通常有效）分工明确：新页只写「60 cap 不起作用」场景、通用卡顿、1080p/全屏/V-Sync 对照、如何上报；并在正文链回旧页；与 `pc-performance-guide`（崩溃/黑屏 → 链回）、`multiplayer-faq-guide`、`controller-support-steam-deck-guide` 一致，不冲突 |
| 来源 | ✅ | 11 条 frontmatter `sources` = Official 3 + Community 7 + Editorial 1；官方含 1.2 公告、News API 39 条扫描、Steam 商店页；社区含 7 条 Steam 讨论帖；全部 URL + 日期 + 核实文本 |
| 写作规格 | ✅ | title 57 字符（40–60）；description 148 字符（140–160）；md H1 = 1（线上渲染 H1 = 1）；首段 54 词（40–60）；lint 口径 1,600 词（800–1,600，0 length WARN）；H2 10 / H3 6，无跳级 |
| 非文字元素 | ✅ | 原创 SVG 决策/流程图 `public/images/stutter-fps-cap-guide-flow.svg`（900×700，英文标注，含 `<title>`/`<desc>`，0 CJK，XML 可解析，线上 200 `image/svg+xml` 7,120 bytes，正文嵌入 + Figure 1 图注）；1 张表（5 行数据 + 表头，带来源标记）；未用竞品截图或 AI 假游戏画面 |
| 批量痕迹 | ✅ | 单篇新稿，非模板复制；无「同类只换名词」结构 |
| 内部链接与 related | ✅ | related 6 个（`frame-drops-slow-items-fps-guide` / `pc-performance-guide` / `controller-support-steam-deck-guide` / `bug-fixes-stuck-items-softlocks` / `update-1-2-relaxed-hardcore-endless-guide` / `patch-notes-history`）均存在，块状数组；正文站内链接 4 个（同上 4 个）均存在 |
| 构建 | ✅ | `pnpm build` exit 0，`✓ Generating static pages (100/100)`，`/guides/stutter-fps-cap-not-working-guide` 已生成；构建产物 H1=1、H2=10、tables=1、tr=6、SVG 引用 2、ad container 1 |
| 部署 | ✅ | `NODE_OPTIONS=--require /tmp/vercel-dns-patch.cjs zsh deploy-wiki-site.sh shiftatmidnightwiki` exit 0 两次（初版 04:07:28、修 2 处引号后 04:08:59）；`vercel inspect` 3 次取不到生产别名（未知），按内容级验证确认生产域为新页；`logs/deploy-log.jsonl` 追加 2 行 `status:"ok"` |
| 线上验证 | ✅ | `dig @1.1.1.1` → 64.29.17.67；`/guides/stutter-fps-cap-not-working-guide` HTTP 200（79,333 bytes）；title = `Shift At Midnight Stutter: When a 60 FPS Cap Won't Fix It · Shift At Midnight Wiki`；description 148 字符命中；H1=1；H2=10；tables=1；tr=6；`stutter-fps-cap-guide-flow.svg` ×2；`Figure 1` ×2；正文含 `Two posters describe`、`Constant Stuttering`、`We can log this to be looked in to`、`Many bug fixes and optimizations`；广告容器 1（攻略页恰好 1）；`/images/stutter-fps-cap-guide-flow.svg` HTTP 200 `image/svg+xml` 7,120 bytes；sitemap 95 条含新 slug；`/guides` 列出新页；首页 200 |
| SEO 检查（本地） | ✅ | `node scripts/seo-check.mjs --site shiftatmidnightwiki` → exit 0，ERROR 0 / WARN 71（均存量；新页无 WARN） |
| SEO 检查（线上） | ✅ | `node scripts/seo-check.mjs --site shiftatmidnightwiki --live --report logs/seo-fix-shiftatmidnightwiki.md` → exit 0，ERROR 0 / WARN 81（均存量；报告内无 `stutter-fps-cap` 条目）；无结构层 ERROR，无需修框架层 |
| 广告位（本地 / 线上） | ✅ | `node scripts/check-ad-slots.mjs shiftatmidnightwiki` exit 0；`--live` exit 0，`共 1 站，通过 1，失败 0` |

## 诚实标注

- 60 FPS 上限、1080p、V-Sync、全屏均为社区玩家报告，正文逐处标 `[Community]`，并写明「not an official fix」。
- 官方只说过 `We can log this to be looked in to!`（开发者徽章回复）与 `Many bug fixes and optimizations`（1.2），无修复承诺 → 正文标 `[Unconfirmed]`。
- 17 Dec 帖的「high end pc」为发帖人自述，未核实其硬件配置；正文只写「hardware they call high-end」。
- `poster says the demo had "NO issues btw"` 为发帖人自述，未写成交叉验证事实。
- 「Another reply in the Bugs thread independently landed on the same 1080p workaround」写为另一条回复（`I had this same issue and was only able to get around it by lowering the game resolution to 1080p`），未混同为同一人。

## 已知限制（不阻断）

- 本机 Reddit 不可达（403），无 Reddit 来源；Steam 评测全量 API 未用，讨论区用 `steamcommunity.com` 页面直接抓取。
- Steam 讨论搜索页（`/discussions/search/`）返回 Error 页不可用，讨论帖通过 General / Bugs / Feedback 分页列表 + 帖内链接获取。
- `endings-explained-guide.md` 的 `updated: 2026-12-24` 使其被 lint `--changed` 的「今日」口径纳入，WARN（存量缺 H1）非本轮引入；本轮未触碰该文件。
- `logs/seo-fix-shiftatmidnightwiki.md` 由检查脚本 `--report` 覆盖生成（头部日期沿用脚本输出，ERROR 0 / WARN 81）。

## 未处理（按 2026-10-29 决定）

- canonical WARN、title/description 长度 WARN：不处理。
