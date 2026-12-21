# 扩充记录 — godzillameleewiki（2026-12-21）

> 任务编号：EXPAND-2026-12-21-godzillameleewiki
> 站点：`godzillameleewiki`（Godzilla: Destroy All Monsters Melee Remastered，怪兽格斗）
> 结果：built（新增 1 页）

## 1. 玩家反馈来源（URL + 抓取日期）

| 来源 | 层级 | URL | 抓取日期 | 关键内容 |
|------|------|-----|----------|----------|
| Steam 公告「Hotfix - 11/4/2026」 | Official | https://steamcommunity.com/games/4251460/announcements/detail/708913699377644294 | 2026-12-21（Steam News API + 公告页） | 两条修复：存档损坏导致角色名单锁死；`Fixes an issue with Steam using the wrong Audio output device.` 未提其他音频改动 |
| Steam 公告「Hotfix - 11/3/2026」 | Official | https://steamcommunity.com/games/4251460/announcements/detail/708913061799398879 | 2026-12-21（Steam News API + 公告页） | 只改 VSync 默认 On，无音频内容；News API（appid 4251460）共 3 条社区公告：2026-10-15 demo 公告、11/3 hotfix、11/4 hotfix，11/4 之后无更新公告 |
| Steam 商店页（appdetails API） | Official | https://store.steampowered.com/app/4251460/ | 2026-12-21（cc=us, l=english） | Pipeworks Studios 开发 / Atari 发行，2026-11-03 发售，Windows；语言表只有 English 带 `*`（languages with full audio support），FR/IT/DE/ES/JA/KO/简中/繁中不带星号；商店描述未提音频设置或音量选项 |
| Steam 置顶帖「How to submit bug reports」 | Official | https://steamcommunity.com/app/4251460/discussions/1/563672356459130511/ | 2026-12-21（11-02 发帖） | 官方 Bug Reporting 置顶：要求 PC 配置、游戏版本/build、现象、复现步骤、截图、频率；一条报告一个问题；补充信息回复在原帖下 |
| Steam 讨论「Audio not working.」（含开发者回复） | Community（含开发者） | https://steamcommunity.com/app/4251460/discussions/1/563676326119082157/ | 2026-12-21（12-14 发帖，12-15 / 12-16 回复） | OP：片头有声音，进主菜单后无声。开发者 carfries（12-15）链接一篇 Steam 评测并写：`Playing the game in full screen may resolve the problem for now but we are working on resolving the issue causing this.` OP（12-16）：`I have just tried this now and no. It does not fix the issue for me.` |
| Steam 讨论「sound error」（含开发者回复） | Community（含开发者） | https://steamcommunity.com/app/4251460/discussions/1/563672611394964803/ | 2026-12-21（11-03 发帖，11-04～11-14 共 7 条评论） | OP：游戏运行中突然静音，试过校验文件/换输出设备。carfries（11-04）问设备与 `Are you playing in windowed full screen?`；OP（11-04）全屏、声音随机停、`Edit: the Hotfix didn't fix it it is still having the issues`；Aleksandar（11-08）：`Thank you for sharing all this info. I have logged it with the development team.`；另一玩家（11-14）同症状（RTX 3060 / i7-10700K / 16GB） |
| Steam 讨论「No Sound」（含开发者回复） | Community（含开发者） | https://steamcommunity.com/app/4251460/discussions/1/563673245657698859/ | 2026-12-21（11-11 发帖，11-12 / 12-14 回复） | GTX 1060 / Win10 / 耳机：`The game's opening cinematic and sound effects play fine, but once the game itself starts, there is no sound at all.`；carfries（11-12）：`Thank you for sharing! We will look into this!`；12-14 回复追问有没有修 |
| Steam 讨论「Sound not working」 | Community | https://steamcommunity.com/app/4251460/discussions/0/563671973816885310/ | 2026-12-21（10-28 发帖，11-11 / 11-26 回复） | demo 期：片头正常、进主菜单后全静音（GTX 1060 / Windows / 耳机）；试过校验文件、音量合成器、耳机+扬声器、`-dx11` 均无效；11-11 同症状；11-26 称有声音但音乐偏小 |
| Steam 讨论「is anyone not getting sound?」（含开发者回复） | Community（含开发者） | https://steamcommunity.com/app/4251460/discussions/0/567048404945086022/ | 2026-12-21（10-15 发帖，7 回复至 12-03） | OP：`no sound or music is playing`。开发者 ryanatari（10-15）：`We aren't aware of any audio bug issues but can try to investigate. Would you be able to drop system specs?`；回复称哥斯拉原子吐息与基多拉飞行音效缺失；12-03 回复称降分辨率后修好、疑 4K+HDR+声音走 HDMI 线过载 |
| Steam 讨论「No audio when I insert a controller」 | Community | https://steamcommunity.com/app/4251460/discussions/0/564797531878410282/ | 2026-12-21（10-24 发帖，10-27 回复） | demo 期：接 Xbox 360 手柄音频断，拔掉恢复，重开游戏带手柄无声；OP 编辑称把接收器/手柄插到机箱后置 USB 口 `(seemingly) fixed it`；回复建议 `CTRL+WIN+V` 查输出设备 |
| Steam 讨论「audio bug」 | Community | https://steamcommunity.com/app/4251460/discussions/0/567048404945110599/ | 2026-12-21（10-15 发帖并回复） | 游戏中拔插 OEM PS4 手柄（microUSB）导致全静音；OP 编辑：`it routes to headphone jack and can't be fixed unless relaunched.`；回复称改输出即可 |
| Steam 讨论「Please fix the audio」（含开发者回复） | Community（含开发者） | https://steamcommunity.com/app/4251460/discussions/1/563674159937739542/ | 2026-12-21（11-24 发帖，12-01 回复） | OP：母舰 `a reverberating warbler that increases in intensity and frequency as the match goes on`（原文 this reverberating warbler），怕伤扬声器；carfries（12-01）问设备详情与是否每次都发生 |
| Steam 讨论「Orga's sound effects are too loud compared to others」（含开发者回复） | Community（含开发者） | https://steamcommunity.com/app/4251460/discussions/1/563673525951771409/ | 2026-12-21（11-16 发帖，11-16 / 11-23 回复） | Orga 咆哮/低吼 `overwhelms the other kaiju's sound effects`；carfries 问设备，OP 称 Steam 版、音效明显更响；carfries（11-23）：`Thanks for letting us know, we'll take a look.` |
| Steam 讨论「Mecha Godzilla Has Volume Spikes」（含开发者回复） | Community（含开发者） | https://steamcommunity.com/app/4251460/discussions/1/563672718159381554/ | 2026-12-21（11-08 发帖，11-08 / 11-09 回复） | OP：`Mecha Godzilla has incredibly loud spikes in volume during things like throws and especially during Rage start.`；Aleksandar（11-08）要视频确认是否有意；OP（11-09）发视频，确认 Rage 起手尖峰，投技尖峰未能复现 |
| Steam 讨论「Game forcing itself to alt-tab lose focus in fullscreen」（含开发者回复） | Community（含开发者） | https://steamcommunity.com/app/4251460/discussions/1/563674514368544690/ | 2026-12-21（11-24 发帖，12-01 回复） | 独占全屏几秒后自动 alt-tab 失焦、`all audio cutting out`；carfries（12-01）要系统信息/驱动/显示器/overlay/复现/日志，问 `Does it still happen in borderless windowed mode?`，建议试无边框窗口、关 overlay、更新显卡驱动 |
| Steam 讨论「Mechagodzilla Messed Up Animations and Sounds」（含开发者回复） | Community（含开发者） | https://steamcommunity.com/app/4251460/discussions/1/563673016381610398/ | 2026-12-21（11-10 发帖，11-16 回复） | 误用音效：Jet Sweep 用哥斯拉 growl 代替推进器声；Double Hammerslam 用平成机械哥斯拉吼声；被击飞用平成机械哥斯拉惨叫；Black 皮肤同样受影响；carfries（11-16）：`I'll share this with the team and they will take a look.` |
| Steam 讨论「Orga's sound」 | Community | https://steamcommunity.com/app/4251460/discussions/0/563673016381534788/ | 2026-12-21（11-10 发帖，0 回复） | Orga 获胜后长吼在 outro 叠加成拖长循环 |
| Steam 讨论「Audio Feedback」 | Community | https://steamcommunity.com/app/4251460/discussions/0/564797531878762556/ | 2026-12-21（10-26 发帖，0 回复） | Gigan 完全不发声/不吼；Ghidorah 吼声应是平成基多拉的声音 |
| Steam 讨论「Japanese Audio and English text」 | Community | https://steamcommunity.com/app/4251460/discussions/0/563672718159298338/ | 2026-12-21（11-07 发帖，0 回复） | 问能否日语音频+英文字幕，喜欢日语播报员，问有没有 mod |
| Steam 评测（开发者 12-15 在帖中链接） | Community | https://steamcommunity.com/profiles/76561198092493513/recommended/4251460/ | 2026-12-21（11-03 发帖并编辑） | 11-03 评测称主菜单和战斗都无声只有过场有声，编辑追加：`{issue has been resolved } change the game to full screen mod and it helped` |

