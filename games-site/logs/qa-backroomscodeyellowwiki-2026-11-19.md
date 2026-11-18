# QA Report — backroomscodeyellowwiki — 2026-11-19

> 模式：quick | 审核员：独立 QA Agent（与建站 Agent 隔离）
> 站点：https://backroomscodeyellowwiki.vercel.app （Steam appid 4694270，GameMechanic，EA 2026-09-25，$9.99，1–6 人 online co-op）
> 范围：8 篇 `content/guides/*.md` + `/faq` + `/tier-list`

## 结论：🟡 PASS（含警告）

- 🔴 阻断：**0**
- 🟡 警告：**4**（均为轻微 / 已知暂缓项，均不阻断）
- ✅ 通过：编造检查、一致性、模板残留、build、线上可达、GA4、GSC、dashboard 注册、sitemap、SEO 门禁

---

## 一、编造检查（逐条核对 sources 与官方来源）

**结论：✅ 未发现无来源编造。** 站点采用「官方补丁/商店页为准，社区内容一律标 `[Community]`，未证实标 `[Unconfirmed]`」的纪律，强度高于多数站点。

### 实体名（Smilers / Hounds / Facelings / Skin-Stealers / Wretches / Bone Thieves）
- 全语料 grep：`content/` `app/` `components/` `lib/` 命中 **0**——站点未把任何命名实体写成确认事实。
- 事实核验（WebSearch）：这些编号名（Smiler=Entity 3、Hound=Entity 8、Faceling=Entity 9 等）出自竞站 `backrooms-code-yellow.wiki` 与 Backrooms Fandom，属**社区/Fandom  lore，非 GameMechanic 官方命名**（无单一官方 canon）。
- 站点做法正确：`entities-and-stuns.md` 明确「官方没有发布任何实体名称、血量、伤害数字、眩晕秒数」，只把竞站的四类行为（passive wanderers / territorial hostiles / active hunters / ambushers）标 `[Community]`。**符合规范，非问题。**

### 楼层/关卡名
- `map-and-navigation.md` 明确写「官方没有公布编号关卡清单」，纠正竞站 level list 暗示；`level load` 处精确说明是引擎词汇（载入场景）不是编号关卡。✅

### 任务/资金机制
- 资金循环、dropbox、research data、end day 均引 Steam 商店页 + Patch #4/#10/#12；「end day 无限刷钱被修」「starting funds 提高」引 Patch #10。✅
- 相机任务「3 台 tripod、约 100 米、image board」明确标 `[Community]`，注明官方只确认 tripod camera / footage / dropbox。✅

### 道具
- tripod camera / tape / med syringe / cardboard cutout / furniture / doors 各引对应补丁（#3/#5/#7/#8/#12/#13 + med syringe quick patch）。cardboard cutout 的用途明确写「patch note 未说明功能，不臆造」。✅

### 联机流程
- Patch #9「存档→退菜单→开房→读档→邀请」引官方原文，逐字一致。✅

### 补丁号
- 版本徽章统一 `Early Access, Patch #18`。经 WebSearch 核实 Patch #18 为真实官方更新（"Main Menu Settings Bug Fix"，2026-10-02，Steam App 4694270 news）。
- Patch #15「Entity Speed and Temp FPS Limit」含 **144 FPS 临时上限**亦经核实为真。✅（见下方 🟡-2 来源列表问题）

### 竞站内容层级
- 竞站 `backrooms-code-yellow.wiki` 的编号/清单一律只作 `Community`，正文未把其星级/清单搬成事实。✅

---

## 二、一致性（同站多页对同一事实）

| 事实 | 表现 | 结论 |
|---|---|---|
| 价格 | 全部 $9.99（8 篇 + /faq + 首页 + tier-list） | ✅ |
| 发售/EA 状态 | 全部 25 September 2026 / Early Access | ✅ |
| 平台 | 全部 Windows only，无主机/无 crossplay | ✅ |
| 联机人数 | 全部 1–6 online co-op，单人支持 | ✅ |
| 版本徽章 | 8 篇统一 `Patch #18` | ✅ |
| 评测线 | 498 reviews / 50% Mixed（beginner、faq-guide、tier-list、首页一致） | ✅ |
| 系统需求 | faq-guide 与 map 指南相容（后者省略 CPU 但不矛盾） | ✅ |
| tier-list 性质 | 明确写 "editorial priority order, not a datamined power ranking"，每层标官方依据，末层直言功能未公布 | ✅ 非客观强度榜 |

---

## 三、残留扫描

- `node scripts/check-site-residue.mjs backroomscodeyellowwiki` → **exit 0，无模板残留**。
- 人工扫标题/metadata：`boss` / `achievement` 模板文案 0 命中（faq-guide 正文的 "Achievements or DLC?" 是真实问答，答「No」，非模板）。
- 跨站游戏名（witchspire/mistfall/aincrad/themound/spiritvale/grainrot/sephiria）在 `app/` `lib/` `components/` **0 命中**。✅

---

## 四、基建复查

