# SEO 修复清单 — 2026-12-21

站点：carnivalhuntwiki　模式：本地 + 线上
ERROR 0 / WARN 9

## ERROR（必须修）

无。

## WARN（口径偏离，暂不阻塞）

| 代码 | 位置 | 问题 |
|---|---|---|
| S-CANONICAL-STATIC | carnivalhuntwiki/lib/metadata.ts | canonical 只在攻略页生成，静态页（/, /faq, /guides …）没有 canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | carnivalhuntwiki.vercel.app/ | title 18 字符（口径 40–60） |
| L-CANONICAL | carnivalhuntwiki.vercel.app/ | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | carnivalhuntwiki.vercel.app/guides | title 31 字符（口径 40–60） |
| L-CANONICAL | carnivalhuntwiki.vercel.app/guides | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | carnivalhuntwiki.vercel.app/faq | title 64 字符（口径 40–60） |
| L-CANONICAL | carnivalhuntwiki.vercel.app/faq | 没有 rel=canonical（已知缺口，暂不处理） |
| L-CANONICAL | carnivalhuntwiki.vercel.app/tier-list | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | carnivalhuntwiki.vercel.app/guides/beginner-guide | title 66 字符（口径 40–60） |