搜索侧备注：用 Steam 讨论区搜索 `audio`（9 个主题）与 `sound`（9 个主题），逐一抓取 2026-12-21 页面并解析 OP/回复/日期与 `commentthread_author_developer` 标记；另外抓取 General Discussions 与 Bug Reporting 第 1 页（2026-12-21），确认最新主题到 12-21，音频类最新仍是「Audio not working.」（12-14→12-16）与「No Sound」（11-11→12-14 发帖，12-14 有新回复），无更新的音频帖。前一日（12-20）日志 §7 已把音频/无声簇列为候选；本轮据此立页。Steam News API 复查官方公告仅 3 条（10-15 demo、11-3 VSync、11-4 音频输出设备）。`keyword-results/godzillamelee-gsc-gaps.md` 该新建只有 3 条「two largest cities」观察项（已落在 `stages-guide` 关键词），`keyword-results/godzilladestroyallmonstersmeleeremastered.md` 无 audio/sound 词；本轮从玩家反馈一手帖选题。Steam 评测 API 本轮未使用；只用开发者链接的那一篇 Steam 评测页（直接抓取）。Reddit 未用（前几轮记 Blocked）。未点名任何玩家 ID；正文与表格只引开发者名（carfries / Aleksandar / ryanatari，页面带 Steam 开发者标记）。

