# QA Report — EXPAND-2026-12-16-shiftatmidnightwiki (quick)

## 执行摘要

- 模式: quick（仅审查本轮新增 1 篇）
- 范围: `shiftatmidnightwiki/content/guides/update-1-2-relaxed-hardcore-endless-guide.md`
- 结果: ✅ PASS（无阻断、无警告）

## Residue Scan

| 站点 | 攻略数 | 模板残留 | 状态 |
|------|--------|----------|------|
| shiftatmidnightwiki | 79（本轮新增 1） | 0（`check-site-residue.mjs` exit 0；无 Hugo shortcode、无他站游戏名/域名；无中文/中文标记，CJK 扫描 0 命中） | ✅ Clean |

## Content Quality Sampling

| 站点 | 新增数 | 编造情况 | 备注 |
|------|--------|----------|------|
| shiftatmidnightwiki | 1 | ✅ 未发现编造 | 具名事实均可回溯到 2026-12-15 Steam 官方公告「MAJOR UPDATE 1.2」、Steam News API 历史公告或 Steam 讨论帖原文；无精确数值编造 |

### 事实与标注核对

- 官方事实（Steam 公告「MAJOR UPDATE 1.2」，2026-12-15 16:01 UTC 发布，Steam News API 本轮实抓）：Relaxed Endless（customer patience disabled / quota disabled）、Hardcore Endless（patience enabled；death / failing quota loses all progress）、53 新顾客（Endless only）、2 新顾客（all modes）、13 新车辆顾客（all modes）、6 新随机事件（Endless only）、LASER CANNON、PULSE SCANNER、Storage Room 升级、圣诞礼盒（Endless only）、2 新袭击怪物、2 新森林怪物（Endless only）、新 Norbert 外观（Endless only）、新 mimic 物件、1 Troublemaker、1 Thief、Hat Hunter 成就、Anomaly Lens 与 Emotiscope 丢弃消失、耐心加时、bug fixes/optimizations——页码正文与数据表表述与公告逐条一致，均标 `[Official]`。
- 历史公告（Steam News API 本轮 38 条 feed 核对）：2026-07-29 标题实为「BALANCING + BUG FIXES」，含「Removed patience in ENDLESS MODE / POST-STORY MODE」；2026-09-01「30 NEW CUSTOMERS + MORE」含「Re-enabled patience for ENDLESS MODE」——与来源块一致。
- 商店页事实（2026-12-16 WebFetch 抓取）：Bun Muen / Kwalee / 22 Jul 2026 / "An online co-op detective horror for up to 3 players"；商店页仍写 Q4 2026 beta 路线图且未出现 1.2 内容——与正文一致。
- 社区事实（Steam 讨论帖 5 条本轮逐条抓取原文）：耐心帖 OP「HAVING TO DEAL WITH PATIENCE AND THE THINGS IN THE FOREST IS HARD」、回复「i agree. beign attacked constantly is not fun」「I agree, it should be toggleable」（13 回复，2026-09-16 至 11-05）；「OPTION to Unlock in Settings」（2026-12-03）；「endless mode not unlocked after beating story」（2026-11-05，「did the story and finished it with a friend but endless mode did not unlock for both of us」）；「Post Story Mode not triggering after Night 13」（2026-11-05）；「Any ETA on the Endless update besides "Q4 2026"?」（2026-11-15）。均标 `[Community]`。
- 未给出数值处（Laser Cannon 伤害/价格/解锁、Pulse Scanner 功能/价格、Storage Room 效果、Hardcore 掉档对解锁/资源影响）均明确标 `[Unconfirmed]`，未编造；1.2 作用范围严格按公告「(ALL MODES)」/「(ENDLESS MODES ONLY)」。
- 与现有页面一致性：新页明确说明 `endless-mode-guide` 为 pre-1.2 旧循环、`patch-notes-history` 覆盖至 2026-09，避免读者误以为旧页信息冲突；未修改任何存量页。
- 无中文标记泄漏（CJK 扫描 0 命中）；无虚构 Boss/武器/评分；无中文机翻痕迹。

### 写作规格

| 项 | 结果 |
|----|------|
| title 长度 | 57 字符（40–60 ✅）`Shift At Midnight Update 1.2: Relaxed vs Hardcore Endless` |
| description 长度 | 151 字符（140–160 ✅） |
| 正文 H1 | 1 个（`# Shift At Midnight Update 1.2: Relaxed vs Hardcore Endless`，ReactMarkdown 丢弃首行 H1 由模板渲染唯一线上 H1） |
| 首段 | 54 词（40–60 ✅） |
| 字数 | 1,500 split words（字母数字词 1,367），在 800–1,500 口径内；lint exit 0 无 WARN |
| 非文字元素 | 1 张 14 行 × 4 列数据表（Change / What the official changelog says / Applies to / Source）✅ |
| frontmatter | title, description, category, version, updated, date（2026-12-16）, keywords, related, sources 齐全 ✅ |
| related | 块状数组，6 个 slug 均存在 ✅ |
| 站内链接 | 11 处内链 / 9 个目标 slug（均存在），锚文本描述性 ✅ |
| sources | 10 条 = Official 4 + Community 5 + Editorial 1（≥2 独立来源且 ≥1 官方 ✅） |

## 基建检查

| 站点 | Lint | Residue | Ad Slots（本地/线上） | SEO 本地 | SEO 线上 | Build/Deploy |
|------|:----:|:-------:|:---------------------:|:--------:|:--------:|:------------:|
| shiftatmidnightwiki | ✅ exit 0 | ✅ exit 0 | ✅ exit 0 / ✅ exit 0 | ✅ exit 0（ERROR 0 / WARN 73） | ✅ exit 0（ERROR 0 / WARN 83） | ✅ HTTP 200 |

- 线上复验（`dig @1.1.1.1 +short shiftatmidnightwiki.vercel.app A` → `64.29.17.3`，`curl --resolve`）：新页 `HTTP 200`，`<title>Shift At Midnight Update 1.2: Relaxed vs Hardcore Endless · Shift At Midnight Wiki</title>`，线上 H1 计数 1，description 命中，最新正文文本命中（「instead of leaving it on the ground」「asked the developer for an option to play」）；`/sitemap.xml` 200，87 条 `<loc>`（昨日 86 +1）且含 `update-1-2-relaxed-hardcore-endless-guide`。
- `seo-check --live` WARN 均为此前存量项（长度/字数/canonical 已知缺口），按规则不处理、不阻断。
- 最终部署：`https://shiftatmidnightwiki-i5hhgnje8-zhaoq0103s-projects.vercel.app`；脚本 `vercel inspect` 取不到生产别名（显示「未知」），但生产域内容级验证确认 alias 已指向本次部署。

## 结论

✅ PASS — 无 🔴/🟡 项。
