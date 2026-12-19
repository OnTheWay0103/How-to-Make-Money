# SEO 修复清单 — 2026-12-19

站点：godzillameleewiki　模式：本地 + 线上
ERROR 0 / WARN 9

## ERROR（必须修）

无。

## WARN（口径偏离，暂不阻塞）

| 代码 | 位置 | 问题 |
|---|---|---|
| S-CANONICAL-STATIC | godzillameleewiki/lib/metadata.ts | canonical 只在攻略页生成，静态页（/, /faq, /guides …）没有 canonical（已知缺口，暂不处理） |
| L-CANONICAL | godzillameleewiki.vercel.app/ | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | godzillameleewiki.vercel.app/guides | title 65 字符（口径 40–60） |
| L-CANONICAL | godzillameleewiki.vercel.app/guides | 没有 rel=canonical（已知缺口，暂不处理） |
| L-CANONICAL | godzillameleewiki.vercel.app/faq | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | godzillameleewiki.vercel.app/tier-list | title 91 字符（口径 40–60） |
| L-DESC-LEN | godzillameleewiki.vercel.app/tier-list | description 169 字符（口径 140–160） |
| L-CANONICAL | godzillameleewiki.vercel.app/tier-list | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | godzillameleewiki.vercel.app/guides/adventure-challenge-guide | title 115 字符（口径 40–60） |