## 2. 所选问题

**「Godzilla Melee Remastered 没声音/音频不工作怎么修：片头有声进菜单后全静音、战斗里随机断音、手柄接入后音频被路由到耳机口、独占全屏 alt-tab 断音、4K HDR 降分辨率、官方 11/4 hotfix 修的是 Steam 选错音频输出设备、12/15 开发者说全屏可作为临时办法且在修、12/16 玩家说全屏没用、音量尖峰/音效错误（Orga/Mecha Godzilla/Mothership/Mechagodzilla）、日语语音+英文字幕是否支持、怎么提交有用的 bug report」**——高频且具体（Steam 讨论区 `audio`/`sound` 搜索各 9 个主题；10-15→12-16 持续有帖；多个帖有开发者回复，最新 12-15 开发者回复、12-16 玩家反馈），现有 15 篇（含昨日 `achievements-guide`）没有音频/声音专页：4 篇只在 11/4 hotfix 引文里顺带出现「wrong Audio output device」，`faq-content` / `controller-rebinding-guide` 均未讲无声、断音、音量尖峰或语言音频。本页按官方源（Steam News API、公告页、商店语言表、官方置顶报 bug 帖）与社区/开发者回复分层呈现，不把玩家报告或单一报告写成官方结论。

## 3. 新页

