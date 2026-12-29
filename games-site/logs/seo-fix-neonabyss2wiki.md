# SEO 修复清单 — 2026-12-29

站点：neonabyss2wiki　模式：本地 + 线上
ERROR 0 / WARN 11

## ERROR（必须修）

无。

## WARN（口径偏离，暂不阻塞）

| 代码 | 位置 | 问题 |
|---|---|---|
| S-CANONICAL-STATIC | neonabyss2wiki/lib/metadata.ts | canonical 只在攻略页生成，静态页（/, /faq, /guides …）没有 canonical（已知缺口，暂不处理） |
| P-LEAD-LEN | neonabyss2wiki/content/guides/neon-abyss-2-codes.md | 首段 23 词（口径 40–60） |
| L-TITLE-LEN | neonabyss2wiki.vercel.app/ | title 17 字符（口径 40–60） |
| L-CANONICAL | neonabyss2wiki.vercel.app/ | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | neonabyss2wiki.vercel.app/guides | title 30 字符（口径 40–60） |
| L-DESC-LEN | neonabyss2wiki.vercel.app/guides | description 132 字符（口径 140–160） |
| L-CANONICAL | neonabyss2wiki.vercel.app/guides | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | neonabyss2wiki.vercel.app/faq | title 77 字符（口径 40–60） |
| L-CANONICAL | neonabyss2wiki.vercel.app/faq | 没有 rel=canonical（已知缺口，暂不处理） |
| L-CANONICAL | neonabyss2wiki.vercel.app/tier-list | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | neonabyss2wiki.vercel.app/guides/neon-abyss-2-1-0-update | title 74 字符（口径 40–60） |
