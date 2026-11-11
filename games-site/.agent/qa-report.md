# QA 报告 — warhammersurvivorswiki（quick 模式）

> 审核日期：2026-11-11
> 审核对象：`warhammersurvivorswiki/`（8 篇攻略 + `app/page.tsx` / `app/faq/page.tsx` / `app/tier-list/page.tsx`）+ 线上 `https://warhammersurvivorswiki.vercel.app`
> 审核范围：本轮新建内容（quick），聚焦**内容真实性 / 内部一致性 / 残留 / 合规**；按本轮指令**不重跑 build/deploy**。
> 事实基准：`keyword-results/warhammersurvivors-sources.md`（2026-11-11 抓取，项目认可的证据层）+ 该文件收录的官方 URL。
> 上游已知事实直接采信（8 篇 ~12.4K 词、本地 SEO ERROR 0、线上 11 URL 200、sitemap 16 条、ad-slots 为人工缺口），本文只独立复核内容层。

---

## 最终结论

**PASS-WITH-WARN（内容层）**

- 🔴 阻断：**0**
- 🟡 警告：**13**
- ✅ 通过：残留扫描 / 具名实体与数值核验 / 核心事实一致性 / 来源覆盖 / 空数组守卫 / tier-list 定位

广告位缺口（`lib/adsterra-zones.ts` 的 `global` / `guide` 均为空）按本轮指令**不计 QA 阻断**，记为「待人工」，见 §7。

一句话：没有发现虚构角色、Boss、武器、关卡或数值；所有具体游戏事实都能回指 `sources.md`。问题集中在**少量无来源的精确表述、一处页内自相矛盾、结构化数据与信任页文案**，均属可修警告，不阻断上线。

---

## 1. Residue 扫描

| 检查面 | 方法 | 结果 |
|---|---|---|
| 他站游戏名 / 域名 / 商标残留 | `rg "Witchspire\|SpiritVale\|Mistfall\|Aincrad\|The Mound\|Sephiria\|ZED ZONE\|Lightyear\|Sulfur\|NACON\|cooperative extraction horror"` 扫 `app components lib content` | ✅ 0 命中 |
| 模板描述残留 | 同上，含 `cursed jungle` / `The Mound community` / `example.com` | ✅ 0 命中 |
| `TODO` / `Lorem` / `being built` / `per site` | 源码扫描 + 线上 HTML 扫描（`/`、`/faq`、`/tier-list`、`/guides`、`/guides/warhammer-survivors-beginner-guide`） | ✅ 源码中仅存在于**代码注释/构建期报错字符串**（`app/page.tsx:12`、`app/faq/page.tsx:12`、`app/tier-list/page.tsx:9,60`、`lib/seo-config.ts:15`），**线上渲染 0 命中**；tier-list 的 `throw` 仅在数组为空时触发，当前不会执行 |
| 中文标记泄漏 | 源码扫描 | ✅ 仅代码注释；英文页面无中文渲染 |
| FAQ 空数组守卫 | `app/faq/page.tsx:86-90` | ✅ 守卫在，`FAQ_ITEMS` 已填 **12 条** |
| tier-list 空占位守卫 | `app/tier-list/page.tsx:58-62` | ✅ `throw` 守卫在，`PRIORITY_TIERS` 已填 **4 层（S/A/B/C）**；死分支 JSX（:84-86）保留但 `length===0` 不成立，线上不渲染 |
| home FAQ 守卫 | `app/page.tsx:87,138` | ✅ 守卫在，`FAQ_ITEMS` 已填 **7 条** |
| 线上 tier-list 占位文案 | 渲染文本提取 | ✅ 线上无 "The ranking is being built."；四个 tier 与 note 均渲染 |

**Residue 结论：✅ Clean（渲染层）。** 源码注释里的 `TODO(per site)` 属模板提示，不渲染、不构成残留；若追求源码洁净可在后续建站模板中清理，不阻断。

