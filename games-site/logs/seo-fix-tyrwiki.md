# SEO 修复清单 — 2026-12-16

站点：tyrwiki　模式：本地 + 线上
ERROR 0 / WARN 10

## ERROR（必须修）

无。

## WARN（口径偏离，暂不阻塞）

| 代码 | 位置 | 问题 |
|---|---|---|
| S-CANONICAL-STATIC | tyrwiki/lib/metadata.ts | canonical 只在攻略页生成，静态页（/, /faq, /guides …）没有 canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | tyrwiki.vercel.app/ | title 8 字符（口径 40–60） |
| L-CANONICAL | tyrwiki.vercel.app/ | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | tyrwiki.vercel.app/guides | title 21 字符（口径 40–60） |
| L-DESC-LEN | tyrwiki.vercel.app/guides | description 116 字符（口径 140–160） |
| L-CANONICAL | tyrwiki.vercel.app/guides | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | tyrwiki.vercel.app/faq | title 67 字符（口径 40–60） |
| L-CANONICAL | tyrwiki.vercel.app/faq | 没有 rel=canonical（已知缺口，暂不处理） |
| L-CANONICAL | tyrwiki.vercel.app/tier-list | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | tyrwiki.vercel.app/guides/armor-penetration-guide | title 68 字符（口径 40–60） |
