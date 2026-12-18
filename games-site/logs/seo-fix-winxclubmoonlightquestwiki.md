# SEO 修复清单 — 2026-12-18

站点：winxclubmoonlightquestwiki　模式：本地 + 线上
ERROR 0 / WARN 10

## ERROR（必须修）

无。

## WARN（口径偏离，暂不阻塞）

| 代码 | 位置 | 问题 |
|---|---|---|
| S-CANONICAL-STATIC | winxclubmoonlightquestwiki/lib/metadata.ts | canonical 只在攻略页生成，静态页（/, /faq, /guides …）没有 canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | winxclubmoonlightquestwiki.vercel.app/ | title 32 字符（口径 40–60） |
| L-CANONICAL | winxclubmoonlightquestwiki.vercel.app/ | 没有 rel=canonical（已知缺口，暂不处理） |
| L-CANONICAL | winxclubmoonlightquestwiki.vercel.app/guides | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | winxclubmoonlightquestwiki.vercel.app/faq | title 38 字符（口径 40–60） |
| L-DESC-LEN | winxclubmoonlightquestwiki.vercel.app/faq | description 132 字符（口径 140–160） |
| L-CANONICAL | winxclubmoonlightquestwiki.vercel.app/faq | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | winxclubmoonlightquestwiki.vercel.app/tier-list | title 71 字符（口径 40–60） |
| L-CANONICAL | winxclubmoonlightquestwiki.vercel.app/tier-list | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | winxclubmoonlightquestwiki.vercel.app/guides/beginner-guide | title 92 字符（口径 40–60） |
