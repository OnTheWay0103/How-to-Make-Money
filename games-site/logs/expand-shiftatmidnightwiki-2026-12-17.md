# 扩充记录 — shiftatmidnightwiki（2026-12-17）

> 任务编号：EXPAND-2026-12-17-shiftatmidnightwiki
> 站点：`shiftatmidnightwiki`（Shift At Midnight，合作恐怖/侦探）
> 结果：built（新增 1 页）

> 准入检查：`node scripts/expansion-targets.mjs --verify shiftatmidnightwiki` → exit 0（PV30=1127，状态=加码）。

## 1. 玩家反馈来源（URL + 抓取日期）

| 来源 | 层级 | URL | 抓取日期 | 关键内容 |
|------|------|-----|----------|----------|
| Steam 讨论区「Audio issues with bluetooth headset」 | Community | https://steamcommunity.com/app/3722330/discussions/0/567052134862822621/ | 2026-11-23 发帖；2026-12-17 抓取 | Shadow：把耳机同时设为声音和麦克风后「mutes all the sounds and music」，只有把游戏麦克风换成别的设备声音才回来；没有别的麦克风可选；「This issue doesn't seem to carry over in other games I play」。0 回复 |
| Steam 讨论区「Audio issue when getting on/off the bus」 | Community | https://steamcommunity.com/app/3722330/discussions/1/581677493394701617/ | 2026-07-22 发帖；2026-12-17 抓取 | Brin（Windows 10、有线耳机）：上下巴士时游戏音频和 PC 其他声音一起静音；「Switching the default audio device back and forth temporarily fixes it until I get on the bus again」。开发者 Jake Kwalee 回复（7-23）：「Ty for the report! Will add to my sheet :)」 |
| Steam 讨论区「Game randomly freezes with loud buzzing/static sound (Co-op)」 | Community | https://steamcommunity.com/app/3722330/discussions/1/581677493394793294/ | 2026-07-23 发帖，回复至 2026-07-31；2026-12-17 抓取 | Tinebra：联机时随机整局卡死，耳机里出现巨大 buzzing/static sound，朋友听不到且正常；只能强退并重玩整天。开发者 Jake Kwalee（7-24）：「ty for the very very detailed report and the vods ill add it to my bug sheet to get it checked out」；7-31 楼主称仍会发生 |
| Steam 讨论区「PC Audio Bug: High pitch ringing in one headphone after gunshots」 | Community | https://steamcommunity.com/app/3722330/discussions/1/581677784229845679/ | 2026-07-26 发帖；2026-12-17 抓取 | Black Cat Detective：与 Entity 枪战后右侧（蓝牙）耳机持续高频耳鸣，持续到下个班次；关机重开耳机后消失 |
| Steam 讨论区「No audio.」 | Community | https://steamcommunity.com/app/3722330/discussions/0/544488820845912317/ | 回复 2026-07-24、2026-08-09；2026-12-17 抓取 | Wuxian（7-24）：「I fixed it by going into windows audio settings, at the top the wrong audio device was selected. that fixed it」；另一人 8-09 称同样问题且尝试无果 |
| Steam 讨论区「no sound」 | Community | https://steamcommunity.com/app/3722330/discussions/1/582804934666394832/ | 2026-08-09 发帖；2026-12-17 抓取 | leftxtwiix：游戏内 0 声音；Windows 设置与设备都对，重装也没用。0 回复 |
| Steam 讨论区「Issue with audio voices.」 | Community | https://steamcommunity.com/app/3722330/discussions/1/581677493394818210/ | 2026-07-23 发帖；2026-12-17 抓取 | Nana（PC/Win11，6 人房）：教程后 / 朋友开局第 2 天后所有人语音对自己静音；换麦、三种输入方式都试过未恢复。开发者 Jake Kwalee（7-25）：「Ty for the report! Will get it checked for you :)」 |
| Steam 讨论区「Audio Issue」 | Community | https://steamcommunity.com/app/3722330/discussions/1/581677493394898227/ | 2026-07-24 发帖；2026-12-17 抓取 | 联机时队友语音随机彻底消失、自己的麦标不亮且对方听到的声音断断续续；「I can only fix it by restarting the game」 |
| Steam 讨论区「Voice chat not working & Game freezes completely with buzzing sound.」 | Community | https://steamcommunity.com/app/3722330/discussions/1/582806239606474523/ | 2026-08-22 发帖；2026-12-17 抓取 | Shutnight：语音双向失效 + 1.5 小时冻结两次（标题含 buzzing sound）；回帖询问是否蓝牙，楼主回复「No, I was using purely wired equipment, no Bluetooth at all.」 |
| Steam 讨论区「Bell audio not working」 | Community | https://steamcommunity.com/app/3722330/discussions/1/581677784229877918/ | 2026-07-26 发帖；2026-12-17 抓取 | Steve Harvey：朋友能听到铃响，自己听不到，重装无效。0 回复 |
| Steam 讨论区「Sounds since Update」 | Community | https://steamcommunity.com/app/3722330/discussions/1/581680955259003377/ | 2026-08-30 发帖；2026-12-17 抓取 | Zateda：8-20 更新后悬停可交互物会触发交互音效两次（未写入新页正文，仅作频次佐证） |
| Steam 商店页（app 3722330） | Official | https://store.steampowered.com/app/3722330/Shift_At_Midnight/ | 2026-12-17（沿用已存记录；本机直连 store 主机超时） | 开发者 Bun Muen / 发行商 Kwalee / 发售 22 Jul 2026；「An online co-op detective horror for up to 3 players」；特性含「Proximity chat」；无音频排障说明 |
| Steam News API（app 3722330，38 条） | Official | https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3722330&count=100&maxlength=0&format=json | 2026-12-17 读取 | 2026-08-20「15 CUSTOMERS + BUG FIXES」：「Added individual volume sliders for each player」「Added cloud saves for Steam」「Lots of various bug fixes and crash fixes」；2026-12-15「MAJOR UPDATE 1.2」以「Many bug fixes and optimizations」结尾并请玩家到官方 Discord 报 bug；38 条公告中无任何公告点名 no sound / 蓝牙 / 巴士静音 / buzzing |
| Steam 公告「MAJOR UPDATE 1.2」 | Official | https://store.steampowered.com/news/app/3722330/view/1851729137134092 | 2026-12-15 发布；2026-12-17 经 Steam News API 复核 | 开发者 Bun Muen；官方 Discord 链接 https://discord.com/invite/shiftatmidnight；无具体音频修复条目 |

