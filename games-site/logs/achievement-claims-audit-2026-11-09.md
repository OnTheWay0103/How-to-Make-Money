# 成就声明审计报告 — AUDIT-ACH-2026-11-09

> 审计员：内容合规审计员（岗位卡 `docs/agents/01` / Profile `02`）
> 任务：核实 8 个文件里「官方成就列表/公开来源不可得」类表述，对照 Steam Web API 实际数据
> 数据源：`https://api.steampowered.com/ISteamUserStats/GetGlobalAchievementPercentagesForApp/v2/?gameid=<appid>`，全部于 **2026-11-09** 抓取，HTTP 200

## 结论汇总

| 判定 | 数量 | 站点 |
|------|------|------|
| 假阴性（API 有数据，页面说没有/不可得） | **4** | boneholdwiki（2 文件）、dinobladewiki、minegeonwiki |
| 表述可辩护（不改内容） | **4** | neonabyss2wiki（2 文件）、restorywiki、themoundwiki |
| 不可判定（取不到 appid / API 失败） | **0** | — |

已修复 4 个文件、3 个站，全部重新部署并线上验证。

## 关键发现

1. **Steam 公共 API 不需要 key 就能列出成就集合**（标识符 + 全球解锁率），6 个站全部可读。原页面把「没有玩家可见名称/解锁条件」误写成「没有公开列表」，是本轮假阴性的共同根因。
2. **API 的 `name` 字段是 Steam 后端标识符，不是玩家可见名称**：Bonehold 是 `ACHIV_52`，Dinoblade 是 `NEW_ACHIEVEMENT_1_1`，Neon Abyss 2 是 `ACH_1`，The Mound 是 `achievement17`；MineGeon 与 ReStory 的标识符可读性较高（`ARRIVE_TO_PAIMO`、`ACH_FIRST_REPAIR`）。因此修复稿统一把该列标为「Steam API identifier」，并明确写出显示名称与解锁条件未公开，**未按名字猜任何解锁条件**。
3. **顺带纠正一处二次错误**：Bonehold / MineGeon 原页称成就总数「来自 Steam 商店 feature list」。实测两个商店页只显示 `Steam Achievements` 图标，**不打印数量**；总数实际以 API 返回条数为准（98 / 49）。修复稿的 `sources` 已如实写明这一点。
4. **数量对账全部吻合**：API 返回条数与各页既有数字一致（Bonehold 98、MineGeon 49、Neon Abyss 2 32、ReStory 50），The Mound 25、Dinoblade 29 为新增事实。

---

## 逐文件核查

### 1. boneholdwiki/content/guides/achievements-guide.md — 假阴性，已修复

- **原文摘录**：「Official achievement list (names + unlock conditions) | **Unconfirmed** — no official list has been published by the developer as of early August 2026」；「we know *how many* achievements exist (98), but the official names and unlock requirements have not been published. Any guide claiming to list all 98 by name right now is working from speculation」；「the actual list is not yet publicly verified」。
- **appid**：3497800（`boneholdwiki/lib/schema.ts`，商店链接 `store.steampowered.com/app/3497800/Bonehold/`）
- **API 结果**：HTTP 200，**98 条**（与页面 98 完全一致）。最高：`ACHIV_52` 91.6%、`ACHIV_51` 79.4%、`ACHIV_1` 68.3%；最低：`ACHIV_80` 0.2%、`ACHIV_42` 0.2%、`ACHIV_88/63/54/53/5` 0.3%。
- **判定**：假阴性。成就集合与全球解锁率是公开、可核验的官方数据；页面把「显示名称/条件未公开」扩大成「列表未公开/任何列表都是猜测」，并把可得数据写成不可得。
- **处置**：重写该页。
  - 新增完整 98 行表（Steam API identifier + 全球解锁率 + 稀有度分层），数据逐条来自 API，抓取日 2026-11-09、API URL 写入 `sources`。
  - 新增「按解锁率看分布」（7 / 19 / 14 / 10 / 22 / 26 六档）与「最容易漏的成就」（0.2%–0.7% 分组）。
  - 明确保留限制：显示名称、图标、隐藏标记、解锁条件均未公开，MUST NOT 按标识符猜条件。
  - `updated` 改 2026-11-09；title/description 收敛到 51 字符 / 149 字符。
  - 正文 2,100+ 词（本地 seo-check 无 P-WORDS 警告）。

### 2. boneholdwiki/content/guides/progression-guide.md — 假阴性，已修复

