# 旧站维护补页执行结果 2026-12-25（01:12 队列）

队列：`logs/maintenance/2026-12-25/queue.json`（222 条，12 站，PV(30d)>100 且 状态=加码/维持；GSC 窗口 2026-11-26 → 2026-12-23）

本轮按 `score` 从高到低逐条核对，**5 个页面级 add-section**（涉及 4 站、8 条队列行），另把 2 条明确已在其他页覆盖的队列行记入 skips，其余 212 条**未在本轮处理**（保留在队列，见末尾）。

## 已处理（5 个页面级事项，覆盖 8 条队列行）

| 站点 | 关键词（代表） | 动作 | 目标页 / 线上 URL | 补充内容 | 非文字元素 |
|---|---|---|---:|---|---|
| queensdomainwiki | queens domain how to dodge（GSC 曝光 29，pos 8.62，score 35） | add-section | `/guides/beginner-guide` | 新增 H3「How to Dodge in Queen's Domain: There Is No Dodge Roll」：无专属闪避键，移动即闪避；三条避让手段（Sprint away / Wind Dash / Step around）、无格挡/弹反/无敌帧；两条实战规则（不/不要在敌人连招中蓄力、Power Meter 留空时只绕不打），并区分 Wind Dash 需要先跳且消耗充能 | 4 行「Evade tool / How it works / What it costs / When to use it」表 |
| bigwalkwiki | big walk controller or keyboard（GSC 曝光 20，pos 8.75，score 24） | add-section | `/guides/controls-guide` | 新增 H2「Keyboard or Controller: Which Should You Use?」：作为编观点答「键鼠更精确、手柄也可行」；按使用场景比照键鼠 / 手柄 / 为何重要，引用本站已有键位表（V 为 PTT、L3 为手柄 PTT、ZR 使用等），给出选择建议与 Steam Deck 注记（launch 时未获官方 Verified，引 system-requirements 页） | 6 行「What you do most / Mouse & keyboard / Controller / Why it matters」表 |
| tearsofmetalwiki | tears of metal how to unlock third character / more characters / other characters（score 45 ×3） | add-section | `/guides/character-unlock-guide` | 新增 H2「How to Unlock the Third Character (More Than Three Heroes?)」：第三 hero = Brienne（专属任务链）；roster 表 5 行——3 个 launch hero（Wallace / Ruadh / Brienne）+ 已确认 companion Aodh（2026-08-13 加入，作为 Brienne 的 Act 2 事件）；写明「没有第四个 hero」、companion 不改 hero 选择 | 5 行「Type / Name / How you get them / Status」表 |
| tearsofmetalwiki | 同上（Aodh 页承接「third character」歧义） | add-section | `/guides/aodh-the-vigil-unlock-guide` | 新增 H2「"Third Character" Searches: Is Aodh the Third Character?」：澄清第三 hero（Brienne）vs 第三个解锁角色（Aodh companion）——Aodh 只在用 Brienne 时触发，所以两者常被同一玩家先后遇到；官方未公布 companion 总数，以 Codex 为准 | 3 行「What you mean / Who it is / Where the answer lives」表 |
| laceysflashgameswiki | maisies magic potions secret / masies magic potions / magic potion drink recipe（score 40/40/20，曝光 16） | add-section | `/guides/all-minigames-list` | 新增 H2「Maisie's Magic Potions: Secret, Potion List and the "Drink" Mistake」：明确无已确认 secret/break（两个进度指南都未触发）、列出社区锅物序列（Sheep→Ruler→Person→Saturn→Rain Cloud，给台词但不开成就）、"Super Nova" 未确认、跨游戏心形项圈（Masie's School Escape 303 房间 → 拖入锅）、其他食材效果；「Why you may see a "drink recipe" result」解释该词为何落到本页（游戏无现实配方） | 6 行「Question / What the community reports / Status」表 |

## 跳过（仅 2 条已确定在别页覆盖）

- 其余 220 条本轮**未逐条给出结论**，见下节「剩余队列」；其中 2 条已明确无缺口，记在本文件下的 skips.json：
  - `tearsofmetalwiki` `tears of metal characters tier list`（score 45）—— `heroes-tier-list` 已有 S/A/B 分级表与「Which Hero Should a New Player Pick?」专节；
  - `tearsofmetalwiki` `tears of metal character list`（score 45）—— `character-unlock-guide`「Every Character in Tears of Metal」已覆盖；队列给的 `achievements-guide` 不是该词意图的承接页。