GSC 缺口报告（`keyword-results/shiftatmidnight-gsc-gaps.md`，窗口 2026-11-18→12-15）「该写」候选 0 条；本次选题由 Steam 讨论区真实玩家反馈驱动，不依赖 GSC。

## 2. 所选问题

**「Shift At Midnight 没声音 / 音频异常：Windows 输出设备选错、蓝牙耳机同时当麦时游戏静音、上下巴士音频静音、联机 buzzing/static 卡死、枪战后耳机高频耳鸣、联机语音消失」**——现有 79 篇中：
- `voice-chat-mic-setup-guide` 只覆盖**麦克风输入 / 语音聊天**（Windows 权限、默认通信设备、Steam 语音输入、采样率等），全文未提游戏**输出音频**问题；
- 全站无任何页面提及 no sound / Bluetooth headset 静音 / 上下巴士音频静音 / buzzing freeze / 枪战后 ringing；
- 音频问题在 Steam 论坛从 2026-07-22 上线持续到 2026-11-23，共 10+ 个独立讨论帖（本次 12 条社区来源中 10 条直接入 frontmatter），其中 3 个帖子有开发者 Jake Kwalee 亲自回复「已记入 bug sheet / 会检查」；11-23 的蓝牙耳机静音帖是最新一例。属高频、具体、现有页面未覆盖的玩家问题。

## 3. 新页

- slug：`no-sound-audio-issues-guide`
- 文件：`shiftatmidnightwiki/content/guides/no-sound-audio-issues-guide.md`
- title（51 字符）：`Shift At Midnight No Sound & Audio Issues: PC Fixes`
- description（152 字符）：`Shift At Midnight has no sound or audio cuts out? What players report about the Windows output device, Bluetooth headsets, the bus mute bug and buzzing.`
- 字数：正文 1,499 split words（lint 口径字母词 1,410），800–1,500 口径内；首段 56 词；1 个 markdown H1（渲染器丢弃首行，模板输出唯一线上 H1）
- 非文字元素：1 张 6 行数据表（列头：Symptom / Reported / What players say helps / Status，每行对应真实帖文与状态）
- related（块状数组，均存在）：voice-chat-mic-setup-guide / pc-performance-guide / frame-drops-slow-items-fps-guide / mid-game-crash-black-screen-guide / bug-fixes-stuck-items-softlocks / coop-strategy-guide
- 站内上下文链接 4 个目标：voice-chat-mic-setup-guide、mid-game-crash-black-screen-guide、frame-drops-slow-items-fps-guide、pc-performance-guide

