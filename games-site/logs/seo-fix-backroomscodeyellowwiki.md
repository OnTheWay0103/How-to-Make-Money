# SEO 修复清单 — 2026-11-18

站点：backroomscodeyellowwiki　模式：本地 + 线上
ERROR 0 / WARN 10

## ERROR（必须修）

无。

## WARN（口径偏离，暂不阻塞）

| 代码 | 位置 | 问题 |
|---|---|---|
| S-CANONICAL-STATIC | backroomscodeyellowwiki/lib/metadata.ts | canonical 只在攻略页生成，静态页（/, /faq, /guides …）没有 canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | backroomscodeyellowwiki.vercel.app/ | title 27 字符（口径 40–60） |
| L-CANONICAL | backroomscodeyellowwiki.vercel.app/ | 没有 rel=canonical（已知缺口，暂不处理） |
| L-DESC-LEN | backroomscodeyellowwiki.vercel.app/guides | description 138 字符（口径 140–160） |
| L-CANONICAL | backroomscodeyellowwiki.vercel.app/guides | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | backroomscodeyellowwiki.vercel.app/faq | title 78 字符（口径 40–60） |
| L-CANONICAL | backroomscodeyellowwiki.vercel.app/faq | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | backroomscodeyellowwiki.vercel.app/tier-list | title 88 字符（口径 40–60） |
| L-CANONICAL | backroomscodeyellowwiki.vercel.app/tier-list | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | backroomscodeyellowwiki.vercel.app/guides/beginner-guide | title 85 字符（口径 40–60） |