- slug：`audio-sound-fix-guide`
- 文件：`godzillameleewiki/content/guides/audio-sound-fix-guide.md`
- title（52 字符）：`Godzilla Melee Remastered No Sound Fix & Audio Guide`
- description（154 字符）：`Godzilla Melee Remastered audio not working? Why sound cuts out after the intro, the official 11/4 hotfix, the fullscreen workaround, and loud SFX causes.`
- 字数：正文 1,497 词（去 frontmatter，按空白分词；`lint-guides` 拉丁词口径 1,366 词）；首段 50 词；单 H1（模板由 title 渲染，正文无 `#`；线上 H1=1）；H2 共 9 个
- 非文字元素（2 个）：
  1. 原创 SVG 流程图 `public/images/godzilla-audio-sound-fix-flow.svg`（1200×720，含 `<title>`/`<desc>`；英文图内文字：4 步流程「Update the game → Check output → Try full screen → Still silent?」+ 底部官方时间线；正文 `![alt](/images/godzilla-audio-sound-fix-flow.svg)` 嵌入，带 alt 与图注；原创示意图，非游戏截图、非 AI 游戏画面）
  2. 6 行数据表「Symptom | What players report | Official / developer status | Source」（4 列 6 行：过场有声后静音、中途断音、原子吐息/基多拉飞行音效缺失、手柄连接导致静音/跳耳机口、独占全屏 alt-tab 断音、4K HDR 丢声）
- related（块状数组，6 个）：controller-rebinding-guide / beginner-guide / faq-content / achievements-guide / controls-guide / online-multiplayer-guide（6 个 slug 均存在）
- 正文内链 6 处 / 6 个不同落点（controller-rebinding-guide、controls-guide、beginner-guide、achievements-guide、online-multiplayer-guide、faq-content，均存在）

## 4. 来源清单（页面 frontmatter `sources`，共 21 条：官方 4 / 社区 16 / 编辑 1）

