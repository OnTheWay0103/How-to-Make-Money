# SEO 修复清单 — 2026-12-08

站点：voidbreakerwiki　模式：本地 + 线上
ERROR 0 / WARN 11

## ERROR（必须修）

无。

## WARN（口径偏离，暂不阻塞）

| 代码 | 位置 | 问题 |
|---|---|---|
| S-CANONICAL-STATIC | voidbreakerwiki/lib/metadata.ts | canonical 只在攻略页生成，静态页（/, /faq, /guides …）没有 canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | voidbreakerwiki.vercel.app/ | title 17 字符（口径 40–60） |
| L-CANONICAL | voidbreakerwiki.vercel.app/ | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | voidbreakerwiki.vercel.app/guides | title 30 字符（口径 40–60） |
| L-DESC-LEN | voidbreakerwiki.vercel.app/guides | description 125 字符（口径 140–160） |
| L-CANONICAL | voidbreakerwiki.vercel.app/guides | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | voidbreakerwiki.vercel.app/faq | title 74 字符（口径 40–60） |
| L-CANONICAL | voidbreakerwiki.vercel.app/faq | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | voidbreakerwiki.vercel.app/tier-list | title 65 字符（口径 40–60） |
| L-CANONICAL | voidbreakerwiki.vercel.app/tier-list | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | voidbreakerwiki.vercel.app/guides/achievements-guide | title 77 字符（口径 40–60） |
