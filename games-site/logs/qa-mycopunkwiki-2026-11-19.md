# QA quick — mycopunkwiki

> 审核 Agent：QA 审核员（独立于建站 Agent，对抗验证）
> 审核日期：2026-11-19
> 站点：`mycopunkwiki` — https://mycopunkwiki.vercel.app（Steam appid 3247750 / Pigeons at Play + Devolver Digital / 2026-10-20 / $14.99）
> 审核范围：8 篇攻略 + `/faq` + `/tier-list`（quick）
> 材料版本：build log `logs/build-mycopunkwiki-2026-11-19.md`，当前补丁 **2.0.5**（Steam 公告 2026-11-09）

## 结论：🟡 警告通过（可发布，需记录 2 条内容修正 + 1 条基建待办）

- **阻断项：0**
- **警告项：2 条内容准确性（🟡）** + **1 条基建待办（🟡，人工步骤）**
- **建议项：5 条（🟢，不阻塞）**
- 未发现虚构实体 / 编造数值 / 跨站污染 / 模板残留 / 中文标记泄漏。
- 未改动任何 content 文件（按任务约束，问题只报告不代改）。

---

## 一、门禁复核（独立重跑）

| 检查 | 命令 | 结果 |
|---|---|---|
| SEO 合规 | `node scripts/seo-check.mjs --site mycopunkwiki --live --report logs/seo-fix-mycopunkwiki.md` | **exit 0** · **ERROR 0 / WARN 11** ✅ |
| 残留扫描 | `node scripts/check-site-residue.mjs mycopunkwiki` | exit 0，无模板残留 ✅ |
| dashboard 注册 | `node scripts/check-dashboard-registry.mjs --site mycopunkwiki` | exit 0，已注册 ✅ |
| 构建 | `pnpm build`（mycopunkwiki） | **exit 0**，21/21 静态页生成，8 篇 guide 全部 SSG ✅ |
| 攻略 lint | `node scripts/lint-guides.mjs mycopunkwiki` | exit 0，8 篇全部通过 ✅ |
| 广告位（源码） | `node scripts/check-ad-slots.mjs mycopunkwiki` | **exit 1 — 两个 zone 均无广告 ID**（见 🟡 W3） |
| 广告位（线上） | `node scripts/check-ad-slots.mjs --live mycopunkwiki` | exit 1，同上 |

SEO WARN 11 条构成（按 2026-10-29 决定，canonical 与 title/description 长度不判缺陷，只记录）：
- `L-TITLE-LEN` ×5（`/` 13、`/guides` 26、`/faq` 72、`/tier-list` 65、`/guides/beginner-guide` 71 —— 攻略页是 frontmatter 48–58 字符 + ` · Mycopunk Wiki` 后缀所致）
- `L-CANONICAL` ×4 + `S-CANONICAL-STATIC` ×1（静态页无 canonical，已知模板缺口）
- `L-DESC-LEN` ×1（`/guides` 121 字符）

---

## 二、编造检查（逐条对照官方语料）

**语料面**：Steam store `appdetails`（app 3247750）+ Steam 官方公告全量 `ISteamNews`（appid 3247750，**100 篇**，覆盖 2026-03 → 2026-11，含 1.0 / 1.0-and-the-Moon / Roadmap / 1.9 / Freeze & Fester / 2.0.x / 全部 devlog）+ PS Store 商品页 + 官方站。
> 注：本机 DNS 会将 `api.steampowered.com` 污染到返回**其他游戏**的数据（实测某 IP 对 appid 3247750 返回 appid 3722330 的新闻）。逐 IP `--resolve` 探测后锁定 `104.88.70.138` 得到正确语料；`store.steampowered.com` appdetails 用 `23.75.214.105` 正常。报告结论均基于正确语料。

抽查命中（全部 ✅，无「官方与社区均 0 命中」的具名实体）：

