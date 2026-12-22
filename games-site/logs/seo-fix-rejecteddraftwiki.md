# SEO 修复清单 — 2026-12-22

站点：rejecteddraftwiki　模式：本地 + 线上
ERROR 0 / WARN 10

## ERROR（必须修）

无。

## WARN（口径偏离，暂不阻塞）

| 代码 | 位置 | 问题 |
|---|---|---|
| S-CANONICAL-STATIC | rejecteddraftwiki/lib/metadata.ts | canonical 只在攻略页生成，静态页（/, /faq, /guides …）没有 canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | rejecteddraftwiki.vercel.app/ | title 19 字符（口径 40–60） |
| L-CANONICAL | rejecteddraftwiki.vercel.app/ | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | rejecteddraftwiki.vercel.app/guides | title 32 字符（口径 40–60） |
| L-CANONICAL | rejecteddraftwiki.vercel.app/guides | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | rejecteddraftwiki.vercel.app/faq | title 76 字符（口径 40–60） |
| L-CANONICAL | rejecteddraftwiki.vercel.app/faq | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | rejecteddraftwiki.vercel.app/tier-list | title 78 字符（口径 40–60） |
| L-CANONICAL | rejecteddraftwiki.vercel.app/tier-list | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | rejecteddraftwiki.vercel.app/guides/automation-idle-guide | title 82 字符（口径 40–60） |
