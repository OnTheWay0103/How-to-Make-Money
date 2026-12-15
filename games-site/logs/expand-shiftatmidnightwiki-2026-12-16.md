# 扩充记录 — shiftatmidnightwiki（2026-12-16）

> 任务编号：EXPAND-2026-12-16-shiftatmidnightwiki
> 站点：`shiftatmidnightwiki`（Shift At Midnight，合作恐怖/侦探）
> 结果：built（新增 1 页）

> 准入检查：`node scripts/expansion-targets.mjs --verify shiftatmidnightwiki` → exit 0（PV30=1156，状态=加码）。

## 1. 玩家反馈来源（URL + 抓取日期）

| 来源 | 层级 | URL | 抓取日期 | 关键内容 |
|------|------|-----|----------|----------|
| Steam 公告「MAJOR UPDATE 1.2」 | Official | https://store.steampowered.com/news/app/3722330/view/1851729137134092 （另经 https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3722330&count=100&maxlength=0&format=json 读取） | 2026-12-15 发布（16:01 UTC）；2026-12-16 抓取 | 开发者 Bun Muen 的 Q4 Endless Mode 更新：Endless 拆成 RELAXED ENDLESS（客户耐心禁用、配额禁用）与 HARDCORE ENDLESS（耐心启用；死亡/未达配额失去全部进度）；53 新顾客/变体（仅 Endless）、2 新顾客/变体（全模式）、13 新车辆顾客/变体（全模式）、6 新随机事件（仅 Endless）、新武器 LASER CANNON、新检测硬件 PULSE SCANNER、Storage Room 商店升级、圣诞礼盒（仅 Endless）、新怪物/新 Norbert/新 Troublemaker/新 Thief、Hat Hunter 成就、Anomaly Lens 与 Emotiscope 丢弃后消失、顾客耐心加时、多项 bug 修复与优化 |
| Steam News API 历史公告「BALANCING + BUG FIXES」/「30 NEW CUSTOMERS + MORE」 | Official | https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3722330&count=100&maxlength=0&format=json | 2026-12-16 读取 | 2026-07-29 公告写「Removed patience in ENDLESS MODE / POST-STORY MODE」；2026-09-01 公告写「Re-enabled patience for ENDLESS MODE」——证明 Endless 耐心在 1.2 拆模式前已反复变更 |
| Steam 商店页（app 3722330） | Official | https://store.steampowered.com/app/3722330/Shift_At_Midnight/ | 2026-12-16 | 开发者 Bun Muen / 发行商 Kwalee / 发售 22 Jul 2026；「An online co-op detective horror for up to 3 players」；商店页仍把 Endless 更新写为 Q4 2026 beta 路线图，未更新 1.2 具体内容 |
| Steam 讨论帖「ADD AN OPTION TO REMOVE THE PATIENCE FEATURE IN SINGLEPLAYER ENDLESS」 | Community | https://steamcommunity.com/app/3722330/discussions/0/569297668062343270/ | 帖子 2026-09-16 至 2026-11-05（13 条回复）；2026-12-16 抓取 | 原帖 foxygamer416：「HAVING TO DEAL WITH PATIENCE AND THE THINGS IN THE FOREST IS HARD」；回复「i agree. beign attacked constantly is not fun」「I agree, it should be toggleable」——玩家长期要求可在 Endless 关闭耐心 |
| Steam 讨论帖「OPTION to Unlock in Settings」 | Community | https://steamcommunity.com/app/3722330/discussions/0/567052848806947515/ | 2026-12-03 发帖；2026-12-16 抓取 | Mutt 请求不完成剧情也能玩 Endless：「Please give us the option to unlock or just to play Shift At Midnight in Endless mode without having to "unlock" by finishing the story.」帖内无开发者回复 |
| Steam 讨论帖「endless mode not unlocked after beating story」 | Community | https://steamcommunity.com/app/3722330/discussions/1/567050417882579983/ | 2026-11-05 发帖（Bugs 子版）；2026-12-16 抓取 | HoldTheFold：「did the story and finished it with a friend but endless mode did not unlock for both of us.」0 回复 |
| Steam 讨论帖「Post Story Mode not triggering after Night 13」 | Community | https://steamcommunity.com/app/3722330/discussions/0/567050417882570618/ | 2026-11-05 发帖；2026-12-16 抓取 | RoxyRebel77 完成 Night 13 Dentist 追逐并打了 14–19 夜，存档仍未切到 Post Story Mode，但注明「Endless mode is unlocked」 |
| Steam 讨论帖「Any ETA on the Endless update besides "Q4 2026"?」 | Community | https://steamcommunity.com/app/3722330/discussions/0/738188080312353458/ | 2026-11-15 发帖；2026-12-16 抓取 | 玩家追问 Q4 2026 之外是否有 Endless 更新确切日期（约一个月后 1.2 上线） |