| 类别 | 已核对项 | 语料命中 |
|---|---|---|
| 基础事实 | 名称/开发商/发行商/发售日 2026-10-20/$14.99/Windows-only/48 成就/2 个 DLC/categories（Single-player, Multi-player, Co-op, Online Co-op，**无** Shared/Split Screen） | appdetails 逐项一致 |
| 雇员 | Wrangler/Bruiser/Scrapper/Glider/Mycologist；Nose Dive、Get Off Mee、Killcode、Tumbleweed、Landing Roll、Deadeye、Rocket Jump、Yank em!、Multithread、Dynamite Deployment、Grapple Pole、Star Fuel、Kernel Rerouter、Sporelift、Fungal Skewer、Eye of the Storm | 全部命中 |
| 武器/升级 | Diffraction Driver、Cycler Subzero Energy、DMLR Stormcloud Accumulator、Plate Launcher Charging Port、Trident Plasma Arc、Globbler Solidified Acid、Carver Turkey's Bloodlust / Sharing Lunch / Lockdown、Accelerator Confident Queen / Shake The Nest、Gunship Cannon Prism / Sawed Off / Tinderbox、Swarm Launcher Breeding Season / Guidance Array、Lead Flinger Phantom Limb、Streetsweeper Kinetic Absorbers、Jackrabbit All Powdered Up / Flamethrower、Heavy Nuke Packed Payload、Photon Disc | 全部命中 |
| 机制/模式 | Incursion（level 13）、Ouroboros、Blitz（13 rooms / double upgrades / auto-equip / 玩过一局解锁）、Expedition Alpha、Population Control、The Couch、Abomination Assault、Planetary Defense（railgun 电池落地后自动旋转）、Oxythane Breach、PTO（大波后加 downtime）、Prized Possession Redux（Battery Barry：持有时射速快、移速慢）、Amalgamation Hunt、X11-B（New Atlas moonlet） | 全部命中 |
| 资源 | Saxonite、Antimass Substrate、Pattern Infuser（level 13、移除格子越多越贵）、Fulfillments、Lottery Larry、Saxito bags、Backlog / Overtime Assignment、weapon level 32（Boundary Incursion） | 全部命中 |
| 社区标注 | `[Community]`：Rocket Lasso / Air Dash / Hard-Light Projector / Jetpack / Wingsuit、Glider 早期强势、跨平台结论、Steam Deck 表现 | bloxodes 页面 HTTP 200 且含全部能力名；howtovideogame 页面 HTTP 200 |
| 官方原句 | "Slightly lowered the max enemy count when playing solo on threat 3-4"；"temporary upgrade storage ... after filling it with 12 upgrades"；"Fixed an bug that wouldn't let you continue normal Ouroboros runs after killing the amalgamation"（1.9.2）；"quip wheel"；"The physics here are completely faked however, unlike ... Grapple Pole"（Devlog 9/11/26）；"We've seen the requests for a way to swap patterns outside of Ouroboros"（Devlog 5/22/26）；NEMESIS "melee blade" + "dungeon ... Big Bad Boss at the end" | 逐字命中 |

**结论：未发现无来源的机制名、武器名、雇员名、数值、版本号、价格、平台或玩家引述。** 社区来源均已标 `[Community]`；每篇 sources 均含 ≥1 `Official`，且正文有 "What We Could Not Confirm" 收口。

---

## 三、一致性检查

| 事实 | 涉及页 | 是否一致 |
|---|---|---|
| 5 名雇员，4 名初始可用，Mycologist 在 Expedition Alpha 解锁 | beginner / characters / /tier-list | ✅ |
| 最多 4 人在线 co-op；无本地/分屏；PC↔PS5 无 crossplay / cross-save | /faq / coop / 首页 | ✅ |
| Steam $14.99 / PS5 $19.99 / Deluxe $26.99 / Steam-only Windows | /faq / coop / 首页 | ✅ |
| 发售 2026-10-20 | /faq / 首页 | ✅ |
| 当前补丁 2.0.5 | 8 篇 frontmatter + /tier-list | ✅ |
| level 10 Diffraction Driver / level 13 Incursion+Antimass / 12 格临时栏 | beginner / upgrades / progression | ✅ |
| 单人 threat 3-4 敌人数下调、Amalgamation 在 1-2 人 lobby 血量更低 | beginner / builds / coop / /faq / missions | ✅ |
| /tier-list 明示「editorial priority order, not a datamined power ranking」，未伪装客观强度榜 | /tier-list | ✅ |