| 项 | 证据 | 结论 |
|---|---|---|
| Build | `pnpm build` **exit 0**，21/21 静态页生成 | ✅ |
| 线上可达 | `--resolve` 实测 200：`/`、`/guides/beginner-guide`、`/faq`、`/tier-list`、`/sitemap.xml`、`/google12f8715471cef7b7.html` 全部 200 | ✅ |
| GA4 | `lib/seo-config.ts` `googleAnalyticsId: 'G-3SPELMGGSS'`；线上首页渲染含 `G-3SPELMGGSS` | ✅ |
| Dashboard 注册 | `check-dashboard-registry.mjs --site backroomscodeyellowwiki` → exit 0「已在 dashboard 注册」 | ✅ |
| GSC 验证文件 | `public/google12f8715471cef7b7.html` 存在，线上 200 | ✅ |
| Sitemap | 16 条 URL = 8 攻略 + 8 路由页（≥ 攻略页数 8） | ✅ |
| H1 数量 | 8 攻略 + /faq + /tier-list 线上均**恰好 1 个 `<h1>`** | ✅ |
| 广告位 | `lib/adsterra-zones.ts` 为空（与同批 mycopunkwiki 一致，模板默认） | 🟡-4（待台账注入，非建站缺陷） |

---

## 五、门禁复核（独立重跑）

```
node scripts/seo-check.mjs --site backroomscodeyellowwiki --live --report logs/seo-fix-backroomscodeyellowwiki.md
```
- **exit code = 0**
- **ERROR = 0 / WARN = 10**
- WARN 明细：`L-TITLE-LEN ×4`、`L-CANONICAL ×4`、`S-CANONICAL-STATIC ×1`、`L-DESC-LEN ×1`
- 依据 2026-10-29 决定：**canonical 与 title/description 长度两项暂不处理**，只记数不改页。故判 PASS。

---

## 六、写作规格（本次新增 8 篇）

| 页 | title 字符 | desc 字符 | 正文词数 | 首段词数 |
|---|--:|--:|--:|--:|
| beginner-guide | 55 | 149 | 1925 | 61 🟡 |
| entities-and-stuns | 51 | 152 | 1558 | 57 |
| faq-guide | 53 | 154 | 1722 | 56 |
| how-to-play-with-friends | 53 | 151 | 1615 | 62 🟡 |
| items-and-tools | 44 | 154 | 1677 | 53 |
| lost-employee-rescue | 49 | 156 | 1565 | 61 🟡 |
| map-and-navigation | 47 | 153 | 1470 | 57 |
| tasks-and-funding | 46 | 147 | 1513 | 55 |

- 总词数 **13,045**（≥ 8,000）；单篇最低 1,470（≥ 1,200）；FAQ 类 1,722（≥ 800）。✅
- title 全在 44–55（40–60）；description 全在 147–156（140–160）。✅
- 首段 3 篇超 60 词（+1~+2）— 见 🟡-3。

---

## 七、问题清单（文件:行号 + 修法）

### 🟡-1 `/faq` 与 `faq-guide.md` 主题重度重叠
- 位置：`backroomscodeyellowwiki/app/faq/page.tsx:15-66` 与 `content/guides/faq-guide.md:47-151`
- 问题：两者都覆盖 release / price / platforms / crossplay / mods / demo / codes / community，存在自噬/抢词。
- 判定：属 `docs/STRATEGY-内容生产.md` §"已知缺口" 记录的 **`/faq` vs `faq*.md` 重复项**，用户 2026-10-27 已决定「内容分工政策暂缓」。**非本轮建站缺陷，不阻断。**
- 修法（待该政策落地后）：定 `/faq` 为购买前速答、`faq-guide` 收敛为深度问答并互链 canonical。

### 🟡-2 `beginner-guide.md` 的 Patch #15「144 FPS 上限」未进本页 sources
- 位置：`content/guides/beginner-guide.md:51`（正文）vs `beginner-guide.md:13-21`（sources 只有 #10 / #17 / community）
- 事实本身**为真**（官方 Patch #15 "Entity Speed and Temp FPS Limit" 含 144 FPS 临时上限，已核实）。
- 问题：该页 sources 列表未收录 Patch #15 链接，属来源列表不全（非编造）。
- 修法：在 beginner-guide frontmatter `sources` 补一条 Official：Patch #15（144 FPS 临时上限 + entity speed），或改句为「见 Patch #15」。可顺手同步 #11/#5 亦可，但 #11/#5 已在其它页 sources 覆盖。

### 🟡-3 三篇首段略超 60 词
- 位置：`beginner-guide.md:26`（61 词）、`how-to-play-with-friends.md:26`（62 词）、`lost-employee-rescue.md:28`（61 词）
- 规格：首段 40–60 词直答。超 1–2 词，属轻微偏离。
- 修法：各删 1–2 个修饰词即可，不阻断。

### 🟡-4 广告位为空（pending 人工台账）
- 位置：`backroomscodeyellowwiki/lib/adsterra-zones.ts`（`global: []`、`guide: []`）
- `check-ad-slots.mjs` 报「无广告 ID」。与同批 `mycopunkwiki` 完全一致，属**新站模板默认**，广告 zone 由飞书「站点台账(人工)」两列 → `sync-ledger-manual.mjs` → `adsterra-sync.mjs` 注入。
- 判定：**非建站缺陷**；属待办的人工回填步骤。上线初期无广告 = 无收入，需在台账登记两列后走 20:00 回填脚本。
- 修法：人工在「站点台账(人工)2026-11」为该站填 `广告位1-global` / `广告位2-guide` 代码，等待 20:00 自动回填部署。

---

## 八、总结

内容质量高：零编造、零模板残留、事实标注纪律严格（官方/社区/未证实三层清晰），8 篇词数与写作规格全部达线，tier-list 正确写成编辑优先级而非客观强度榜。基建全绿（build/线上/GA4/GSC/dashboard/sitemap/SEO exit 0）。4 条警告均为轻微或已知暂缓项，不阻断部署。

**建议：可放行（提交）。** 唯一需运营跟进的是 🟡-4 广告位待人工台账注入（新站常规步骤），以及 🟡-2 补一条 Patch #15 source。
