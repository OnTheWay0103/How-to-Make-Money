# SEO 修复清单 — 2026-12-03

站点：arkheronwiki　模式：本地 + 线上
ERROR 0 / WARN 11

## ERROR（必须修）

无。

## WARN（口径偏离，暂不阻塞）

| 代码 | 位置 | 问题 |
|---|---|---|
| S-CANONICAL-STATIC | arkheronwiki/lib/metadata.ts | canonical 只在攻略页生成，静态页（/, /faq, /guides …）没有 canonical（已知缺口，暂不处理） |
| P-LEAD-LEN | arkheronwiki/content/guides/tier-list.md | 首段 92 词（口径 40–60） |
| L-TITLE-LEN | arkheronwiki.vercel.app/ | title 13 字符（口径 40–60） |
| L-DESC-LEN | arkheronwiki.vercel.app/ | description 136 字符（口径 140–160） |
| L-CANONICAL | arkheronwiki.vercel.app/ | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | arkheronwiki.vercel.app/guides | title 26 字符（口径 40–60） |
| L-DESC-LEN | arkheronwiki.vercel.app/guides | description 122 字符（口径 140–160） |
| L-CANONICAL | arkheronwiki.vercel.app/guides | 没有 rel=canonical（已知缺口，暂不处理） |
| L-CANONICAL | arkheronwiki.vercel.app/faq | 没有 rel=canonical（已知缺口，暂不处理） |
| L-CANONICAL | arkheronwiki.vercel.app/tier-list | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | arkheronwiki.vercel.app/guides/all-eternals | title 72 字符（口径 40–60） |
