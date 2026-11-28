# SEO 修复清单 — 2026-11-28

站点：pixelgun2wiki　模式：本地 + 线上
ERROR 0 / WARN 12

## ERROR（必须修）

无。

## WARN（口径偏离，暂不阻塞）

| 代码 | 位置 | 问题 |
|---|---|---|
| S-CANONICAL-STATIC | pixelgun2wiki/lib/metadata.ts | canonical 只在攻略页生成，静态页（/, /faq, /guides …）没有 canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | pixelgun2wiki.vercel.app/ | title 16 字符（口径 40–60） |
| L-CANONICAL | pixelgun2wiki.vercel.app/ | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | pixelgun2wiki.vercel.app/guides | title 29 字符（口径 40–60） |
| L-DESC-LEN | pixelgun2wiki.vercel.app/guides | description 131 字符（口径 140–160） |
| L-CANONICAL | pixelgun2wiki.vercel.app/guides | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | pixelgun2wiki.vercel.app/faq | title 69 字符（口径 40–60） |
| L-CANONICAL | pixelgun2wiki.vercel.app/faq | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | pixelgun2wiki.vercel.app/tier-list | title 65 字符（口径 40–60） |
| L-DESC-LEN | pixelgun2wiki.vercel.app/tier-list | description 163 字符（口径 140–160） |
| L-CANONICAL | pixelgun2wiki.vercel.app/tier-list | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | pixelgun2wiki.vercel.app/guides/beginner-guide | title 73 字符（口径 40–60） |
