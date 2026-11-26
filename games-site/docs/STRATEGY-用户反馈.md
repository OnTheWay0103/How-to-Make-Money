# STRATEGY — 用户反馈（邮箱通道与月度分析）

> 建立：2026-11-27。反馈邮箱：`zhaoq8278@gmail.com`。

## 一、通道在哪（全部站点必须有）

| 位置 | 内容 | 覆盖 |
|---|---|---|
| `/contact` 页 | 完整说明 + `mailto:` 邮箱 | V1 85/85、V2 6/6、trending-sites 4/4 |
| 页脚（每页） | `Feedback: zhaoq8278@gmail.com`，`mailto` 的 subject 带站名 | V1 85/85（2026-11-27 加） |
| 模板 | `templates/wiki-base/components/Footer.tsx`、`games-sites-v2/templates/_shared/app/contact/page.tsx` | 新站自动继承 |

页脚 mailto 形如：
`mailto:zhaoq8278@gmail.com?subject=Feedback%20-%20Mistfall%20Hunter%20Wiki`
subject 前缀是**按站归类的机器可读标记**，分析脚本优先读它。
模板里的站名用 `{{SITE_NAME_URL}}`（`new-site.mjs` 生成时做 URL 编码；MUST NOT 在模板里写
`encodeURIComponent('{{SITE_NAME}}')` —— 站名带撇号会破坏 TS 语法，2026-11-25 教训）。

**新增站点的验收**：`grep -r "zhaoq8278@gmail.com" <site>/app/contact <site>/components/Footer.tsx`
两处都要有；页脚改动要先本地 `pnpm build` 通过再进部署。

## 二、把邮件变成可分析的数据（手动导出，不给脚本凭据）

1. Gmail 里给反馈邮件打标签（如 `site-feedback`）；
2. 导出二选一：
   - **整批**：Google Takeout → 邮件 → 只选该标签 → 得到 `.mbox`；
   - **单封**：打开邮件 → 右上「下载邮件」→ `.eml`，放进一个目录；
3. 跑摘要：
   ```bash
   node scripts/feedback-digest.mjs --mbox ~/Downloads/site-feedback.mbox --write
   node scripts/feedback-digest.mjs --dir ~/Desktop/feedback-eml/ --write
   ```
   输出写 `logs/feedback-digest-YYYY-MM-DD.md`；加 `--json` 供后续脚本消费。

脚本口径（`scripts/feedback-digest.mjs`）：
- 只读本地文件、不联网、不碰账号凭据；
- 发件人**只保留域名**，报告不落个人邮箱；
- 分类是关键词启发式：技术问题 / 内容纠错 / 内容建议 / 隐私 / 其他；
- 站点识别优先读 subject 的 `Feedback - <站名>`，否则用站名去正文做整词/去符号匹配；
- 高频主题是正文二元词组（≥2 次、去停用词），用来回答「用户关心什么」。

## 三、拿到摘要后怎么用（闭环）

| 分类 | 动作 | 交付物 |
|---|---|---|
| 技术问题 | 复现 → 修页面/链接 → 跑 `seo-check` / `check-ad-slots` | 修复 commit；`logs/qa-report.md` 记一笔 |
| 内容纠错 | 按双源素材核对；确认后改正文/数据 | 修稿 commit；错得系统性的写进 Profile |
| 内容建议 | 与新词表/GSC 对照；确有需求→进扩词或建站队列 | `keyword-results/{slug}-matrix.md` 更新 |
| 隐私 | 删除相关数据、回信确认 | 处理记录（不含来信人信息） |
| 其他 | 只归档，不追 | — |

**规则**：
- 反馈是**需求信号**，不是事实来源 —— 写进正文前仍要 ≥2 独立来源且 ≥1 官方（同 `docs/STRATEGY-内容生产.md`）。
- 同一问题 ≥3 封来信 → 视为高优先级，当轮处理；单封先记进摘要，不打断在建工作。
- 摘要报告落 `logs/`（机器/周期产物），不要往 `docs/` 放某一次的摘要。

## 四、当前状态与缺口

- V1/V2 联系页已全覆盖；V1 页脚邮箱 2026-11-27 已改代码，**等 Vercel 账户 402 恢复后**由
  `logs/pending-deploys.md`（85 站）按每日额度铺开。
- V2（Cloudflare Workers）页脚暂未加，需要时单独改 `games-sites-v2` 模板并重新部署。
- 暂无自动收取：每月的复盘轮（周一上午）人工导出一次、跑一次摘要即可，不必上定时任务。