- Official — Steam 公告「Hotfix - 11/4/2026」`https://steamcommunity.com/games/4251460/announcements/detail/708913699377644294`（2026-11-04 发布；2026-12-21 经 Steam News API 与公告页）：损坏存档锁角色名单 + `Fixes an issue with Steam using the wrong Audio output device.`
- Official — Steam 公告「Hotfix - 11/3/2026」`https://steamcommunity.com/games/4251460/announcements/detail/708913061799398879`（2026-11-03 发布；2026-12-21 访问）：`VSync is now set to 'On' by default.`；News API 共 3 条公告（10-15 demo、11-3、11-4），之后无更晚公告。
- Official — Steam 商店页 `https://store.steampowered.com/app/4251460/`（2026-12-21 appdetails cc=us l=english）：Pipeworks Studios / Atari，2026-11-03 发售，Windows；语言表仅 English 带 `*`（full audio support），其余 8 种语言不带星号；描述未提音频设置/音量滑条。
- Official — Steam 置顶帖「How to submit bug reports」`https://steamcommunity.com/app/4251460/discussions/1/563672356459130511/`（2026-11-02 发帖；2026-12-21 访问）：报 bug 要素与「先搜已有帖、一条一个问题」。
- Community（含开发者回复）— 「Audio not working.」`.../discussions/1/563676326119082157/`（12-14 发帖，12-15 开发者 carfries 回全屏 workaround，12-16 OP 说无效）。
- Community（含开发者回复）— 「sound error」`.../discussions/1/563672611394964803/`（11-03 发帖，7 评论；carfries 11-04 问全屏、Aleksandar 11-08 已记入开发团队；OP 称 11/4 hotfix 未修好）。
- Community（含开发者回复）— 「No Sound」`.../discussions/1/563673245657698859/`（11-11 发帖；carfries 11-12；12-14 追问修复）。
- Community — 「Sound not working」`.../discussions/0/563671973816885310/`（10-28 demo 帖，试过校验/音量合成器/两输出/-dx11）。
- Community（含开发者回复）— 「is anyone not getting sound?」`.../discussions/0/567048404945086022/`（10-15，7 回复；ryanatari 10-15；原子吐息/基多拉飞行音效缺失；12-03 降分辨率）。
- Community — 「No audio when I insert a controller」`.../discussions/0/564797531878410282/`（10-24 demo；Xbox 360 手柄；后置 USB 口；Ctrl+Win+V 查输出）。
- Community — 「audio bug」`.../discussions/0/567048404945110599/`（10-15；PS4 手柄 microUSB 拔插静音、路由到耳机口、需重开）。
- Community（含开发者回复）— 「Please fix the audio」`.../discussions/1/563674159937739542/`（11-24 母舰 warbler；carfries 12-01 问设备）。
- Community（含开发者回复）— 「Orga's sound effects are too loud compared to others」`.../discussions/1/563673525951771409/`（11-16；carfries 11-23 会看）。
- Community（含开发者回复）— 「Mecha Godzilla Has Volume Spikes」`.../discussions/1/563672718159381554/`（11-08；Aleksandar 要视频；11-09 OP 发视频、Rage 起手尖峰、投技尖峰未复现）。
- Community（含开发者回复）— 「Game forcing itself to alt-tab lose focus in fullscreen」`.../discussions/1/563674514368544690/`（11-24；独占全屏 alt-tab + 断音；carfries 12-01 问无边框窗口是否复现）。
- Community（含开发者回复）— 「Mechagodzilla Messed Up Animations and Sounds」`.../discussions/1/563673016381610398/`（11-10；误用音效清单；carfries 11-16 转交团队）。
- Community — 「Orga's sound」`.../discussions/0/563673016381534788/`（11-10；outro 长吼循环，0 回复）。
- Community — 「Audio Feedback」`.../discussions/0/564797531878762556/`（10-26；Gigan 无声、基多拉吼声不对，0 回复）。
- Community — 「Japanese Audio and English text」`.../discussions/0/563672718159298338/`（11-07；日语音频+英文字幕，0 回复）。
- Community — Steam 评测（开发者 12-15 链接）`https://steamcommunity.com/profiles/76561198092493513/recommended/4251460/`（11-03 发帖并编辑：全屏模式 helped）。
- Editorial — 排查顺序、症状表、时间线、SVG 与建议为编辑整理；官方结论标 `[Official]`，社区帖及其中的开发者回复标 `[Community]`，单帖/未确认结果标 `[Unconfirmed]`。

**事实处理**：官方只确认「Steam News 共 3 条公告、11/3 只改 VSync、11/4 修 Steam 用错音频输出设备、11/4 后无更晚公告」「商店语言表仅英文带 full audio 星号」「官方置顶报 bug 要点」。开发者回复（carfries / Aleksandar / ryanatari）均逐字核对抓取到的评论原文，正文标注为社区帖内开发者回复并给 [Community]，不写成官方公告。玩家报告与偏方标 [Community]；单一报告（降分辨率、无边框窗口）标 [Unconfirmed]；明确写「截至 2026-12-21 无官方音量/音效修正补丁」。未点名任何玩家 ID；引文逐条核对原帖（已修正一处把 `this reverberating warbler` 误写成 `a reverberating warbler` 的引文，重建并重新部署后线上确认）。未编造日期、回复数、数值或开发者原话。

## 5. 验证结果

