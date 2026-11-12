# SEO 修复清单 — 2026-11-04

站点：airframeultrawiki　模式：本地 + 线上
ERROR 0 / WARN 13

## ERROR（必须修）

无。

## WARN（口径偏离，暂不阻塞）

| 代码 | 位置 | 问题 |
|---|---|---|
| S-CANONICAL-STATIC | airframeultrawiki/lib/metadata.ts | canonical 只在攻略页生成，静态页（/, /faq, /guides …）没有 canonical（已知缺口，暂不处理） |
| P-WORDS | airframeultrawiki/content/guides/multiplayer-guide.md | 1197 词，低于项目口径 1200 |
| L-TITLE-LEN | airframeultrawiki.vercel.app/ | title 19 字符（口径 40–60） |
| L-CANONICAL | airframeultrawiki.vercel.app/ | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | airframeultrawiki.vercel.app/guides | title 32 字符（口径 40–60） |
| L-DESC-LEN | airframeultrawiki.vercel.app/guides | description 164 字符（口径 140–160） |
| L-CANONICAL | airframeultrawiki.vercel.app/guides | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | airframeultrawiki.vercel.app/faq | title 25 字符（口径 40–60） |
| L-DESC-LEN | airframeultrawiki.vercel.app/faq | description 119 字符（口径 140–160） |
| L-CANONICAL | airframeultrawiki.vercel.app/faq | 没有 rel=canonical（已知缺口，暂不处理） |
| L-DESC-LEN | airframeultrawiki.vercel.app/tier-list | description 136 字符（口径 140–160） |
| L-CANONICAL | airframeultrawiki.vercel.app/tier-list | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | airframeultrawiki.vercel.app/guides/airframes-guide | title 78 字符（口径 40–60） |
