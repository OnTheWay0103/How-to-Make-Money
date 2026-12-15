# 扩充记录 — shiftatmidnightwiki（2026-12-15）

> 任务编号：EXPAND-2026-12-15-shiftatmidnightwiki
> 站点：`shiftatmidnightwiki`（Shift At Midnight，合作恐怖/侦探）
> 结果：built（新增 1 页）

> 准入检查：`node scripts/expansion-targets.mjs --verify shiftatmidnightwiki` → exit 0（PV30=1125，状态=加码）。

## 1. 玩家反馈来源（URL + 抓取日期）

| 来源 | 层级 | URL | 抓取日期 | 关键内容 |
|------|------|-----|----------|----------|
| Steam 讨论区「Are items supposed to slow down and like stutter when they drop them?」 | Community | https://steamcommunity.com/app/3722330/discussions/0/581678423012968861/ | 2026-12-15 | 原帖 cjgonyea2（8/2）问掉落物下落时「lag / stutter」是否设计如此；MrWhitefolks（8/2）称开 V-Sync 解决；TheDoctorGoose（9/6）报箱子/纸卷下落缓慢卡顿，V-Sync 和 240→30 帧「didn't fix anything」；Lem0n_Bre4d（9/6）「me and my friend have this also and vsync doesn't fix it」；Meh（12/10）称似乎「whenever the game runs over 60fps」，建议关 V-Sync + 游戏内限 60 |
| Steam 讨论区「Huge frame drops about 3/4ths of the time when hovering over anything interactable」 | Community | https://steamcommunity.com/app/3722330/discussions/0/581680664978504939/ | 2026-12-15 | 原帖（8/26，RTX 5070/i5-14600K）悬停可交互物时约 3/4 时间剧烈掉帧，仅「capping the framerate at 60」有效，称开发者 7 月已被告知；mucky（10/10）怀疑物品 outline shader 在高分辨率下导致：4K 不可玩、1440p 有问题、1080p「totally fine」；HardLimiter（10/17）喷火器也会瞬间掉到 15 FPS |
| Steam 讨论区「80% GPU USAGE ON A 4090?!」 | Community | https://steamcommunity.com/app/3722330/discussions/0/582804934666254600/ | 2026-12-15 | 原帖（8/8）问 4090 为何占 80%；回帖建议锁帧（不锁可跑数百帧）；原帖（8/14）称已锁 240 仍风扇/温度偏高；Zohran Mamdani（11/30）2060 同样情况，borderless→fullscreen 稍好但仍波动 |
| Steam 讨论区「Game Suddenly Unplayable?」 | Community | https://steamcommunity.com/app/3722330/discussions/0/581681298840677536/ | 2026-12-15 | Kristrin（9/4）更新后「stuttering and sudden fps downs」，称最后一晚追逐段无法玩；Perish（9/4）联机时朋友卡顿但自己视角正常 |
| VaporLens 评测聚合（app 3722330） | Community（弱佐证） | https://vaporlens.app/app/3722330/shift_at_midnight | 2026-12-15 | 性能/优化为头部抱怨之一（47 mentions），其中掉帧 20 mentions（投掷物品/搬箱子/靠近垃圾桶）、微卡顿 8 mentions（物品消失/画面卡顿）；<8GB VRAM 负面、12GB+ 正面。聚合页无逐条引文与日期，标注 last updated 2026-07-23，仅作弱佐证 |
| Steam 商店页（app 3722330） | Official | https://store.steampowered.com/app/3722330/Shift_At_Midnight/ | 2026-12-15 | 开发者 Bun Muen / 发行商 Kwalee / 发售 22 Jul 2026；最低/推荐配置；英文商店视图 Overwhelmingly Positive（95% of 6,463；近 30 天 96% of 2,967）；页面无帧率建议或性能说明 |
| Steam News API（app 3722330） | Official | https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3722330&count=100&maxlength=0&format=json | 2026-12-15 | 37 条公告；最新玩法 changelog 2026-09-01「30 NEW CUSTOMERS + MORE」仅写「Lots of various bug fixes and crash fixes」；8/20、7/29 措辞相同；无任何公告提及掉帧、FPS 上限、outline shader 或掉落物物理 |

GSC 缺口报告（`keyword-results/shiftatmidnight-gsc-gaps.md`，窗口 2026-11-16→12-13）「该写」候选为 0 条；本次选题由真实玩家讨论（5 个 Steam 讨论帖）与评测聚合驱动，不依赖 GSC。

## 2. 所选问题

**「Shift At Midnight 高帧率/掉帧：掉落物慢动作卡顿、悬停可交互物掉帧、高 GPU 占用」**——现有 77 篇中 `pc-performance-guide` 只覆盖通用崩溃/卡顿，**没有提及 >60 FPS 触发的掉落物慢动作、悬停 outline shader 掉帧、高分辨率掉帧与 4090 高占用**；且该页设置表建议「V-Sync off + cap 略低于刷新率（如 141@144Hz）」，与多个玩家帖指向的「锁 60 FPS」相反。该问题在 2026-08 至 2026-12 有多个独立讨论帖持续出现（12/10 仍有新回复），属高频、具体、未被独立意图覆盖的玩家卡点。

## 3. 新页

