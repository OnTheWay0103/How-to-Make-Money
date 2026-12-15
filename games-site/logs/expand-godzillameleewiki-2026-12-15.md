# 扩充记录 — godzillameleewiki（2026-12-15）

> 任务编号：EXPAND-2026-12-15-godzillameleewiki
> 站点：`godzillameleewiki`（Godzilla: Destroy All Monsters Melee Remastered，怪兽格斗）
> 结果：built（新增 1 页）

## 1. 玩家反馈来源（URL + 抓取日期）

| 来源 | 层级 | URL | 抓取日期 | 关键内容 |
|------|------|-----|----------|----------|
| Steam 讨论区「We need a button to cycle locked enemy」 | Community | https://steamcommunity.com/app/4251460/discussions/0/563675462409508931/ | 2026-12-15 | Matias（12-07）：「I can't choose which enemy I'm fighting, target lock sucks. We just need a button to cycle through enemies」；Quibz（12-10）：「the only ick Ive had with the game being a little too true to the age it comes from」 |
| Steam 讨论区「FIX. THE. GAME.」 | Community | https://steamcommunity.com/app/4251460/discussions/0/563675462409628690/ | 2026-12-15 | Matias（12-08）把「Kaiju lock-on system」列为「Top priority」，要求清晰锁定提示与切换目标键；strwbz（12-10）回复：左扳机可在战斗中关闭 lock-on，「you can turn where you're looking with right stick」，键盘「JKLI」，并可小幅调镜头 |
| Steam 讨论区「SO MUCH BS」 | Community | https://steamcommunity.com/app/4251460/discussions/0/563675462409513270/ | 2026-12-15 | Matias（12-07）：锁定下拳脚仍打空、朝向错误、镜头距离限制移动/拾取；回复（12-07/12-10）：有场地边界（防逃跑、避免镜头拉太远），把对手屏幕外拉扯是战术 |
| Steam 讨论区「Should a human actually looked this "remaster" over before shipping?」 | Community | https://steamcommunity.com/app/4251460/discussions/0/563672718158991473/ | 2026-12-15 | a slow hippie（11-05）：「The lack of being able to select which Kaiju you are actually fighting or building you wanna pick up」 |
| Steam 讨论区「CONCENTRATE ALL FIRE ON GODZILLA」 | Community | https://steamcommunity.com/app/4251460/discussions/0/563673525951560569/ | 2026-12-15 | CoolyCooly（11-14）：「Why is there no invert head movement, nor sensitivity slider? I can hardly hit my intended target without flailing the beam around at warp speed」 |
| Godzilla Melee Wiki — Controls | Community | https://godzilladestroyallmonsters.wiki/guides/controls/ | 2026-12-15 | 预发布控制映射（2026-08-30 更新）；右摇杆/鼠标=头部/光束瞄准，L2/LT=蹲/跑；未列 lock-on 开关或切目标键；自述「Pipeworks has not posted a final control card for every 2026 SKU」 |
| Wikizilla — 2002 原版 Gameplay | Community | https://wikizilla.org/wiki/Godzilla:_Destroy_All_Monsters_Melee | 2026-12-15 | 2002 原版：自动面向最近敌人、L 键跑动不受敌人位置影响、C 摇杆手动瞄准头部、多数光束自动瞄准最近敌人、按住跳跃可自动瞄准空中敌人 |
| PlayStation Blog fighter guide | Official | https://blog.playstation.com/2026/11/02/godzilla-destroy-all-monsters-melee-remastered-fighter-guide/ | 2026-12-15 | 官方 12 kaiju 特性说明；Anguirus 格挡因转身动画较慢；无 lock-on/切目标/镜头选项描述 |
| Atari 新闻稿「Remastered Unleashes Today」 | Official | https://www.gamespress.com/zh-TW/Godzilla-Destroy-All-Monsters-Melee-Remastered-Unleashes-Today | 2026-12-15 | 11-03 发售、平台、$29.99、Pipeworks/Atari、online matchmaking；无 lock-on/瞄准系统描述 |