---

## 2. 内容量 / 页型 / 来源覆盖

| 页面 | 页型 | 词数（正文） | H1 | 官方源 | 社区源 |
|---|---|---:|---:|---:|---:|
| warhammer-survivors-beginner-guide | beginner | 1,599 | 1 | 2 | 2 |
| warhammer-survivors-characters | boss-or-mechanic | 1,482 | 1 | 4 | 1 |
| warhammer-survivors-unlock-guide | boss-or-mechanic | 1,593 | 1 | 2 | 2 |
| warhammer-survivors-weapon-evolutions | boss-or-mechanic | 1,713 | 1 | 2 | 3 |
| warhammer-survivors-followers-squad | boss-or-mechanic | 1,449 | 1 | 2 | 2 |
| warhammer-survivors-bosses | boss-or-mechanic | 1,435 | 1 | 3 | 1 |
| warhammer-survivors-demo | faq | 1,428 | 1 | 4 | 1 |
| warhammer-survivors-release-date-platforms | faq | 1,512 | 1 | 4 | 1 |
| **合计** | 5 类覆盖 | **12,211** | 8/8 | 23 | 13 |

- 页数 8（5–8 ✅）、总词数 12,211（≥8,000 ✅）、单篇全部 ≥1,200 ✅（本轮独立分词计数；上游报 12,404，差异属分词口径，不影响结论）。
- 页型覆盖：新手 ✅ / 核心机制 ✅ / 角色·物品 ✅ / 成长或解锁 ✅ / FAQ ✅；**无 codes 页**，与矩阵「采词无 codes 有效词」一致。
- 每页来源均 **≥2 源且 ≥1 官方** ✅（frontmatter `sources` 逐页核对）。
- 矩阵 P0 **8/8 全部落地**（P0 覆盖率 100% ✅）；P1 按矩阵留到 D+30。
- **矩阵外页面**：`/tier-list`（见 🟡-10）。

---

## 3. 编造检测（逐条核验）

### 3.1 任务点名的关键事实

| 事实 | 正文位置 | 来源 | 判定 |
|---|---|---|---|
| 发售日 2026-11-10 | release:51 / home FAQ | A1、A2a、A3、A7、A8 | ✅ |
| 解锁时刻 10am GMT（11am CET / 2am PST / 5am EST） | release:55 / faq:22 | A2a；C1 交叉验证 10:00 UTC | ✅ |
| 价格 £6.39 / $7.99 / €7.49；首周 −10% = £5.75 / $7.19 / €6.74 | release:86-91 / faq:32 | A2a、A3、A7、A8 | ✅ |
| 平台 PC(Steam+GOG)/PS5/Xbox Series X\|S/Switch 1&2/iOS/Android | release:69-80 / faq:27-30 | A2a、A3、A7、A8 四处一致 | ✅ |
| 40+ 可玩角色 | characters:51 / home FAQ / 多页 | A1、A2f、A7、A8 | ✅ |
| 75+ 武器 | release:63 / faq:67-70 | A1、A7、A8 | ✅ |
| Xbox Game Pass 首发 | release:98-102 / faq:37-40 | A7、A8；C1 补 Ultimate/PC Game Pass | ✅ |
| Steam Deck verified | release:104-108 / faq:42-45 | A2e（2026-10-16）、A8 | ✅ |
| demo appid 4499200 + 商店页仍有 Download Demo | demo:52-56 | A9（SteamDB 记录 appid，本体页下载入口） | ✅ |
| 单机、无联机/co-op | release:121-125 / beginner:118-120 / faq:57-60 | A1 categories 仅 Single-player；全部官方公告未提联机 | ✅ |
| 发行商 Auroch Digital（Games Workshop 为 IP 授权方） | beginner:50 / faq:72-75 / release:57 | A1、A7、A8；sources §4 冲突表 | ✅ |
| 32 名社区名单 / 26 名可核实 | characters:51-66 / unlock:47-61 / faq:62-65 | B1（32 条，明确 32 < 40+）；官方只给 40+ 与十余人名 | ✅ 未凑数 |
| 200 / 400 金币、10,000 击杀、1,000 Nurglings | unlock:77-93 | B1 | ✅ 标社区 |
| 6 个 Extremis、25 分钟刷新、14 张关卡、Mortarion/Nagash | bosses:61-109 | B4（单一社区源，全文标 Community/`[Unconfirmed]`） | ✅ 标注充分 |
| 21 条 40K 进化 + AoS 6–15 未定论 | evolutions:78-114 | B2/B3/B7；sources §4 | ✅ 未把 15/18 写成事实 |
| 190,000+ demo 玩家、6 名 demo 角色、进度不继承 | demo:62-88 | A2d、A3 | ✅ |

