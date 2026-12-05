# SEO 修复清单 — 2026-12-05

站点：dirttownwiki　模式：本地 + 线上
ERROR 0 / WARN 14

## ERROR（必须修）

无。

## WARN（口径偏离，暂不阻塞）

| 代码 | 位置 | 问题 |
|---|---|---|
| S-CANONICAL-STATIC | dirttownwiki/lib/metadata.ts | canonical 只在攻略页生成，静态页（/, /faq, /guides …）没有 canonical（已知缺口，暂不处理） |
| P-INTERNAL | dirttownwiki/content/guides/controls-guide.md | 站内攻略链接 1 条（建议 ≥3） |
| P-INTERNAL | dirttownwiki/content/guides/grade-sticks-guide.md | 站内攻略链接 2 条（建议 ≥3） |
| L-TITLE-LEN | dirttownwiki.vercel.app/ | title 14 字符（口径 40–60） |
| L-CANONICAL | dirttownwiki.vercel.app/ | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | dirttownwiki.vercel.app/guides | title 27 字符（口径 40–60） |
| L-DESC-LEN | dirttownwiki.vercel.app/guides | description 122 字符（口径 140–160） |
| L-CANONICAL | dirttownwiki.vercel.app/guides | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | dirttownwiki.vercel.app/faq | title 20 字符（口径 40–60） |
| L-DESC-LEN | dirttownwiki.vercel.app/faq | description 114 字符（口径 140–160） |
| L-CANONICAL | dirttownwiki.vercel.app/faq | 没有 rel=canonical（已知缺口，暂不处理） |
| L-DESC-LEN | dirttownwiki.vercel.app/tier-list | description 131 字符（口径 140–160） |
| L-CANONICAL | dirttownwiki.vercel.app/tier-list | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | dirttownwiki.vercel.app/guides/beginner-guide | title 72 字符（口径 40–60） |