- **原文摘录**：「**Named achievement lists** — the 98 achievements' names and requirements are **not published**; any list you see is speculation.」；「Steam's 98 achievements are the one confirmed persistent progression system. Even without the list…」；「Verify any list before trusting it. The real list will surface from the community or developer soon after launch.」
- **appid**：3497800
- **API 结果**：同上，HTTP 200，98 条，含全球解锁率。
- **判定**：假阴性（同源问题）。
- **处置**：改 3 处。
  - 「Named achievement lists」条目改为：98 条已由 Steam 公开（标识符 + 解锁率，2026-11-09），未公开的是玩家可见名称与精确条件。
  - 「The 98 Achievements」段改写：说明列表公开、曲线可用来区分「正常游玩」与「刻意长线项目」，并给出 50%+ / <2% 的分布；补一段「成就曲线是公开难度阶梯」的说明（约 90 词，使页达 1,200 词口径）。
  - 结论段「early August 2026」改「November 2026」，并把「列表未验证」改为「列表公开、名称与条件未公开」。
  - `updated` 改 2026-11-09；description 收敛到 160 字符。

### 3. dinobladewiki/content/guides/achievements-guide.md — 假阴性，已修复

- **原文摘录**：「**The honest headline: no official achievement list for Dinoblade has been published as of August 2026.** The full set of Steam achievements — names, unlock conditions, and hidden achievements — is not documented in any official source or verified coverage. Treat any guide that prints a numbered list of trophy names for Dinoblade as unconfirmed.」
- **appid**：3440070（`dinobladewiki/lib/schema.ts`，商店链接 `store.steampowered.com/app/3440070/Dinoblade/`）
- **API 结果**：HTTP 200，**29 条**。最高：`NEW_ACHIEVEMENT_1_1` 96.7%、`NEW_ACHIEVEMENT_1_10` 84.2%、`NEW_ACHIEVEMENT_1_11` 67.3%；最低：`NEW_ACHIEVEMENT_1_3` 4.1%、`NEW_ACHIEVEMENT_1_27` 5.6%、`NEW_ACHIEVEMENT_1_29` 7.3%。
- **判定**：假阴性。API 明确返回 29 条官方成就记录；「no official achievement list published」不成立。显示名称确实不是人类可读（`NEW_ACHIEVEMENT_1_N`），但这只能支持「名称未公开」，不能支持「列表不存在」。
- **处置**：重写该页。
  - 新增 29 行完整表 + 稀有度分层（4/13/5/6/1）。
  - 新增「How to Use This List Without Guessing」（用解锁率指纹反查游戏内卡片，不按标识符猜条件）。
  - 明确指出旧版本「无列表」的说法是错的，并说明公开的是标识符 + 解锁率，未公开的是显示名称/图标/条件。
  - `updated` 改 2026-11-09；title/description 收敛到 52 / 155 字符；正文 1,200+ 词（seo-check P-WORDS 已消失）。

### 4. minegeonwiki/content/guides/achievements-guide.md — 假阴性，已修复

- **原文摘录**：「the full achievement list (names, icons, unlock conditions, hidden achievements) had not been published by early August 2026. Any guide with a complete, named achievement table with exact requirements is fabricated.」；「**Don't trust named achievement tables.** If a guide names achievements ("Down the Hole," "Millionaire," etc.) with exact requirements, it's invented — the real list isn't public.」
- **appid**：3227240（`minegeonwiki/lib/schema.ts`，商店链接 `store.steampowered.com/app/3227240/`）
- **API 结果**：HTTP 200，**49 条**（与页面 49 一致）。最高：`ARRIVE_TO_PAIMO` 95.4%、`THE_GUNSLINGER` 73.7%、`SPLATTERED_JELLY` 70.3%；最低：`ROBERT_LOGS` 0.4%、`PAIMOS_BIGGEST_EMPLOYER` 0.4%、`ANCIENT_ONE` 0.4%。
- **判定**：假阴性（最明确的一例）。API 返回 49 条带可读标识符的记录；「real list isn't public」直接与事实冲突。
- **处置**：重写该页。
  - 新增 49 行完整表 + 分层（9/5/3/5/9/18）。
  - 新增「解锁率曲线说明」「最容易漏的 18 个 <2% 成就」分组。
  - 保留并强化诚实边界：显示名称、图标、隐藏标记、精确条件未公开；不要用标识符猜阈值。
  - `updated` 改 2026-11-09；title/description 收敛到 56 / 158 字符；正文 1,600+ 词。

### 5. neonabyss2wiki/content/guides/neon-abyss-2-1-0-update.md — 可辩护，未改

- **原文摘录**：「**Steam achievements** | 32 achievements on Steam; "Now available on every platform," and already-satisfied criteria pop automatically」。
- **appid**：2235200（`neonabyss2wiki/lib/schema.ts`）
- **API 结果**：HTTP 200，**32 条**，与页面数字一致。最高 `ACH_1` 33.2%、`ACH_2` 32.5%、`ACH_16` 32.4%；最低 `ACH_48` 3.2%。
- **判定**：可辩护。该页陈述「有 32 个成就」，不是「列表不可得」，且数字被 API 证实。低解锁率符合 2026-10-08 才脱离 Early Access 的时间点。
- **处置**：不改内容。