**具名实体全量核对**：8 篇中出现的角色、Boss、关卡、武器、被动、进化结果、颜料名（Caedo / Calgar / Fo'Baran / Pask / Yarrick / Kozlowski / Luca / Neave / Gotrek / Sharynn / Bastian / Lorai / Castellan / Legend of Catachan / Ulgromthier / Lyssa；Norn Emissary / Ghazghkull / Great Unclean One / Vizzik Skour / Skarbrand / Trugg / Mortarion / Nagash / Carnifex / Typhus / Grukk / Hive Tyrant / Plague Furnace / Dankhold Troggoth / Khorgorath；14 张地图；Eviscerator / Purgator Mirabilis / Deathstrike Missile / Zangrom-Thaz / Mordant Earth / Orbital Bombardment 等；Abaddon Black / Leadbelcher / Mephiston Red / Rakarth Flesh）**全部可在 `sources.md` 找到对应**，无编造实体。

### 3.2 🟡 编造 / 无依据表述清单

| # | 位置 | 问题 | 建议 |
|---|---|---|---|
| 🟡-1 | `content/guides/warhammer-survivors-beginner-guide.md:116` | 「The score does not carry between runs; **the levels do**.」复合断言原子化后：前半「击杀分不跨局」成立；后半「等级跨局继承」**无任何来源**，且与 A1「金币才是局外成长货币」冲突。按 `06-Profile` 的复合断言规则，不能整句放过。 | 改写为「局内等级才是这一局的实际战力曲线；跨局继承的是金币/解锁」或删除后半句。**建议列为 P1 首修**。 |
| 🟡-2 | `beginner-guide.md:98`（15-minute mark）、`:108`（minute 20）、`demo.md:111`（minute 15）、`bosses.md:67`（minute 12） | 节奏建议里的精确分钟数（15/20/12）在 `sources.md` **无对应**；25 分钟有 B4 支撑，其余没有。属「无依据的精确数值」。 | 改成「十几分钟」「后期」等非精确表述，或补社区来源；不要保留精确数字。 |
| 🟡-3 | `content/guides/warhammer-survivors-characters.md:156` | 「**Only the paint-pot mechanic is officially described**」与 `unlock-guide.md:80`「Gold is officially the between-run progression currency」直接矛盾——金币同样有官方描述。 | 改为「金币与颜料罐有官方描述，但官方未公布逐角色解锁表」。 |
| 🟡-4 | `app/tier-list/page.tsx:49` | 「**only these four are named in the community table**」不准确：社区表覆盖 10 条挑战 + 6 条颜料罐（共 16 个角色位），只是 `sources.md` 只抄录了其中 4 个名字。 | 改为「只有这四个名字能从我们抓取到的社区表片段中核实，其余 12 个角色位未记录」。 |
| 🟡-5 | `content/guides/warhammer-survivors-unlock-guide.md:106` | Mephiston 配方写成封闭四项；`sources.md` B1 原文是「Abaddon Black + Leadbelcher + Mephiston Red + Rakarth Flesh **等**」，暗示还有其它颜色。把「等」删掉属过度精确。 | 保留「至少需要」或加 `[Unconfirmed]`，不要表现成完整配方。 |
| 🟡-6 | `content/guides/warhammer-survivors-characters.md:138` | 「Community reporting adds…**weapons are tied to characters**」标了 Community，但该页 frontmatter 未列 B7（网易号，唯一支撑「武器随角色开放」的来源），读者无法追溯。 | 在 `characters.md` sources 补 B7，或删掉该推断。 |
| 🟡-7 | `content/guides/warhammer-survivors-demo.md:97`（deliberate design choice）、`:105`/`:113`/`:141`（demo has a boss） | 「这是刻意设计而非疏漏」断言开发者意图，来源只说了「进度不继承」；「demo 有 Boss」也不在该页已列来源（A2d/A3/A7/A1/A9/C1）里，实际依据是 B3/B4。 | 意图句改为「官方只说明不继承，未解释原因」；Boss 句补 B3/B4 来源或删。 |
| 🟡-8 | `components/Footer.tsx:24` + `app/terms/page.tsx:23-24,29` | ① 页脚「Warhammer Survivors is a trademark of **Auroch Digital**」与 Terms「game-related names, images, trademarks … (Auroch Digital)」把 Warhammer 商标归给开发商。按 `sources.md` §4，**Games Workshop 才是 Warhammer 品牌方/IP 授权方**，Auroch 是开发兼发行；这与站内 `beginner-guide.md:50` 自相矛盾。② Terms 同页「not affiliated with … **Auroch Digital or Auroch Digital**」是模板替换留下的重复实体。 | 商标改为「Warhammer and Warhammer Survivors are trademarks of Games Workshop／their respective owners」；删掉重复实体并考虑补 GW。 |
| 🟡-9 | `lib/schema.ts:34,58,69` | 结构化数据两处不实：① `websiteSchema` 的 `SearchAction.urlTemplate` 指向 `/search?q=…`，线上实测 **/search → 404**（无该路由）；② `videoGameSchema` 的 `operatingSystem: 'Windows'`、`platform: ['Steam','PC']` 只覆盖 PC，与 `release-date-platforms` 页列出的 PS5/Xbox/Switch 1&2/iOS/Android 不一致。 | 删除 SearchAction 或实现 /search；补全 `platform` 与 `operatingSystem`。 |
| 🟡-10 | `keyword-results/warhammersurvivors-matrix.md:8` vs 线上 `/tier-list` | 矩阵明写「**不做独立 tier-list**」，但站点存在 `/tier-list`（sitemap priority 0.8，导航「Upgrade Priority」）。页面本身已明确是「解锁优先级、非强度榜」，内容诚实；但按 QA 规则属**矩阵外页面**，且与 `unlock-guide` 的「What order should you unlock in?」意图重叠。 | 二选一：把「解锁优先级」补进矩阵作为独立行；或把该页并回 unlock-guide 并从 sitemap 移除。不阻断，但需主 Agent 定口径。 |
| 🟡-11 | `content/guides/warhammer-survivors-characters.md:2,49` | title/H1「All 40+ Playable Champions」暗示列全 40+，正文实际只列 26 个可核实名字。description 已写「26 names」，但标题与正文仍有落差。 | 改为「40+ Playable Characters: The 26 We Could Verify」一类不夸口的标题。 |
| 🟡-12 | `app/faq/page.tsx` / `app/tier-list/page.tsx` | 两个页面没有任何来源链接/区块，但首页写「Every page lists its sources」、About 写「Each guide includes a Verification section」。FAQ 里「Community tracking has named 32」「Game Pass Ultimate and PC Game Pass」等社区/媒体结论在页面内无法追溯；tier-list 同样只有「community-reported」字样、无 URL。 | 在 FAQ/tier-list 底部加 Sources 区块（复用 `sources.md` 的 A2a/A7/B1/B5/C1），或把首页/About 的「every page」改成「every guide」。 |
| 🟡-13 | `app/privacy/page.tsx:24,32,36-38` | 隐私政策写「Usage Data … collected via Google Analytics and **Google AdSense**」「may display advertisements through Google AdSense」，但本站在建站口径中 **AdSense 已暂停、未注入 ca-pub**，实际广告网络是 Adsterra。隐私政策既描述了不存在的 AdSense，又没披露 Adsterra，属数据实践披露不准确。 | 二选一：补 Adsterra 披露并删掉 AdSense 段落；或明确写「AdSense 未启用」。 |

