# SEO 修复清单 — 2026-11-01

站点：sulfurwiki　模式：本地 + 线上
ERROR 0 / WARN 10

## ERROR（必须修）

无。

## WARN（口径偏离，暂不阻塞）

| 代码 | 位置 | 问题 |
|---|---|---|
| S-CANONICAL-STATIC | sulfurwiki/lib/metadata.ts | canonical 只在攻略页生成，静态页（/, /faq, /guides …）没有 canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | sulfurwiki.vercel.app/ | title 11 字符（口径 40–60） |
| L-CANONICAL | sulfurwiki.vercel.app/ | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | sulfurwiki.vercel.app/guides | title 24 字符（口径 40–60） |
| L-DESC-LEN | sulfurwiki.vercel.app/guides | description 119 字符（口径 140–160） |
| L-CANONICAL | sulfurwiki.vercel.app/guides | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | sulfurwiki.vercel.app/faq | title 62 字符（口径 40–60） |
| L-CANONICAL | sulfurwiki.vercel.app/faq | 没有 rel=canonical（已知缺口，暂不处理） |
| L-DESC-LEN | sulfurwiki.vercel.app/tier-list | description 128 字符（口径 140–160） |
| L-CANONICAL | sulfurwiki.vercel.app/tier-list | 没有 rel=canonical（已知缺口，暂不处理） |
