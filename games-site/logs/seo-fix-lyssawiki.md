# SEO 修复清单 — 2026-12-07

站点：lyssawiki　模式：本地 + 线上
ERROR 0 / WARN 10

## ERROR（必须修）

无。

## WARN（口径偏离，暂不阻塞）

| 代码 | 位置 | 问题 |
|---|---|---|
| S-CANONICAL-STATIC | lyssawiki/lib/metadata.ts | canonical 只在攻略页生成，静态页（/, /faq, /guides …）没有 canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | lyssawiki.vercel.app/ | title 27 字符（口径 40–60） |
| L-DESC-LEN | lyssawiki.vercel.app/ | description 169 字符（口径 140–160） |
| L-CANONICAL | lyssawiki.vercel.app/ | 没有 rel=canonical（已知缺口，暂不处理） |
| L-CANONICAL | lyssawiki.vercel.app/guides | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | lyssawiki.vercel.app/faq | title 81 字符（口径 40–60） |
| L-CANONICAL | lyssawiki.vercel.app/faq | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | lyssawiki.vercel.app/tier-list | title 66 字符（口径 40–60） |
| L-CANONICAL | lyssawiki.vercel.app/tier-list | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | lyssawiki.vercel.app/guides/lyssa-battle-guide | title 85 字符（口径 40–60） |