> 说明：🟡-1 若按字面读是**错误机制断言**，因语义存在「局内等级才重要」的歧义，本轮记 🟡 而非 🔴；建议主 Agent 优先修。

---

## 4. 内部一致性

| 交叉项 | 检查结果 |
|---|---|
| 发售日 / 解锁时刻 / 价格 / 平台 | 8 篇 + FAQ + home 一致 ✅ |
| 40+ 角色 / 75+ 武器 | 全站一致 ✅ |
| 单机、无 co-op | release / beginner / followers / FAQ 一致 ✅ |
| 发行商 Auroch、GW 为 IP 方 | beginner / FAQ / release 一致；但页脚与 Terms 反向（🟡-8） |
| demo 六角色、进度不继承 | characters / demo 一致 ✅ |
| Extremis 6 个、25 分钟、14 关 | bosses / beginner / evolutions / release 一致，且都标 Community/`[Unconfirmed]` ✅ |
| 21 条 40K 进化、AoS 6–15 未定论 | evolutions / beginner 一致 ✅ |
| 32 人社区表 vs 26 可核实 | characters / unlock / FAQ 口径可对齐（16 官方 + 10 社区-only）✅ |
| Yarrick 写法 | `Commissar Yarrick`（characters/unlock）与 `Sebastian Yarrick`（tier-list/release）并存；官方 A1 用 Sebastian Yarrick，两写法指同一人，未解释但不算矛盾（🟢 建议统一） |
| Lyssa Revenya/Ravenya | 页面明确说明是官方材料自身拼写不一致 ✅（有据） |
| Kozlowski 三种写法 | 页面明确解释 ✅ |
| 「Only paint-pot officially described」 | 与 unlock-ge guide 矛盾（🟡-3） |
| tier-list 「only four named」 | 与 characters 页「10 挑战 + 6 颜料罐」矛盾（🟡-4） |

