# SEO 修复清单 — 2026-11-24

站点：shroomandgloomwiki　模式：本地 + 线上
ERROR 0 / WARN 12

## ERROR（必须修）

无。

## WARN（口径偏离，暂不阻塞）

| 代码 | 位置 | 问题 |
|---|---|---|
| S-CANONICAL-STATIC | shroomandgloomwiki/lib/metadata.ts | canonical 只在攻略页生成，静态页（/, /faq, /guides …）没有 canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | shroomandgloomwiki.vercel.app/ | title 21 字符（口径 40–60） |
| L-DESC-LEN | shroomandgloomwiki.vercel.app/ | description 136 字符（口径 140–160） |
| L-CANONICAL | shroomandgloomwiki.vercel.app/ | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | shroomandgloomwiki.vercel.app/guides | title 34 字符（口径 40–60） |
| L-DESC-LEN | shroomandgloomwiki.vercel.app/guides | description 136 字符（口径 140–160） |
| L-CANONICAL | shroomandgloomwiki.vercel.app/guides | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | shroomandgloomwiki.vercel.app/faq | title 75 字符（口径 40–60） |
| L-CANONICAL | shroomandgloomwiki.vercel.app/faq | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | shroomandgloomwiki.vercel.app/tier-list | title 80 字符（口径 40–60） |
| L-CANONICAL | shroomandgloomwiki.vercel.app/tier-list | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | shroomandgloomwiki.vercel.app/guides/beginner-guide | title 72 字符（口径 40–60） |