| 项 | 命令 | 结果 |
|----|------|------|
| 可扩校验 | `node scripts/expansion-targets.mjs --verify godzillameleewiki` | ✅ exit 0（PV30=1148 状态=加码） |
| 本地静态检查 | title 52 / description 154 / 正文 1,497 词（lint 口径 1,366）/ 首段 50 词 / related 块状数组 6 项 / 内链 6 处 6 个落点均存在 / 1 张表 6 行 + SVG XML 合法（xmllint） | ✅ 通过 |
| lint-guides | `node scripts/lint-guides.mjs godzillameleewiki` 与 `--changed` | ✅ exit 0，0 ERROR / 1 WARN（`audio-sound-fix-guide.md`「正文没有 markdown H1」，本站模板由 title 渲染 H1、正文无 `#`，属预期；整站 16 篇均同此 WARN；线上 H1=1） |
| 模板残留 | `node scripts/check-site-residue.mjs godzillameleewiki` | ✅ exit 0，无残留 |
| seo-check（本地） | `node scripts/seo-check.mjs --site godzillameleewiki` | ✅ exit 0，ERROR 0 / WARN 1（存量 S-CANONICAL-STATIC） |
| 广告位（render） | `node scripts/check-ad-slots.mjs godzillameleewiki` | ✅ exit 0，通过 1/1 |
| 构建 | `cd godzillameleewiki && pnpm install && pnpm build`（两次，第二次在措辞修正后） | ✅ exit 0（Already up to date），Compiled successfully，29/29 静态页（原 28），含 `/guides/audio-sound-fix-guide`；构建 HTML H1=1、`<title>` 含新标题、`<tr>` 7（表头+6 行）、图片带 alt、`container-` 1 |
| 部署（首次） | `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" ./deploy-wiki-site.sh godzillameleewiki` | ✅ exit 0；首次 `Not authorized` 由脚本 `vercel whoami` 刷新后自动重试成功（脚本行为，未手工绕过）；新部署 `https://godzillameleewiki-9xl3zmxns-zhaoq0103s-projects.vercel.app`；`vercel inspect` 3 次取不到 alias；`rootDirectory PATCH 失败（token 过期？）— 忽略` |
| 部署（措辞修正后重部署） | 同上 | ✅ exit 0；新部署 `https://godzillameleewiki-acwhf5ubf-zhaoq0103s-projects.vercel.app`；`vercel inspect` 3 次取不到 alias；`logs/deploy-log.jsonl` 追加两条 `status:"ok"` |
| 线上验证（新页，最终版） | `dig @1.1.1.1 +short godzillameleewiki.vercel.app A`（216.198.79.67 / 64.29.17.67；重查时 216.198.79.3 等）+ `curl --resolve godzillameleewiki.vercel.app:443:216.198.79.3 https://godzillameleewiki.vercel.app/guides/audio-sound-fix-guide` | ✅ HTTP 200（83,518 bytes）；`<title>` 含 `Godzilla Melee Remastered No Sound Fix &amp; Audio Guide`；meta description 命中（154 字符）；canonical 指向自身；H1 计数 1；修正后关键文本命中（`audio-routing problem`、`this reverberating warbler`、`which the store uses to mark full audio support`、`a fresh "No Sound" reply`），旧措辞 `trace to an audio-routing bug` 已不在；`<tr>` 7；`id="container-` 1（`container-` 2 处）；图片 alt 命中；Article JSON-LD 存在 |
| 线上验证（SVG） | 同上 `--resolve` 抓 `/images/godzilla-audio-sound-fix-flow.svg` | ✅ HTTP 200，`content_type: image/svg+xml`（10,569 bytes），含 `<svg` |
| sitemap | 生产域 `/sitemap.xml` | ✅ HTTP 200，24 条 URL（原 23 → 24），含 `/guides/audio-sound-fix-guide` |
| /guides 列表 | 生产域 `/guides` | ✅ HTTP 200，页面列出 `/guides/audio-sound-fix-guide` |
| seo-check（线上） | `node scripts/seo-check.mjs --site godzillameleewiki --live --report logs/seo-fix-godzillameleewiki.md` | ✅ exit 0，ERROR 0 / WARN 9（均为存量：L-CANONICAL×4、L-TITLE-LEN×3、S-CANONICAL-STATIC×1、L-DESC-LEN×1；无新页 ERROR）；报告写入 `logs/seo-fix-godzillameleewiki.md`（按 CLAUDE.md 产物目录规则用 logs/ 而非 `.agent/`，且无结构层 ERROR 需交修复清单） |
| 广告位（线上） | `node scripts/check-ad-slots.mjs godzillameleewiki --live` | ✅ exit 0，通过 1/1 |
| 仪表盘注册 | `node scripts/check-dashboard-registry.mjs --site godzillameleewiki` | ✅ exit 0，已注册（未改动任何配置） |
| QA quick | 本文件 §6 | ✅ PASS：无虚构、无残留、标注齐全、与现有页一致、内链/related 均存在、线上 200 |

