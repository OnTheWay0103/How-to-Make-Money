# SEO 修复清单 — 2026-11-04

站点：silicagamewiki　模式：本地 + 线上
ERROR 0 / WARN 11

## ERROR（必须修）

无。

## WARN（口径偏离，暂不阻塞）

| 代码 | 位置 | 问题 |
|---|---|---|
| S-CANONICAL-STATIC | silicagamewiki/lib/metadata.ts | canonical 只在攻略页生成，静态页（/, /faq, /guides …）没有 canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | silicagamewiki.vercel.app/ | title 11 字符（口径 40–60） |
| L-CANONICAL | silicagamewiki.vercel.app/ | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | silicagamewiki.vercel.app/guides | title 24 字符（口径 40–60） |
| L-CANONICAL | silicagamewiki.vercel.app/guides | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | silicagamewiki.vercel.app/faq | title 17 字符（口径 40–60） |
| L-DESC-LEN | silicagamewiki.vercel.app/faq | description 111 字符（口径 140–160） |
| L-CANONICAL | silicagamewiki.vercel.app/faq | 没有 rel=canonical（已知缺口，暂不处理） |
| L-DESC-LEN | silicagamewiki.vercel.app/tier-list | description 128 字符（口径 140–160） |
| L-CANONICAL | silicagamewiki.vercel.app/tier-list | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | silicagamewiki.vercel.app/guides/beginner-guide | title 64 字符（口径 40–60） |