GSC 缺口报告（`keyword-results/shiftatmidnight-gsc-gaps.md`，窗口 2026-11-17→12-14）「该写」候选 0 条；本次选题由 2026-12-15 官方 1.2 更新公告 + Steam 讨论区真实玩家反馈驱动，不依赖 GSC。

## 2. 所选问题

**「Shift At Midnight Update 1.2 改了什么：Relaxed Endless 与 Hardcore Endless 区别、Laser Cannon / Pulse Scanner / Storage Room / 新顾客与圣诞礼盒」**——现有 78 篇中：
- `endless-mode-guide` 仍停留在「Endless Mode beta + Q4 2026 更新计划」，未写 1.2 已上线的两种模式；
- `patch-notes-history` 最新只到 2026-09-01，无 1.2 内容；
- 全站无任何页面提及 Relaxed Endless / Hardcore Endless / Laser Cannon / Pulse Scanner；
- 玩家讨论区从 2026-09 到 2026-12 持续追问 Endless 更新何时来、能否关闭耐心、Endless 解锁问题（3 个独立讨论帖 + 1 个 13 回复的耐心帖），Update 1.2 正是对这些反馈的官方回应。此问题高频、具体、时效性强且现有页面完全未覆盖。

## 3. 新页

- slug：`update-1-2-relaxed-hardcore-endless-guide`
- 文件：`shiftatmidnightwiki/content/guides/update-1-2-relaxed-hardcore-endless-guide.md`
- title（57 字符）：`Shift At Midnight Update 1.2: Relaxed vs Hardcore Endless`
- description（151 字符）：`Shift At Midnight Update 1.2 splits Endless Mode into Relaxed and Hardcore, adds the Laser Cannon, Pulse Scanner, Storage Room, new customers and more.`
- 字数：正文 1,500 split words（字母数字词 1,367），800–1,500 口径内；首段 54 词；1 个 markdown H1（渲染器丢弃首行，模板输出唯一线上 H1）
- 非文字元素：1 张 14 行数据表（列头：Change / What the official changelog says / Applies to / Source，每行带官方来源标注）
- related（块状数组）：endless-mode-guide / patch-notes-history / after-night-13-guide / anomaly-lens-guide / weapons-guide / new-customers-guide（均存在）
- 站内上下文链接 9 个目标（11 处链接）：after-night-13-guide、anomaly-lens-guide、coop-strategy-guide、doppelganger-guide、emotion-scanner-missing-guide、endless-mode-guide ×2、new-customers-guide、patch-notes-history ×2、weapons-guide

## 4. 来源清单（页面 frontmatter `sources`）

- Official — Steam 公告「MAJOR UPDATE 1.2」（app 3722330，2026-12-15 发布，2026-12-16 抓取）：完整 changelog 引文（两种 Endless 定义、新增顾客/车辆/武器/硬件/升级/礼盒/怪物/成就、丢弃工具消失、耐心加时、bug 修复）。
- Official — Steam News API 历史公告「BALANCING + BUG FIXES」（2026-07-29）与「30 NEW CUSTOMERS + MORE」（2026-09-01）：Endless 耐心先移除后恢复的前史。
- Official — Steam 商店页（app 3722330，2026-12-16 抓取）：开发者/发行商/发售日/游戏定位；商店页尚未写入 1.2 内容。
- Community — Steam 讨论帖「ADD AN OPTION TO REMOVE THE PATIENCE FEATURE IN SINGLEPLAYER ENDLESS」（2026-09-16 至 11-05，13 回复）。
- Community — Steam 讨论帖「OPTION to Unlock in Settings」（2026-12-03）。
- Community — Steam 讨论帖「endless mode not unlocked after beating story」（2026-11-05）。
- Community — Steam 讨论帖「Post Story Mode not triggering after Night 13」（2026-11-05）。
- Community — Steam 讨论帖「Any ETA on the Endless update besides "Q4 2026"?」（2026-11-15）。
- Editorial — 模式对比、功能表、实操建议与 FAQ 综合整理。