## 6. QA quick 自检

- **模式**：quick（仅本轮新增 1 篇）
- **范围**：`godzillameleewiki/content/guides/audio-sound-fix-guide.md` + `public/images/godzilla-audio-sound-fix-flow.svg`
- **虚构检测**：所有具名实体、引文与主张均能回到 21 条 frontmatter 来源——Steam News API（3 条公告、11/3 VSync、11/4 音频输出设备与存档修复、11/4 后无更晚公告）、Steam 商店 appdetails（开发商/发行商/发售日/语言表星号）、官方置顶报 bug 帖、15 个 Steam 讨论区线程与 1 篇 Steam 评测正文；逐条核对引文原文（`Fixes an issue with Steam using the wrong Audio output device.`、`Playing the game in full screen may resolve the problem for now but we are working on resolving the issue causing this.`、`I have just tried this now and no. It does not fix the issue for me.`、`Thank you for sharing all this info. I have logged it with the development team.`、`We will look into this!`、`We aren't aware of any audio bug issues but can try to investigate.`、`overwhelms the other kaiju's sound effects`、`Thanks for letting us know, we'll take a look.`、`incredibly loud spikes in volume during things like throws and especially during Rage start`、`this reverberating warbler that increases in intensity and frequency as the match goes on`、`change the game to full screen mod and it helped`、`Does it still happen in borderless windowed mode?` 等），未编造引文、日期、回复数或开发者原话；开发者回复只出现在其真实所在社区帖并标 [Community]；单一报告标 [Unconfirmed]；未声称官方已修断音问题，明确写 12/15 开发者仍在修、截至 12/21 无更晚公告。
- **一致性**：与 `achievements-guide`（11/4 hotfix 含 wrong Steam audio output device）、`controller-rebinding-guide`（11/4 hotfix、控制器话题）、`online-multiplayer-guide`（11/4 hotfix 公告）表述一致并回链；未修改任何其他 guide。
- **残留**：`check-site-residue.mjs` exit 0；grep 无 TODO/FIXME/lorem/中文标记/他站游戏名。
- **诚实标注**：官方 / 含开发者回复的社区帖 / 社区 / 编辑分层明确；单一报告的降分辨率、无边框窗口标 [Unconfirmed]；官方无说明处均标玩家报告。
- **内部链接**：正文内链 6 处、6 个不同落点（controller-rebinding-guide、controls-guide、beginner-guide、achievements-guide、online-multiplayer-guide、faq-content，均存在）；related 6 项均存在且为块状数组。
- **基建健康**：本地 seo-check exit 0（ERROR 0 / WARN 1，存量）；--live exit 0（ERROR 0 / WARN 9，均为存量）；check-ad-slots render/live 均 exit 0；lint exit 0（仅本站模板口径 h1 WARN）；build exit 0（29/29）；deploy 两次均 exit 0；新页线上 HTTP 200、H1=1、title/description 命中、canonical 指向自身、`container-` 2 处、`<tr>` 7；SVG 线上 200 image/svg+xml；sitemap 含新页（24 条）；/guides 列出新页；dashboard 已注册、GA4 ID 仍在 `lib/seo-config.ts`、GSC 验证文件仍在 `public/`。
- **结论**：✅ PASS（0 阻断 / 0 新增 ERROR；lint 1 条 WARN 为本站模板口径预期项）

