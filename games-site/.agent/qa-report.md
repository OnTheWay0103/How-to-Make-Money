## QA Report — 2026-11-11 04:xx（本机）/ 2026-11-10 15:xx（美东）

### 执行摘要
- 模式: quick
- 范围: 1 站 1 篇 guide（shiftatmidnightwiki → `content/guides/new-customers-guide.md`）
- 结果: ✅ 通过（0 🔴 / 0 🟡）

### 虚构检测

新页的游戏专有名词逐个核对，均有可指认来源：

| 名词 | 验证方式 | 结论 |
|---|---|---|
| 45 new customers（15 + 30） | Steam News API 公告 2026-08-20 / 2026-09-01 逐字引用 | ✅ 官方 |
| Cara Hastings / Dave Buster / Elise Hart / Grace Harper / Judith Calhoun / Kelechi Okafor / Ren Takahashi / Rimple Urkel / Toby Finch / Travis Dunn / Wade Callahan / Youssef Morad | shiftatmidnight.wiki 名册 + FuxoLogy 对照表**双源一致** | ✅ |
| Oswald Snoot | 两来源对 tell 说法冲突 | ⚠️ 页面明确写「未定论，不要按名字开枪」，未采信任一方 |
| Trey Banks / Frank Park / Jin Seo / Mateo Benitez / Dia Nuur / Troy Howes | 仅 FuxoLogy 单源 | ⚠️ 页面标注单源，写明「不是已证实的 tell」 |
| 9-01 批次 30 人具体姓名 | 社区名册明确说尚未逐一点名 | ✅ 页面写「不要相信声称列全 30 人的清单」 |
| LOCKED AND LOADED / security cameras / Endless patience | 官方公告原文 | ✅ |

### 模板残留检测
- 其他游戏名残留（A）：0 命中
- 模板描述残留（B）：0 命中
- 工作室残留（C）：0 命中
- AI 套话（in the world of / whether you're a / remember to）：0 命中

### 内部一致性
- 引用的工具名（NET Database、Emotiscope、Anomaly Lens）与站内 `doppelganger-guide` / `all-doppelgangers-list` 一致
- 与 `all-doppelgangers-list` 的边界写清：该页是首发名单，新页是更新后名单，互链

### 基建检查

| 站点 | Build | Deploy | 新页线上 | Sitemap | GA4 | GSC | 广告位 |
|------|:--:|:--:|:--:|:--:|:--:|:--:|:--:|
| shiftatmidnightwiki | ✅ 59/59 | ✅ 200 | ✅ 200 | ✅ 含新页 | ✅ G-M8577QD2NQ | ✅ | ✅ local + live |

- SEO：`seo-check.mjs` local ERROR 0 / WARN 77，live ERROR 0 / WARN 87（WARN 均为既有的 description 长度与词数口径，按 2026-10-29 决定暂不处理）
- 广告位：`check-ad-slots.mjs` exit 0；`--live` 1/1 通过

### 结论
✅ PASS — 可提交。

---

## QA Report — 新建站 godzillameleewiki（2026-11-11 04:3x 本机 / 2026-11-10 15:3x 美东）

### 执行摘要
- 模式: quick（新建站首次上线）
- 范围: `godzillameleewiki/` — 8 篇 guide + FAQ 页 + tier-list 页
- 结果: ✅ PASS（0 🔴）；广告位 2 个 zone 待人工填（见下）

### 建站闸门留档（来源 `.agent/daily-scan-2026-11-11.md`）
- 闸 1：独立词 79 / 攻略型词 16（绝对值双过）
- 闸 2：`P = max(探测 0.5, SERP 2) = 2 < 3` — SERP 查到 `godzilladestroyallmonsters.wiki`（sitemap 34 条，厚站计 1）+ games.gg hub（约 1）
- 闸 3：8 页均有词 + 2 独立来源且含官方（Atari 新闻稿 + PlayStation Blog）

### 内容
| 页面 | 词数（正文） | title/desc |
|---|---:|---|
| beginner-guide | 1301 | 54 / 156 |
| controls-guide | 1315 | 56 / 147 |
| all-characters-guide | 1334 | 60 / 153 |
| unlock-all-monsters-guide | 1332 | 56 / 148 |
| combat-mechanics-guide | 1273 | 52 / 149 |
| stages-guide | 1321 | 58 / 141 |
| faq-content | 1252 | 57 / 149 |
| tier-list-guide | 1275 | 56 / 145 |
| **合计** | **10,403** | 8 页均 ≥1,200 |

### 事实核验
| 断言 | 来源 | 结论 |
|---|---|---|
| 2026-11-03 发售 / $29.99 / PS5·XSX·Steam·Switch·Switch 2 | Atari 新闻稿（gamespress 转载） | ✅ 官方 |
| 12 只怪兽、4 只初始（Heisei Godzilla / Anguirus / Megalon / Gigan） | howtovideogame.com + 社区 wiki | ✅ 双源 |
| 用 1974 昭和机械哥斯拉替换 1993 机械哥斯拉 2 | howtovideogame.com | ✅ 单源已标注 |
| 8 张地图 + 昼夜 | 社区 wiki `godzilladestroyallmonsters.wiki/guides/maps/` | ✅ |
| 伤害分锐器/钝器、能量共享、Rage 是拾取物 | 社区 wiki + PlayStation Blog | ✅ 双源（官方确认 Anguirus 尖刺格挡、Kiryu AZC） |
| 跨平台联机 / 奖杯列表 / 安装体积 | 未找到官方或双源 | ⚠️ 页面写 **Unconfirmed**，未编造 |
| 2002 原版地图布局细节 | 仅 2002 继承、remaster 未确认 | ⚠️ 页面逐处标注「probable / not confirmed」 |

### 基建检查
| 站点 | Build | Deploy | 线上 | Sitemap | GA4 | 看板注册 | 广告位 |
|------|:--:|:--:|:--:|:--:|:--:|:--:|:--:|
| godzillameleewiki | ✅ 21/21 静态页 | ✅ HTTP 200 | ✅ / /guides/beginner-guide /tier-list 均 200 | ✅ 8 篇 guide 全含 | ✅ G-BJP0BBNB7E（prop 563659298） | ✅ `check-dashboard-registry` exit 0 | 🔴 两个 zone 无 ID → 待人工填飞书 |

- SEO 本地：`seo-check.mjs --site godzillameleewiki` exit 0，ERROR 0 / WARN 1（canonical 静态页，已知缺口）
- SEO 线上：`--live` exit 0，ERROR 0 / WARN 9；其中 L-TITLE-LEN ×3（`/guides` 65、`/tier-list` 91、`all-characters-guide` 115）由 layout 拼接「| Godzilla: Destroy All Monsters Melee Remastered Wiki」导致，属标题长度口径，按 2026-10-29 决定暂不处理
- 广告位：`check-ad-slots.mjs godzillameleewiki` **FAIL** — `global/SocialBar`、`guide/NativeBanner` 无 ID。新站 Adsterra zone 唯一入口是飞书「站点台账(人工)」两列，**未手改 `lib/adsterra-zones.ts`**；待人工填后 20:00 回填脚本自动注入并重部署
- 模板残留：`deploy-wiki-site.sh` 第 0b 步 0 命中
- GSC：`public/google12f8715471cef7b7.html` 已随模板生成，线上可访问；属性是否已建待 `gsc-auth.mjs --status` 对账（不填「是」）

### 结论
✅ PASS — 内容与结构可提交；**待人工**：飞书两列广告位代码（填完广告位检查才会 exit 0）、GSC 建属性并验证。
