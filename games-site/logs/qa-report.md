## QA Report — 2026-11-28 (shiftatmidnightwiki expand)

### 执行摘要
- 模式: quick
- 范围: 1 站（shiftatmidnightwiki）/ 1 篇新增 guide
- 结果: ✅ PASS（0 阻断 / 1 内容警告 / 0 基建缺陷）

### 变更清单

| 页面 | 页型 | 词数 | 来源层级 |
|---|---|---:|---|
| `character-customization-guide` | 核心机制（外观系统） | 1,495 | Official 3 / Community 2 / Editorial 1 |

### 内容审核

| 项 | 结果 |
|---|---|
| 虚构检测 | ✅ 通过。角色定制为官方功能（Xbox 商店 feature list "Character customisation"）；帽子来源为官方 2026-02-23 Steam 公告原文 "Uniform Customization: Hats have been added to the dress code."；宠物四选一（猫/哈士奇/小狗/鹅）与前三班药品期限来自官方 2026-07-08 公告；locker/hat locker 与 MODELS/HATS 菜单来自 Thunderstore Disguise 模组页；"My only wish is that I could play as a female." 为 Steam 评测原文（Penelope, 6.9h）。未编造帽子数量、解锁码、价格或数值 |
| 诚实标注 | ✅ 帽子数量/解锁方式/是否跨班保存、locker 具体位置、原版帽子是否对队友可见均标 `[Unconfirmed]` 或不作断言 |
| 内部一致性 | ⚠️ 1 项：`coop-strategy-guide.md` 仍写 "exact options ... are not documented in public sources"，与本次官方公告证据不符。建议下一轮把该段改为指向新页，避免两页说法冲突 |
| 模板残留 | ✅ `check-site-residue.mjs` 通过 |
| 中英混用 / AI 套话 | ✅ 未发现 |

### 基建检查

| 项 | 命令 | 结果 |
|---|---|---|
| Build | `pnpm build` | ✅ exit 0，`/guides/character-customization-guide` 出现在 prerender 列表 |
| Lint（本次改动） | `node scripts/lint-guides.mjs shiftatmidnightwiki --changed` | ✅ exit 0 |
| SEO 本地 | `node scripts/seo-check.mjs --site shiftatmidnightwiki` | ✅ `ERROR 0 / WARN 77` |
| SEO 线上 | `node scripts/seo-check.mjs --site shiftatmidnightwiki --live --report logs/seo-fix-shiftatmidnightwiki.md` | ✅ `ERROR 0 / WARN 87` |
| 广告位 | `node scripts/check-ad-slots.mjs shiftatmidnightwiki` | ✅ exit 0 |
| 部署 | `./deploy-wiki-site.sh shiftatmidnightwiki` | ✅ exit 0，新部署 `shiftatmidnightwiki-dwxcn8dlf-zhaoq0103s-projects.vercel.app` |
| 线上页面 | `GET /guides/character-customization-guide` | ✅ HTTP 200，title/description 与 frontmatter 一致 |

### 发现清单

| # | 严重度 | 文件 | 问题类型 | 描述 | 建议操作 |
|---|---|---|---|---|---|
| 1 | 🟡 | `shiftatmidnightwiki/content/guides/coop-strategy-guide.md` | 一致性 | 该页称定制选项未公开，本次已用官方公告与模组文档补上帽子与 locker 事实 | 下一轮把该段改为引用 `character-customization-guide`，不阻塞本次提交 |

### 结论

PASS。1 篇新增页面，来源 ≥2 独立且含官方，无虚构；SEO / 广告位 / 构建 / 部署全部通过，线上 200。