## 7. 备注 / 需主 Agent 或人工处理

- **部署过程**：按前几轮做法用 `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs"` 运行部署脚本，共部署两次（非失败重试：首次部署成功后自查发现 4 处措辞需收紧——开头 `Most...trace to` 改为 `usually describe`、引文 `a reverberating warbler` 修正为原文 `this reverberating warbler`、语言表措辞、时间线 12 月表述——改完重建并重部署）。两次均 exit 0：首次触发脚本内置的 `Not authorized` 自动刷新重试并成功；`vercel inspect` 两次都 3 次取不到生产别名，均提示 `rootDirectory PATCH 失败（token 过期？）— 忽略`；生产域内容级验证已确认最终版本生效（HTTP 200 83,518 bytes + H1=1 + 修正后文本命中 + 旧措辞不在 + SVG 200 + sitemap 24 条含新 slug + /guides 列出新页）。新部署地址：首次 `https://godzillameleewiki-9xl3zmxns-zhaoq0103s-projects.vercel.app`，最终 `https://godzillameleewiki-acwhf5ubf-zhaoq0103s-projects.vercel.app`。**未手工绕过部署脚本。**
- **seo-fix 报告路径**：任务写的是 `--report .agent/seo-fix-godzillameleewiki.md`，但项目 CLAUDE.md 规定 `.agent/` MUST NOT 放产物、且 `docs/agents/04` 写明报告用 `logs/seo-fix-<site>.md`（前几轮也是 logs/），故用 `logs/seo-fix-godzillameleewiki.md`；本轮 seo-check exit 0（ERROR 0），无结构层 ERROR 需交修复清单。`.agent/` 未新增任何文件。
- **lint-guides WARN**：部署第 0 步及本地 lint 对 `audio-sound-fix-guide.md` 报 `[h1] 正文没有 markdown H1`（本站模板由 title 渲染 H1、正文不写 `#`，属预期、非阻断；整站 16 篇同此 WARN；线上 H1=1）。
- **未暂存 / 未提交**：按任务要求**未执行 git add / git commit**；新增未跟踪文件为 `godzillameleewiki/content/guides/audio-sound-fix-guide.md`、`godzillameleewiki/public/images/godzilla-audio-sound-fix-flow.svg`、本记录 `logs/expand-godzillameleewiki-2026-12-21.md`；`logs/seo-fix-godzillameleewiki.md` 由 `--report` 覆盖、`logs/deploy-log.jsonl` 由部署脚本追加，均由主 Agent 统一提交。注意 `public/` 目录受全局 gitignore 影响，提交时需 `git add -f` 新 SVG（04 Profile 规则）。工作区另有 keyword-results/命中率分析.md、logs/ledger-sync-log.jsonl、logs/daily-scan-run-*.log 等非本轮改动，未触碰。
- **未触碰**：未编辑 `logs/expand-daily.json`、`keyword-results/CANDIDATE-POOL.md`、`lib/seo-config.ts`、`lib/adsterra-zones.ts`、`logs/qa-report.md`、`keyword-results/*` 或任何其他站点页面；未修改任何其他 guide。
- **可留待后续**：①Steam Bug Reporting「Kiryu Challenge mode bug」（12-06→12-14，8 回复含开发者 carfries 与玩家解法：Kiryu 挑战第一战破坏分不能超过 Megalon），可作下一轮候选；②「Stuck in black and white mode」（12-19，2 回复）较小众；③截至 2026-12-21 官方 11/4 之后无音频公告，若后续 hotfix 修断音/音量尖峰，须回写本页；④`faq-content` 等页仍未提音频问题，主 Agent 可决定是否在维护轮加链接指向本页。