搜索侧备注：WebSearch 结果还提到 PlayDome（匈牙利文评测）与 Xboxygen（法文评测）批评 lock-on/镜头，但直接抓取分别超时与 403，未写入页面 frontmatter 来源；仅作为「社区外也有同类反馈」的旁证。Steam 评测 API 返回空、Reddit 被拦（Blocked），故以 Steam 讨论区一手帖子为主。

GSC 缺口报告（`keyword-results/godzillamelee-gsc-gaps.md`，窗口 2026-11-16→12-13）「该写」0 条，本次为**玩家反馈驱动**扩充，不依赖 GSC 强缺口。

## 2. 所选问题

**「Godzilla Melee Remastered 的锁敌 / 自动面向 / 镜头与「为什么攻击总打空」」**——现有 9 篇攻略（all-characters / beginner / combat-mechanics / controls / faq / sightings / stages / tier-list / unlock-all-monsters）**没有任何一节**讲 lock-on、切换目标、关闭锁定、右摇杆瞄准或镜头限制；`controls-guide` 只列六动作输入表并声明不提供逐平台按键，`combat-mechanics-guide` 仅出现「target」作为通用词。Steam 综合讨论区（共 15 帖）里 lock-on / 镜头相关帖 4 帖（含 3 帖由同一主力玩家发起，另有不同玩家回复与「选不了打哪个怪兽」帖）、光束瞄准帖 1 帖，属真实、具体、未被现有页独立覆盖的高频问题。

## 3. 新页

- slug：`lock-on-targeting-guide`
- 文件：`godzillameleewiki/content/guides/lock-on-targeting-guide.md`
- title（53 字符）：`Godzilla Melee Remastered Lock-On, Camera & Targeting`
- description（155 字符）：`Why attacks miss in Godzilla Melee Remastered: how lock-on and auto-facing work, turning lock-on off, right-stick aiming, camera limits and player reports.`
- 字数：正文 1,315 词（去 frontmatter，`awk` wc -w）；首段 60 词；单 H1（模板由 title 渲染，正文无 `#`；线上 H1=1）
- 非文字元素：7 行数据表（「Lock-On and Camera Claims: Confirmed vs. Reported」，9 行 markdown 表格）
- related（块状数组）：controls-guide / combat-mechanics-guide / beginner-guide / stages-guide / faq-content（5 个 slug 均存在）

## 4. 来源清单（页面 frontmatter `sources`）

- Official — PlayStation Blog fighter guide（2026-11-02 发布，2026-12-15 抓取）：12 kaiju 特性；Anguirus 转身动画导致格挡慢；无 lock-on 系统描述。
- Official — Atari 新闻稿（2026-11-03 发布，2026-12-15 抓取）：平台、$29.99、Pipeworks/Atari、online matchmaking；无瞄准/镜头系统描述。
- Community — Steam「We need a button to cycle locked enemy」（2026-12-07，2026-12-15 抓取）。
- Community — Steam「FIX. THE. GAME.」（2026-12-08，2026-12-15 抓取）：OP 详细 lock-on 诉求 + strwbz 的左扳机/右摇杆/JKLI 回复。
- Community — Steam「SO MUCH BS」（2026-12-07，2026-12-15 抓取）：锁定下打空/朝向错误/镜头距离 + 边界与拉扯回复。
- Community — Steam「Should a human actually looked this "remaster" over before shipping?」（2026-11-05，2026-12-15 抓取）：无法选择打哪只怪兽/拾取哪栋楼。
- Community — Steam「CONCENTRATE ALL FIRE ON GODZILLA」（2026-11-14，2026-12-15 抓取）：光束瞄准无反转/灵敏度选项、甩头难命中。
- Community — Godzilla Melee Wiki Controls（2026-08-30 更新，2026-12-15 抓取）：右摇杆=头部瞄准、L2/LT=蹲/跑，无 lock-on 开关；与玩家左扳机说法冲突，页面同时呈现并标 [Unconfirmed]。
- Community — Wikizilla 2002 原版 Gameplay（2026-12-15 抓取）：自动面向最近敌人、跑动忽略敌人位置、C 摇杆瞄头、光束自动瞄准最近/空中敌人；仅作原版设计基线，重制版是否沿用未官方确认。
- Editorial — 页面改写/诊断/练习清单由上述来源综合整理，无帧数据或隐藏数值断言。