（前轮已有的同站结论可沿用：`logs/maintenance/2026-12-22`〜`12-24` 各轮的 skips*.json 已覆盖本队列中的 10 条重复词。）

## 验证证据

- `node scripts/lint-guides.mjs <site> --changed`：4 站 **0 ERROR**（WARN：queensdomainwiki beginner-guide 2267 字超 1600 建议区间；bigwalkwiki controls-guide —— 该页无 sources 字段的既有结构，今日编辑触发「今天的稿件没有 sources」提示；laceysflashgameswiki all-minigames-list 1750 字超建议区间；tearsofmetalwiki 2 篇通过）
- `node scripts/seo-check.mjs --site <site>`（本地层）：4 站 ERROR 0
- `node scripts/check-site-residue.mjs <site>`：4 站无模板残留
- `pnpm install --frozen-lockfile && pnpm build`：4 站 build exit 0；构建产物核对：
  - `queensdomainwiki` beginner-guide.html H1=1、4 tables、含「How to Dodge in Queen」×4
  - `bigwalkwiki` controls-guide.html H1=1、6 tables、含「Keyboard or Controller: Which Should You Use」×4
  - `tearsofmetalwiki` character-unlock-guide.html H1=1、4 tables、含「How to Unlock the Third Character」×4；aodh-the-vigil-unlock-guide.html H1=1、3 tables、含「Third Character」×8
  - `laceysflashgameswiki` all-minigames-list.html H1=1、4 tables、含「Magic Potions: Secret」×4
- 部署：4 站 `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh deploy-wiki-site.sh <site>` exit 0（部署日志写入 `logs/deploy-log.jsonl`）；脚本报 alias → 未知（`vercel inspect` 接口 DNS 问题），以下用 dig + curl --resolve 复验
- 线上复验（`dig +short @1.1.1.1` + `curl --resolve`）：
  - `https://queensdomainwiki.vercel.app/guides/beginner-guide` HTTP 200、H1=1、命中「How to Dodge in Queen」×4；sitemap 含 beginner-guide
  - `https://bigwalkwiki.vercel.app/guides/controls-guide` HTTP 200、H1=1、命中「Keyboard or Controller: Which Should You Use」×4；sitemap 含 controls-guide
  - `https://tearsofmetalwiki.vercel.app/guides/character-unlock-guide` HTTP 200、H1=1、命中「How to Unlock the Third Character」×4；sitemap 含 character-unlock-guide
  - `https://tearsofmetalwiki.vercel.app/guides/aodh-the-vigil-unlock-guide` HTTP 200、H1=1、命中「Third Character」×8；sitemap 含 aodh-the-vigil-unlock-guide
  - `https://laceysflashgameswiki.vercel.app/guides/all-minigames-list` HTTP 200、H1=1、命中「Magic Potions: Secret」×4；sitemap 含 all-minigames-list
- `node scripts/seo-check.mjs --site <site> --live --report logs/seo-fix-<site>.md`：4 站 exit 0 / ERROR 0（WARN 13 / 53 / 110 / 12，均为既有 canonical、长度类告警；报告已写入 logs/）
- `node scripts/check-ad-slots.mjs <site> --live`：4 站 exit 0（1/1 通过）
- 本轮 5 个页面均为原页 add-section（无新增/删除 URL，无 301 需求）；非文字元素均为 ≥4 行结构化数据表，未新增图片文件。未改 `lib/seo-config.ts` / `lib/adsterra-zones.ts`，未新建站点。

## 剩余队列

222 条队列中：8 条由本轮 5 个页面级事项覆盖（queensdomain 1 + bigwalk 1 + tearsofmetal 4 + laceys 2）；2 条明确跳过；**212 条仍在队列中**（未判死、未写进 skips），按站：queensdomain 122、bigwalk 26、restory 20、sephiria 16、monomoon 9、laceys 5、tearsofmetal 1、deadlydays 4、carnivalhunt 4、casualtiesunknown 2、mistfallhunter 2、bonehold 1。下一次轮次继续从剩余条目的 score 高到低处理。