## 4. 来源清单（页面 frontmatter `sources`）

- Official — Steam store page（app 3722330）：开发者/发行商/发售日/3 人联机/Proximity chat；无音频排障说明。
- Official — Steam News API（app 3722330，38 条公告）：2026-08-20 加入 per-player volume slider 与 cloud saves；2026-12-15 1.2 仅写「Many bug fixes and optimizations」并引导 Discord 报 bug；无音频修复条目。
- Official — Steam 公告「MAJOR UPDATE 1.2」（2026-12-15）：Discord 报 bug 渠道；无具体音频修复。
- Community — Steam 讨论帖「Audio issues with bluetooth headset」（2026-11-23）。
- Community — Steam 讨论帖「Audio issue when getting on/off the bus」（2026-07-22，含 Jake Kwalee 官方回复）。
- Community — Steam 讨论帖「Game randomly freezes with loud buzzing/static sound (Co-op)」（2026-07-23，含 Jake Kwalee 回复及 7-31 楼主仍有问题）。
- Community — Steam 讨论帖「PC Audio Bug: High pitch ringing in one headphone after gunshots」（2026-07-26）。
- Community — Steam 讨论帖「No audio.」（回复 2026-07-24 / 2026-08-09）。
- Community — Steam 讨论帖「no sound」（2026-08-09）。
- Community — Steam 讨论帖「Issue with audio voices.」（2026-07-23，含 Jake Kwalee 回复）。
- Community — Steam 讨论帖「Audio Issue」（2026-07-24）。
- Community — Steam 讨论帖「Voice chat not working & Game freezes completely with buzzing sound.」（2026-08-22，楼主确认纯有线设备）。
- Community — Steam 讨论帖「Bell audio not working」（2026-07-26）。
- Editorial — 症状表、修复顺序与 FAQ 综合整理。

**来源计数**：14 条 = Official 3 + Community 10 + Editorial 1。
**事实处理**：所有引文逐条取自上述抓取到的 Steam 讨论帖原文（含 OP 与 comments_raw 的开发者回复作者 `Jake Kwalee`）；蓝牙 hands-free 剖面导致静音的机制明确标 `[Unconfirmed]`（仅 1 例玩家报告，无开发者确认）；开发者回复内容原样引用，不做扩写；未给出任何未经来源支持的数值/版本/修复承诺；「6 人房超出设计」引用官方「6 PLAYER LOBBIES + FIXES」公告口径；每处修复均区分「Community fix / Developer logged / 无确认修复」。

## 5. 验证结果

| 项 | 命令 | 结果 |
|----|------|------|
| 准入 | `node scripts/expansion-targets.mjs --verify shiftatmidnightwiki` | ✅ exit 0（PV30=1127 状态=加码） |
| lint（改动页） | `node scripts/lint-guides.mjs shiftatmidnightwiki --changed` | ✅ exit 0，0 ERROR / 2 WARN（2 条 WARN 为存量 all-doppelgangers-list / endings-explained-guide 无 markdown H1，不属本次改动） |
| 模板残留 | `node scripts/check-site-residue.mjs shiftatmidnightwiki` | ✅ exit 0 |
| seo-check（本地） | `node scripts/seo-check.mjs --site shiftatmidnightwiki` | ✅ exit 0，ERROR 0 / WARN 72（均为存量项） |
| 广告位（render） | `node scripts/check-ad-slots.mjs shiftatmidnightwiki` | ✅ exit 0，通过 1/1 |
| 构建 | `cd shiftatmidnightwiki && pnpm install && pnpm build` | ✅ exit 0，`✓ Compiled successfully`，93/93 static pages，`/guides/no-sound-audio-issues-guide` 已生成 |
| 部署 | `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" ./deploy-wiki-site.sh shiftatmidnightwiki` | ✅ exit 0；共部署 2 次（首次 `shiftatmidnightwiki-17ewly9n7-zhaoq0103s-projects.vercel.app`，修订一处 FAQ 来源标注后重部署 `shiftatmidnightwiki-pukjyh8eh-zhaoq0103s-projects.vercel.app`）；HTTP 200；dashboard 已注册 |
| seo-check（线上） | `node scripts/seo-check.mjs --site shiftatmidnightwiki --live --report logs/seo-fix-shiftatmidnightwiki.md` | ✅ exit 0，ERROR 0 / WARN 82；报告已写入 `logs/seo-fix-shiftatmidnightwiki.md` |
| 广告位（线上） | `node scripts/check-ad-slots.mjs shiftatmidnightwiki --live` | ✅ exit 0，通过 1/1 |
| 线上验证（新页） | `dig @1.1.1.1 +short shiftatmidnightwiki.vercel.app A` → 216.198.79.131；`curl --resolve` | ✅ HTTP 200；`<title>Shift At Midnight No Sound &amp; Audio Issues: PC Fixes · Shift At Midnight Wiki</title>`；description 152 字符命中；H1 计数 1；正文标记命中（「Most no-sound cases」/「Audio issues with bluetooth headset」/「buzzing/static」/「voice chat off」/「Bottom Line」）；页面广告容器 1 个 |
| sitemap | `curl --resolve .../sitemap.xml` | ✅ HTTP 200，88 条 `<loc>`（昨日 87 +1），含 `no-sound-audio-issues-guide`；`/guides` HTTP 200 且含该 slug |
| QA quick | 本记录 §6 | ✅ PASS |