### tier-list 专项（任务点 3）

- ✅ 明说「An editorial priority order, **not a datamined power ranking**」「what to prioritise first」。
- ✅ 每个 tier note 均以「Power values: **not published**」收尾；200/400 金币标「community-reported」；S 层默认角色标社区表。
- ✅ 未出现任何角色强度数值、DPS、评级分数。
- 🟡 无独立 Sources 区（🟡-12 同页问题，见 §5）。

---

## 5. 合规检查

| 项 | 结果 |
|---|---|
| 每页 ≥2 源且 ≥1 官方 | ✅ 8/8（§2 表） |
| 社区说法是否写成官方事实 | ✅ 基本没有；32 人名单、Boss 刷新/关卡/克制、跟随者门槛、进化配方、图鉴解锁条件均标 Community/`[Unconfirmed]`/「社区整理」 |
| 官方 0 命中是否标 `[Unconfirmed]` | ✅ 关卡总数、AoS 进化条数、完整角色名单、武器槽上限、demo 长期可用性、销量等均按「不可判定」处理 |
| 免责句是否漂白整表 | ✅ 未见「一句 community-reported 覆盖整张数值表」；每张表单独标来源 |
| AI 套话 / 机翻痕迹 | ✅ `in the world of` / `whether you're` / `delve` / `in conclusion` 等 0 命中 |
| 信任页准确性 | 🟡 页脚/terms 商标归属错误 + terms 重复实体（🟡-8）、privacy 描述 AdSense 但站内未接 AdSense 且未提 Adsterra（🟡-13） |
| 全站「Every page lists its sources」声明 | 🟡 home 与 about 声称每页列源，但 `/faq` 与 `/tier-list` 无来源链接/区块；FAQ 的「32 人」「Game Pass Ultimate/PC Game Pass」等社区/媒体结论无法在页面内追溯（🟡-12） |