- slug：`frame-drops-slow-items-fps-guide`
- 文件：`shiftatmidnightwiki/content/guides/frame-drops-slow-items-fps-guide.md`
- title（56 字符）：`Shift At Midnight Frame Drops & Slow Items: High FPS Fix`
- description（149 字符）：`Dropped items falling in slow motion or FPS drops when hovering? What players report about Shift At Midnight above 60 FPS and the settings that help.`
- 字数：正文 1,477 split words（字母数字词 1,436），800–1,500 口径内；首段 58 词；1 个 markdown H1（模板渲染唯一线上 H1）
- 非文字元素：1 张 6 行数据表（症状 / 报告处 / 疑似触发 / 有效办法）
- related（块状数组）：pc-performance-guide / bug-fixes-stuck-items-softlocks / coop-items-disappearing-guide / final-chase-too-hard-guide / controller-support-steam-deck-guide（均存在）
- 站内上下文链接 4 个：pc-performance-guide ×2、final-chase-too-hard-guide ×2、coop-items-disappearing-guide、bug-fixes-stuck-items-softlocks

## 4. 来源清单（页面 frontmatter `sources`）

- Official — Steam store page（app 3722330）：开发者/发行商/发售日/最低推荐配置/评论汇总；无帧率建议。
- Official — Steam News API（app 3722330）：37 条公告，最新玩法 changelog 2026-09-01 仅泛称 bug/crash fixes；无本问题相关修复说明。
- Community — Steam 讨论区「Are items supposed to slow down and like stutter when they drop them?」（8/2–12/10 帖，2026-12-15 抓取）。
- Community — Steam 讨论区「Huge frame drops about 3/4ths of the time when hovering over anything interactable」（8/26–10/17 帖，2026-12-15 抓取）。
- Community — Steam 讨论区「80% GPU USAGE ON A 4090?!」（8/8–11/30 帖，2026-12-15 抓取）。
- Community — Steam 讨论区「Game Suddenly Unplayable?」（9/4 帖，2026-12-15 抓取）。
- Community — VaporLens 评测聚合（last updated 2026-07-23，2026-12-15 抓取；无逐条引文，仅作弱佐证）。
- Editorial — 本页症状表、设置顺序与 FAQ 为上述来源的综合整理，非开发者声明。

**事实处理**：outline shader 归因、是否 >60 FPS 触发均标社区观察/`[Unconfirmed]`；V-Sync 与 240→30 是否有效玩家报告冲突，正文如实并列；官方 changelog 未提及此问题，正文明确写明「as of 15 December 2026」。

## 5. 验证结果

| 项 | 命令 | 结果 |
|----|------|------|
| 准入 | `node scripts/expansion-targets.mjs --verify shiftatmidnightwiki` | ✅ exit 0（PV30=1125 状态=加码） |
| lint（改动页） | `node scripts/lint-guides.mjs shiftatmidnightwiki --changed` | ✅ exit 0（2 篇，全部通过） |
| 模板残留 | `node scripts/check-site-residue.mjs shiftatmidnightwiki` | ✅ exit 0 |
| seo-check（本地） | `node scripts/seo-check.mjs --site shiftatmidnightwiki` | ✅ exit 0，ERROR 0 / WARN 73（均为存量项） |
| 广告位（render） | `node scripts/check-ad-slots.mjs shiftatmidnightwiki` | ✅ exit 0，通过 1/1 |
| 部署 | `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" ./deploy-wiki-site.sh shiftatmidnightwiki` | ✅ 新部署 `https://shiftatmidnightwiki-cycrqjrty-zhaoq0103s-projects.vercel.app`；HTTP 200；dashboard 已注册 |
| seo-check（线上） | `node scripts/seo-check.mjs --site shiftatmidnightwiki --live --report logs/seo-fix-shiftatmidnightwiki.md` | ✅ exit 0，ERROR 0 / WARN 83；报告已写入 `logs/seo-fix-shiftatmidnightwiki.md` |
| 广告位（线上） | `node scripts/check-ad-slots.mjs shiftatmidnightwiki --live` | ✅ exit 0，通过 1/1 |
| 线上验证（新页） | `dig @1.1.1.1 +short shiftatmidnightwiki.vercel.app A` → 64.29.17.67；`curl --resolve` | ✅ HTTP 200；`<title>Shift At Midnight Frame Drops &amp; Slow Items: High FPS Fix · Shift At Midnight Wiki</title>`；H1 计数 1；正文标记命中 4/4（首段 / Cap the Game at 60 FPS / outline shader / Bottom Line） |
| sitemap | `curl --resolve .../sitemap.xml` | ✅ 86 条 `<loc>`，含 `frame-drops-slow-items-fps-guide` |
| QA quick | `logs/qa-expand-shiftatmidnightwiki-2026-12-15.md` | ✅ PASS：无虚构/残留/中文泄漏；related 与内链 slug 均存在；标注齐全 |

## 6. 备注 / 需主 Agent 或人工处理

- **部署过程**：首次以 `NODE_OPTIONS=--require /tmp/vercel-dns-patch.cjs` 形式调用被 zsh 报 `permission denied: /tmp/vercel-dns-patch.cjs`，改为 `export NODE_OPTIONS=` 后部署成功。脚本内 `vercel inspect` 3 次取不到生产别名（显示「未知」），但生产域已通过 `curl --resolve` 内容级验证（新页 200 + title/H1/正文 + sitemap 含新 slug），alias 实际正确。`rootDirectory PATCH` 仍报 token 过期/失败，脚本按设计忽略。
- **扩充记录位置**：按项目 `CLAUDE.md` 规则，运行产物放 `logs/`；本记录落在 `logs/`。
- 未做 git commit/push（按任务 MUST NOT，由主 Agent 统一提交）。
- 未触碰 `lib/seo-config.ts`、`lib/adsterra-zones.ts`、广告代码，未写候选池/关键词报告；未改 `logs/expand-daily.json`、`logs/qa-report.md`（`logs/deploy-log.jsonl` 由部署脚本自动追加 1 行）。