**事实处理**：左扳机开关 lock-on 与 9 秒拾取时限均写成 [Unconfirmed]/[Community] 并明示与预发布 wiki 冲突；2002 原版行为与重制版存疑处明确区分；不编造按键表、伤害/帧数。

## 5. 验证结果

| 项 | 命令 | 结果 |
|----|------|------|
| 可扩校验 | `node scripts/expansion-targets.mjs --verify godzillameleewiki` | ✅ exit 0（PV30=1098 状态=加码） |
| 本地静态检查 | title 53 / description 155 / 正文 1,315 词 / related 块状数组 | ✅ 通过 |
| seo-check（本地） | `node scripts/seo-check.mjs --site godzillameleewiki` | ✅ exit 0，ERROR 0 / WARN 1（存量 S-CANONICAL-STATIC） |
| 广告位（render） | `node scripts/check-ad-slots.mjs godzillameleewiki` | ✅ exit 0，通过 1/1 |
| 模板残留 | `node scripts/check-site-residue.mjs godzillameleewiki` | ✅ exit 0，无残留 |
| 部署 | `env NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" ./deploy-wiki-site.sh godzillameleewiki` | ✅ 新部署 `https://godzillameleewiki-rb8pe4l27-zhaoq0103s-projects.vercel.app`；HTTP 200；dashboard 已注册 |
| seo-check（线上） | `node scripts/seo-check.mjs --site godzillameleewiki --live --report logs/seo-fix-godzillameleewiki.md` | ✅ exit 0，ERROR 0 / WARN 9（均为存量 canonical/长度 WARN）；报告已写入 `logs/seo-fix-godzillameleewiki.md` |
| 广告位（线上） | `node scripts/check-ad-slots.mjs godzillameleewiki --live` | ✅ exit 0，通过 1/1 |
| QA quick | `logs/qa-expand-godzillameleewiki-2026-12-15.md` | ✅ PASS：无虚构、无残留、一致性通过、标注齐全、内链/related 均存在 |
| 线上验证（新页） | `curl --resolve godzillameleewiki.vercel.app:443:64.29.17.195` | ✅ HTTP 200；`<title>` 正确；H1 计数 1；正文/标题标记命中 106 处 |
| sitemap | 生产域 `/sitemap.xml` | ✅ HTTP 200，18 条 URL，含 `lock-on-targeting-guide` |

## 6. 备注 / 需主 Agent 或人工处理

- **部署过程**：按任务用 `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs"` 运行部署脚本。脚本报 `rootDirectory PATCH 失败（token 过期？）— 忽略`，并因 `vercel inspect` 3 次取不到 alias 显示「alias → 未知」；生产域内容级验证已确认本次部署生效（新页 200 + 标题/正文命中 + sitemap 含新 slug）。**未手工绕过部署脚本重跑。**
- **lint-guides WARN**：部署第 0 步对 `lock-on-targeting-guide.md` 与存量 `sightings-guide.md` 均报 `[h1] 正文没有 markdown H1`。按任务规范与本站既有格式（模板由 title 渲染 H1、正文不写 `#`），该 WARN 属预期、非阻断；线上 H1=1。若主 Agent 希望消除该 WARN，需要统一全站格式口径。
- **扩充记录位置**：按项目规则「扩充记录放 `logs/`」，本文件落在 `logs/`；未触碰 `.agent/`、`keyword-results/`、`CANDIDATE-POOL.md`。
- **未做 git commit / push**（按任务 MUST NOT，由主 Agent 统一提交）。`logs/deploy-log.jsonl` 由部署脚本自动追加；`logs/seo-fix-godzillameleewiki.md` 由 `--report` 生成（内容为 ERROR 0 / WARN 9）。未触碰 `lib/seo-config.ts`、`lib/adsterra-zones.ts`、广告代码或其他站点文件。
- **可留待后续**：WebSearch 摘要提到的 PlayDome / Xboxygen 评测若人工可打开，可补充为 Editorial 旁证；Steam 评测 API 与 Reddit 目前不可达，本轮未用其样本。
