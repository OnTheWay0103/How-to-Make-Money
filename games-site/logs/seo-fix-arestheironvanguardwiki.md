# SEO 修复清单 — 2026-12-03

站点：arestheironvanguardwiki　模式：本地 + 线上
ERROR 0 / WARN 8

## ERROR（必须修）

无。

## WARN（口径偏离，暂不阻塞）

| 代码 | 位置 | 问题 |
|---|---|---|
| S-CANONICAL-STATIC | arestheironvanguardwiki/lib/metadata.ts | canonical 只在攻略页生成，静态页（/, /faq, /guides …）没有 canonical（已知缺口，暂不处理） |
| L-CANONICAL | arestheironvanguardwiki.vercel.app/ | 没有 rel=canonical（已知缺口，暂不处理） |
| L-CANONICAL | arestheironvanguardwiki.vercel.app/guides | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | arestheironvanguardwiki.vercel.app/faq | title 81 字符（口径 40–60） |
| L-CANONICAL | arestheironvanguardwiki.vercel.app/faq | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | arestheironvanguardwiki.vercel.app/tier-list | title 78 字符（口径 40–60） |
| L-CANONICAL | arestheironvanguardwiki.vercel.app/tier-list | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | arestheironvanguardwiki.vercel.app/guides/beginner-guide | title 85 字符（口径 40–60） |
