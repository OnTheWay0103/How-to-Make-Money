# SEO 修复清单 — 2026-12-15

站点：redball4wiki　模式：本地 + 线上
ERROR 0 / WARN 12

## ERROR（必须修）

无。

## WARN（口径偏离，暂不阻塞）

| 代码 | 位置 | 问题 |
|---|---|---|
| S-CANONICAL-STATIC | redball4wiki/lib/metadata.ts | canonical 只在攻略页生成，静态页（/, /faq, /guides …）没有 canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | redball4wiki.vercel.app/ | title 15 字符（口径 40–60） |
| L-CANONICAL | redball4wiki.vercel.app/ | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | redball4wiki.vercel.app/guides | title 28 字符（口径 40–60） |
| L-DESC-LEN | redball4wiki.vercel.app/guides | description 123 字符（口径 140–160） |
| L-CANONICAL | redball4wiki.vercel.app/guides | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | redball4wiki.vercel.app/faq | title 74 字符（口径 40–60） |
| L-DESC-LEN | redball4wiki.vercel.app/faq | description 139 字符（口径 140–160） |
| L-CANONICAL | redball4wiki.vercel.app/faq | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | redball4wiki.vercel.app/tier-list | title 64 字符（口径 40–60） |
| L-CANONICAL | redball4wiki.vercel.app/tier-list | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | redball4wiki.vercel.app/guides/achievements-guide | title 74 字符（口径 40–60） |