补充 🟡（并入上表计数）：`app/privacy/page.tsx:24,32,36-38` 写「Usage Data … collected via Google Analytics and **Google AdSense**」「may display advertisements through Google AdSense」，但本站在建站口径中 **AdSense 已暂停、未注入 ca-pub**，实际广告网络是 Adsterra。隐私政策既描述了不存在的 AdSense，又没披露 Adsterra，属数据实践披露不准确。

---

## 6. 基础设施（已知事实，本轮未重跑）

| 项 | 状态 | 说明 |
|---|---|---|
| Build | 未重跑 | quick 模式按指令不跑 build |
| Deploy | ✅ | 线上 11 个 URL 全部 200（上游给） |
| Sitemap | ✅ | 16 条（8 攻略 + 8 静态页） |
| SEO | ✅ | 本地 ERROR 0 / WARN 1；线上 `--live` ERROR 0 / WARN 11（WARN 全为 L-TITLE-LEN / L-CANONICAL / L-DESC-LEN，按 2026-10-29 决定不处理） |
| GA4 | ✅ | `lib/seo-config.ts` 有 `G-550GGTSX5C`，非占位符 |
| GSC | 文件在位 | `public/google12f8715471cef7b7.html` 存在；**属性存在性未用 `gsc-auth.mjs --status` 复核**（quick 范围外） |
| Ad slots | ⚠️ 待人工 | `lib/adsterra-zones.ts` 两个 zone 均为空；按本轮指令不阻断 |

---

## 7. 待人工事项

1. **Adsterra 两个广告位**：飞书「站点台账(人工)」补 `global`（Social Bar）+ `guide`（Native Banner）代码 → 等 20:00 `sync-ledger-manual.mjs` 回填并部署 → 重跑 `node scripts/check-ad-slots.mjs --live warhammersurvivorswiki`，exit 0 后关闭。
2. **GSC 属性**：`node scripts/gsc-auth.mjs --status` 对账（本轮未做），不要用验证文件在位当属性已建。
3. **矩阵口径**：确认 `/tier-list`（解锁优先级）是补进矩阵还是并回 unlock-guide（🟡-10）。
4. **信任页**：修正页脚/Terms 的 Warhammer 商标归属与重复实体；隐私政策二选一——补 Adsterra 披露，或删除 AdSense 段落（🟡-8、🟡-13）。

---

## 8. 范围与限制

- 未重跑 `pnpm build` / 未部署 / 未修改任何站点文件（仅写本报告）。
- 未重新抓取 source URL，核验基准为 `warhammersurvivors-sources.md`（项目认可的证据层）；该文件本身已标注不可读来源与「未定论」项。
- 线上检查用 `dig @1.1.1.1` + `curl --resolve` 绕过本机 vercel.app DNS 污染，抓取时间 2026-11-11。
- canonical 与 title/description 长度 WARN 按既有决定不处理。
- 未复核移动端商店页价格/内容一致性（正文已自行标为 not published）。

---

## 9. 给主 Agent 的决策摘要

```
QA 结果: PASS-WITH-WARN
🔴 0 | 🟡 13 | ✅ 内容真实性、核心事实、来源覆盖、空数组守卫、tier-list 定位均通过
首修: beginner-guide.md:116「levels do carry between runs」无来源且与金币局外成长冲突
次修: Footer.tsx:24 + terms/page.tsx:29 Warhammer 商标错归 Auroch（应为 Games Workshop）
待人工: Adsterra global/guide 两个 zone 仍为空（不计本轮阻断）
```