### 6. neonabyss2wiki/content/guides/neon-abyss-2-local-co-op.md — 可辩护，未改

- **原文摘录**：「Veewo announced 1.0 "for PC and consoles" and later wrote that achievements are "now available on every platform,"…」。
- **appid**：2235200
- **API 结果**：HTTP 200，32 条。
- **判定**：可辩护。这里的 achievements 只用于讨论平台覆盖与跨平台不确定性，没有「列表不可得」的断言。
- **处置**：不改内容。

### 7. restorywiki/content/guides/faq-content.md — 可辩护，未改

- **原文摘录**：「50 Steam achievements, including 5 hidden ones. One achievement is reported bugged in the current build…」；「the specific achievement is not publicly named.」
- **appid**：3812600（`restorywiki/lib/schema.ts`）
- **API 结果**：HTTP 200，**50 条**（与页面 50 一致）。最高 `ACH_FIRST_REPAIR` 98.5%、`ACH_HOW_DID_I_DO_IT` 96.8%、`ACH_PAID_THE_BILLS` 95.8%；最低 `ACH_EMPLOYEE_OF_THE_YEAR` 1.6%。
- **判定**：可辩护。「50 个」被 API 证实；「某个成就被报告 bug、具体名字未公开」说的是 bug 状态而非列表可得性，公共 API 无法判定哪一条是 bugged 条目，不能据此判假阴性。
- **处置**：不改内容。备注：「including 5 hidden ones」公共 API 不暴露 hidden 标记，属未核验细节，但不在本次 8 文件授权修改范围。

### 8. themoundwiki/content/guides/patron-saints-guide.md — 可辩护，未改

- **原文摘录**：「**Community / Editorial (blessing list, unlock steps and achievement detail — not officially published)**」；Nine Guardians 条目明确标注社区来源并列 PSNProfiles / TrophiesHunter / VGTimes 三个 tracker。
- **appid**：2569760（`themoundwiki/lib/schema.ts`）
- **API 结果**：HTTP 200，**25 条**，但全部是 `achievement1`…`achievement25` 内部标识符。最高 `achievement17` 92.2%、`achievement18` 87.4%；最低 `achievement19` 0.2%。
- **判定**：可辩护。页面没有声称「无可靠公开来源」——它明确引用三个第三方 trophy tracker，并把「非官方发布」限定为 ACE Team 未出官方表。API 只能证明有 25 条成就，无法证实或证伪「Nine Guardians」显示名与条件，故不构成假阴性。
- **处置**：不改内容。

---

## 线上验证证据

### 修改站（3 站 4 页）

| 站 | 页 | 部署前 seo-check | 部署前 ad-slots | build | vercel | 线上 |
|---|---|---|---|---|---|---|
| boneholdwiki | `/guides/achievements-guide` | exit 0 | exit 0 | exit 0 | exit 0 | HTTP 200，`Steam API identifier` 命中 |
| boneholdwiki | `/guides/progression-guide` | exit 0 | exit 0 | exit 0 | exit 0 | HTTP 200，`publicly listed by Steam` 命中 |
| dinobladewiki | `/guides/achievements-guide` | exit 0 | exit 0 | exit 0 | exit 0 | HTTP 200，`NEW_ACHIEVEMENT_1_1` 命中 |
| minegeonwiki | `/guides/achievements-guide` | exit 0 | exit 0 | exit 0 | exit 0 | HTTP 200，`ARRIVE_TO_PAIMO` 命中 |

- 部署后 `seo-check --site <site> --live` 三站均 **exit 0 / ERROR 0**（bonehold 73 WARN、dinoblade 45 WARN、minegeon 86 WARN，均为存量口径偏差，非本轮引入）。
- `check-ad-slots <site> --live` 三站均 **exit 0**。
- 线上验证方式：`dig @1.1.1.1 +short <domain>` 取真实 IP，再 `curl --http1.1 --resolve <domain>:443:<ip>`，规避本机 DNS 污染。
- `.agent/deploy-log.jsonl` 已追加 4 条 `status:"ok"` 记录（2026-11-09T04:29:07+0800）。

## 未做的事 / 交接说明

- 未改 shiftatmidnightwiki（另一 Agent 正在修）。
- 未改上述 8 文件以外的任何内容；未动广告位 / GA / 路由；未加 noindex / 删页；未 commit / push。
- 发现但未扩大的问题：Restory FAQ 的「5 hidden achievements」、The Mound 的「Nine Guardians」显示名与条件均无法用公共 API 核验，已在报告中标注，交主 Agent 决定是否另派任务。