**来源计数**：10 条 = Official 4 + Community 5 + Editorial 1。
**事实处理**：Laser Cannon / Pulse Scanner / Storage Room 的伤害、价格、解锁条件、效果均未在官方公告给出，正文明确标 `[Unconfirmed]`，不编造任何数值；Hardcore 掉档对解锁/资源的影响未说明，标 `[Unconfirmed]`；Endless 解锁条件引用官方发售前公告并如实列出玩家报告，未编造修复方法；1.2 的作用范围严格按官方「(ALL MODES)」/「(ENDLESS MODES ONLY)」标注。

## 5. 验证结果

| 项 | 命令 | 结果 |
|----|------|------|
| 准入 | `node scripts/expansion-targets.mjs --verify shiftatmidnightwiki` | ✅ exit 0（PV30=1156 状态=加码） |
| lint（改动页） | `node scripts/lint-guides.mjs shiftatmidnightwiki --changed` | ✅ exit 0（2 篇，全部通过，0 ERROR / 0 WARN） |
| 模板残留 | `node scripts/check-site-residue.mjs shiftatmidnightwiki` | ✅ exit 0 |
| seo-check（本地） | `node scripts/seo-check.mjs --site shiftatmidnightwiki` | ✅ exit 0，ERROR 0 / WARN 73（均为存量项） |
| 广告位（render） | `node scripts/check-ad-slots.mjs shiftatmidnightwiki` | ✅ exit 0，通过 1/1 |
| 部署 | `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" ./deploy-wiki-site.sh shiftatmidnightwiki` | ✅ 新部署 `https://shiftatmidnightwiki-i5hhgnje8-zhaoq0103s-projects.vercel.app`；HTTP 200；dashboard 已注册 |
| seo-check（线上） | `node scripts/seo-check.mjs --site shiftatmidnightwiki --live --report logs/seo-fix-shiftatmidnightwiki.md` | ✅ exit 0，ERROR 0 / WARN 83；报告已写入 `logs/seo-fix-shiftatmidnightwiki.md` |
| 广告位（线上） | `node scripts/check-ad-slots.mjs shiftatmidnightwiki --live` | ✅ exit 0，通过 1/1 |
| 线上验证（新页） | `dig @1.1.1.1 +short shiftatmidnightwiki.vercel.app A` → 64.29.17.3；`curl --resolve` | ✅ HTTP 200；`<title>Shift At Midnight Update 1.2: Relaxed vs Hardcore Endless · Shift At Midnight Wiki</title>`；description 151 字符命中；H1 计数 1；最新正文标记命中（「instead of leaving it on the ground」「asked the developer for an option to play」） |
| sitemap | `curl --resolve .../sitemap.xml` | ✅ 87 条 `<loc>`（昨日 86 +1），含 `update-1-2-relaxed-hardcore-endless-guide` |
| QA quick | `logs/qa-expand-shiftatmidnightwiki-2026-12-16.md` | ✅ PASS：无虚构/残留/中文泄漏；related 与内链 slug 均存在；标注齐全 |

## 6. 备注 / 需主 Agent 或人工处理

- **部署过程**：共部署 3 次（首次部署后修了一处引号转写与一句社群来源表述，随后压缩字数至 ≤1500 词并补齐历史公告的 Steam News API URL）；最终生产部署为 `shiftatmidnightwiki-i5hhgnje8-zhaoq0103s-projects.vercel.app`。脚本内 `vercel inspect` 3 次取不到生产别名（显示「未知」），但生产域已通过 `curl --resolve` 内容级验证（新页 200 + 最新正文文本 + title/H1 + sitemap 含新 slug），alias 实际正确。`rootDirectory PATCH` 仍报失败，脚本按设计忽略。`logs/deploy-log.jsonl` 由部署脚本自动追加记录。
- **H1 与任务说明差异**：任务说明写「模板已有唯一 H1 所以正文不要再写 `#` 标题」，但 `scripts/lint-guides.mjs` 要求正文有且仅有 1 个 markdown H1（`# 标题`，0 个会 WARN），且 `ReactMarkdown` 会丢弃首个 `#` 行、由 `GuideLayout` 用 frontmatter.title 渲染唯一线上 `<h1>`；沿用全站既有写法与昨日页面，线上实测 H1=1。
- **扩充记录位置**：按项目 `CLAUDE.md` 规则，运行产物放 `logs/`；本记录落在 `logs/`。QA 报告另落 `logs/qa-expand-shiftatmidnightwiki-2026-12-16.md`（沿用昨日格式）。
- 未做 git commit/push（按任务 MUST NOT，由主 Agent 统一提交）。
- 未触碰 `lib/seo-config.ts`、`lib/adsterra-zones.ts`、广告代码，未改其他攻略页；未写候选池/关键词报告；未改 `logs/expand-daily.json`、`logs/qa-report.md`。
