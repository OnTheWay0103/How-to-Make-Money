# SEO 修复清单 — 2026-12-05

站点：psychosleuthwiki　模式：本地 + 线上
ERROR 0 / WARN 13

## ERROR（必须修）

无。

## WARN（口径偏离，暂不阻塞）

| 代码 | 位置 | 问题 |
|---|---|---|
| S-CANONICAL-STATIC | psychosleuthwiki/lib/metadata.ts | canonical 只在攻略页生成，静态页（/, /faq, /guides …）没有 canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | psychosleuthwiki.vercel.app/ | title 18 字符（口径 40–60） |
| L-CANONICAL | psychosleuthwiki.vercel.app/ | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | psychosleuthwiki.vercel.app/guides | title 31 字符（口径 40–60） |
| L-DESC-LEN | psychosleuthwiki.vercel.app/guides | description 131 字符（口径 140–160） |
| L-CANONICAL | psychosleuthwiki.vercel.app/guides | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | psychosleuthwiki.vercel.app/faq | title 24 字符（口径 40–60） |
| L-DESC-LEN | psychosleuthwiki.vercel.app/faq | description 118 字符（口径 140–160） |
| L-CANONICAL | psychosleuthwiki.vercel.app/faq | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | psychosleuthwiki.vercel.app/tier-list | title 76 字符（口径 40–60） |
| L-DESC-LEN | psychosleuthwiki.vercel.app/tier-list | description 164 字符（口径 140–160） |
| L-CANONICAL | psychosleuthwiki.vercel.app/tier-list | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | psychosleuthwiki.vercel.app/guides/beginner-guide | title 74 字符（口径 40–60） |