---

# QA 报告 — shiftatmidnightwiki（quick 模式，2026-11-12 扩充轮）

> 审核日期：2026-11-12
> 审核对象：`shiftatmidnightwiki/`（46 篇攻略）+ 线上 `https://shiftatmidnightwiki.vercel.app`
> 审核范围：本轮**无新增/修改攻略**（扩充轮判 SKIP，见 `.agent/expand-shiftatmidnightwiki-2026-11-12.md`），quick 模式实际审查面为零；下表为「零改动轮的站点健康复核」。
> 事实基准：`keyword-results/shiftatmidnight-gsc-gaps.md`（今日由 `gsc-gaps.mjs` 重跑）、Steam News API（appid 3722330，38 条公告）、Steam appdetails、`bunmuen.com` 官方 FAQ。

## 1. 审查范围与结论

| 项 | 结果 |
|---|---|
| 本轮新增攻略 | 0 篇（SKIP） |
| 本轮修改攻略 | 0 篇 |
| 编造检测（本轮） | 不适用（无新内容） |
| 结论 | **PASS（零改动轮）**，无 🔴；1 条既有页 WARN 记入待办 |

## 2. 站点健康复核（本轮实测）

| 检查 | 命令 | 结果 |
|---|---|---|
| lint | `node scripts/lint-guides.mjs shiftatmidnightwiki --changed` | exit 0（0 ERROR / 1 WARN） |
| 模板残留 | `node scripts/check-site-residue.mjs shiftatmidnightwiki` | exit 0 |
| 广告位（源码） | `node scripts/check-ad-slots.mjs shiftatmidnightwiki` | exit 0（1 站通过） |
| SEO（线上） | `node scripts/seo-check.mjs --site shiftatmidnightwiki --live` | exit 0（ERROR 0 / WARN 87） |
| build / deploy | — | 未执行（零内容改动，无部署物） |

## 3. 发现

| 级别 | 项 | 说明 |
|---|---|---|
| 🟡 | `content/guides/new-customers-guide.md` 缺 markdown H1 | `lint-guides --changed` 报 `[h1] 正文没有 markdown H1`。线上 H1 由 layout 渲染（11-11 验收 H1=1），属风格不一致，非渲染缺陷。建议下一轮顺手补首行 `#`。 |
| 🟡 | `norbert-the-gnome-guide` CTR 0.67% < 同桶中位数 1.07% | 3,285 曝光 / 22 点击；GSC 有 `norbert blocking door`（22 曝光 / 排名 7.8）与 `gnome guy`（16）指向它，正文无「堵门」小节。属补节任务，非新页。 |
| 🟡 | `/guides/faq-content` 334 曝光 / 0 点击 | 按 `shiftatmidnight-weak-pages.md` 属改 title/description，非内容缺口。 |
| 🟡 | `endings-guide` 与 `endings-explained-guide` 同题并存 | 既有自噬，未在本轮范围。 |

## 4. 未做的事（避免误读为已核验）

- 未重新抓取全部 46 篇的 source URL（quick 模式只审本轮变更）。
- 未复核官方最新补丁之后的机制漂移（本轮确认最新玩法补丁仍是 2026-09-01，其后四条为促销/合集/奖项）。
- canonical 与 title/description 长度 WARN 按 2026-10-29 决定不处理。

## 5. 给主 Agent 的决策摘要

```
QA 结果: PASS（零改动轮）
🔴 0 | 🟡 4（1 条新页 H1 风格、3 条既有页机会）
本轮无内容产出：SKIP 依据见 .agent/expand-shiftatmidnightwiki-2026-11-12.md
建议下一轮：授权「补节轮」（norbert 堵门 / faq TDH）或放宽森林题材的来源口径
```