## 6. QA 结论（quick 自检）

**QA 结果: ✅ PASS**（新增 1 篇；0 阻断，0 警告）

- **Residue**：`check-site-residue` exit 0；新文件无占位符/他站残留；grep 无中文泄漏（全英文）。
- **编造检测**：新页中每处人物（Shadow、Brin、Tinebra、Black Cat Detective、Wuxian、leftxtwiix、Nana、Shutnight）、开发者（Jake Kwalee）、引文、日期均与本次抓取的 Steam 讨论帖原始 HTML / comments_raw 逐条核对一致；无虚构数值、Boss、价格；蓝牙剖面机制、各 bug 成因均标 `[Unconfirmed]` 或标为社区报告。
- **内部链接与 related**：related（6 个）与正文站内链接（4 个目标）全部存在；related 为块状数组（lint 已验）。
- **写作规格**：title 51 字符（40–60）；description 152 字符（140–160）；markdown H1 = 1；首段 56 词（40–60）；正文 1,499 split words / 1,410 lint words（800–1,500）；非文字元素 = 6 行数据表（≥5 行有列头）。
- **来源**：frontmatter `sources` 14 条 = Official 3 + Community 10 + Editorial 1，满足 ≥2 独立来源且 ≥1 官方。
- **基建**：build exit 0；线上新页 200；H1=1；title/description 命中；sitemap 含新 slug；攻略页广告容器恰 1 个；`seo-check --live` exit 0 ERROR 0 / WARN 82；`check-ad-slots --live` exit 0。
- **一致性**：新页与 `voice-chat-mic-setup-guide` 的分工明确（输入 vs 输出）并互相链接；「6 人房非设计人数」与 `multiplayer-faq-guide` 口径一致；未改其他攻略页。

## 7. 备注 / 需主 Agent 或人工处理

- **部署过程**：共部署 2 次（第 1 次 `shiftatmidnightwiki-17ewly9n7-zhaoq0103s-projects.vercel.app`；修正 FAQ 一处来源标注 `[Official]`→`[Official][Community]` 后重建并重新部署为 `shiftatmidnightwiki-pukjyh8eh-zhaoq0103s-projects.vercel.app`）。脚本内 `vercel inspect` 3 次仍取不到生产别名（显示「未知」），但生产域已用 `curl --resolve` 做内容级验证（新页 200 + 更新后的正文标记 + title/H1 + sitemap 88 条含新 slug），alias 实际正确。`rootDirectory PATCH` 仍报失败，脚本按设计忽略。`logs/deploy-log.jsonl` 由部署脚本自动追加 2 行。
- **store 可达性**：本机直连 `store.steampowered.com` 超时，Steam 商店页事实沿用站内已存官方记录（2026-12-15/16 抓取），公告与讨论帖经 `api.steampowered.com` 与 `steamcommunity.com` 当日实抓复核。
- **扩充记录位置**：按项目 `CLAUDE.md` 规则，运行产物放 `logs/`；本记录落在 `logs/`。
- 未做 git commit/push（按任务 MUST NOT，由主 Agent 统一提交）。
- 未触碰 `lib/seo-config.ts`、`lib/adsterra-zones.ts`、广告代码、`logs/expand-daily.json`、`logs/qa-report.md`、`keyword-results/CANDIDATE-POOL.md`，未写候选池/发现/选择文档，未改其他攻略页，未碰其他站点。