**title 与正文承诺**：8 篇 frontmatter title 均含目标词、正文兑现（见词数/页型表）。唯一轻微不匹配见 🟢 G3（首页/`/guides` 文案提到 "boss strategies"，但站内无独立 boss 页，boss 内容分散在 missions/characters）。

---

## 四、残留与合规

| 项 | 结果 |
|---|---|
| `check-site-residue` 模板残留 / `{{UPPER_SNAKE}}` | ✅ 0 |
| 他站游戏名 / 域名 / 模板身份（Witchspire、SpiritVale、NACON、The Mound、Digital Vortex 等） | ✅ 0 |
| content/app 中文字符 | ✅ 0（全英文站） |
| AI 套话（in the world of / whether you're a / remember to / delve into …） | ✅ 0 |
| 英文站中文标记 `[Unconfirmed]` | ✅ 使用英文标记 |
| 孤儿文件 | ✅ 无（`content/` 仅 guides，首页读 `getAllGuides`） |

---

## 五、基建健康

| 项 | 证据 | 结果 |
|---|---|---|
| Build | `pnpm build` exit 0，21/21 页，8 guide SSG | ✅ |
| 线上可达（4 页抽检，dig + `--resolve`） | `/` `/faq` `/tier-list` `/guides/beginner-guide` 均 **200** | ✅ |
| H1 | 上述 4 页 + `/guides` 线上 `<h1>` 均 = 1 | ✅ |
| sitemap | 16 条 `<loc>` = 8 静态 + 8 guide；≥ 攻略页数 8 | ✅ |
| GA4 | `lib/seo-config.ts` `googleAnalyticsId: 'G-M7BZWLT4JL'`；线上各页渲染命中 | ✅ |
| dashboard 注册 | `check-dashboard-registry.mjs` exit 0 | ✅ |
| GSC 验证文件 | `public/google12f8715471cef7b7.html` 存在；`gsc-auth.mjs --status` 未报 mycopunkwiki 缺口（77 行 GSC=是 全部对账通过） | ✅ |
| 广告位 | `adsterra-zones.ts` 两个 zone 均为空 → `check-ad-slots` exit 1 | 🟡 W3 |
| `/ads.txt` | 404（模板 `public/` 本身不含 ads.txt；AdSense 已暂缓） | 🟢 G2 |

---

## 六、内容量与页型

| 页 | 页型 | 正文词数 | 首段词数 | 要求 |
|---|---|---:|---:|---|
| beginner-guide | Beginner | 1,612 | 48 | ✅ ≥1,200 |
| characters-guide | Characters | 1,464 | 50 | ✅ |
| weapons-guide | Weapons | 1,395 | 55 | ✅ |
| upgrades-guide | Mechanics | 1,495 | 52 | ✅ |
| builds-guide | Builds | 1,315 | 58 | ✅ |
| missions-guide | Missions | 1,388 | 48 | ✅ |
| coop-guide | Multiplayer | 1,511 | 51 | ✅ |
| progression-guide | Progression | 1,326 | 59 | ✅ |
| `/faq` | FAQ | 10 条 Q&A | — | ✅ |
| `/tier-list` | Tier List | 4 层 × 5 雇员 | — | ✅（非占位，无 `S-PLACEHOLDER`） |

- **8 篇正文合计 ≈ 11,506 词**（≥8,000 ✅），最低 1,315（≥1,200 ✅），首段 48–59 词（40–60 ✅）。
- frontmatter description 148–158 字符（140–160 ✅）；frontmatter title 48–58 字符（40–60 ✅）。
- 页型覆盖：Beginner / Characters / Weapons / Mechanics / Builds / Missions / Multiplayer / Progression + FAQ + Tier List；`codes` 按矩阵不建（买断制无兑换码）——符合规范。

### P0 覆盖率（矩阵 ↔ 页面）
- 矩阵 P0 = 10 行（8 guide + `/faq` + `/tier-list`），**全部落地**。
- `keyword-coverage.mjs` 报 P0 90%、把 `/tier-list` 列为未落地，是**脚本只扫 `content/guides`、不识别 `app/tier-list` 静态页**的假阴性；`/tier-list` 线上 200 且在 sitemap 中。**人工判定 P0 = 100% ✅**（见 🟢 G4）。

---

## 七、问题清单

| # | 级别 | 文件:行 | 问题 | 建议修法 |
|---|---|---|---|---|
| W1 | 🟡 内容准确性 | `content/guides/progression-guide.md:17,35,53,58` | 把 1.9 的 **"Boundary Incursion"**（Ouroboros 补丁中明确标为 `(Oddity)` 的升级/道具）写成 **"a second Incursion"**，读者会理解为第二张 Incursion 任务/门票。官方原文：「Added Boundary Incursion to each weapon's level 32 reward.」 | 4 处统一改为「the **Boundary Incursion** upgrade」/「Boundary Incursion」；不要写成 "second Incursion"。 |
| W2 | 🟡 事实引用 | `content/guides/characters-guide.md:62` | 正文写「The **2026-10-02** developer log discusses the physics of the grappling line…」。官方新闻流无 2026-10-02 devlog；该论述实际出自 **Pigeons at Devlog 9/11/26（2026-09-11）**：「the line on Scrapper's Grapple Pole … The physics here are completely faked」。 | 日期改为 **2026-09-11**（并在 sources 补该 devlog URL）；论述本身正确。 |
| W3 | 🟡 基建待办 | `lib/adsterra-zones.ts` | 两个 zone（global/SocialBar、guide/NativeBanner）均无广告 ID → `check-ad-slots` 源码与线上均 exit 1，当前**零广告无收入**。按项目规则广告位由飞书「站点台账(人工)」人工列 → 20:00 `sync-ledger-manual.mjs` 回填，**不是建站缺陷**。 | 人工在飞书台账填 `广告位1/广告位2` 两列代码后等回填部署；QA 只报清单不代填。 |
| G1 | 🟢 口径 | 8 篇 guide 线上 `<title>` | frontmatter 48–58 字符合规，但渲染加 ` · Mycopunk Wiki` 后缀后 64–74 字符（seo-check WARN）。 | 按 2026-10-29 决定暂不处理，只记数。 |
| G2 | 🟢 信息 | `/ads.txt` | 404。模板 `public/` 不含 ads.txt；AdSense 暂缓，Adsterra 不强制。 | 暂不处理。 |
| G3 | 🟢 文案承诺 | `app/page.tsx`、`app/guides/page.tsx`、`app/about/page.tsx` | 文案提到 "boss strategies" / "Bosses and challenges"，但站内无独立 boss 页（boss 内容分散在 missions/characters）。 | 可弱化为 "boss and mission strategy"，或后续补 boss 页（P1）。 |
| G4 | 🟢 脚本假阴 | `scripts/keyword-coverage.mjs` | 不识别 `app/tier-list`、`app/faq` 静态页，P0 报 90%。 | 人工已核 P0=100%；脚本可后续支持静态页。 |
| G5 | 🟢 社区源 | `keyword-results/mycopunk-sources.md` | `deltiasgaming.com` 对脚本抓取返回 403。仅用于社区角色标签，非数值来源。 | 可换 bloxodes/Steam 讨论，非必须。 |

---

## 八、给 Coordinator 的决策摘要

```
QA 结果: 🟡 WARN 通过（阻断 0）
mycopunkwiki: 8 guides + /faq + /tier-list；build exit 0；seo-check exit 0 (ERROR 0 / WARN 11)；residue 0；P0 覆盖率 100%
内容问题 2 条（均可一次改动修完，非阻断）:
  - progression-guide.md "a second Incursion" → "Boundary Incursion upgrade"（4 处）
  - characters-guide.md:62 devlog 日期 2026-10-02 → 2026-09-11
基建待办 1 条（人工）: 飞书台账填两个广告位代码
不阻塞发布；建议本轮或下一轮把 2 条内容修正回给建站 Agent 后重跑 seo-check。
```
