# SEO 修复清单 — 2026-12-23

站点：stagetourwiki　模式：本地 + 线上
ERROR 0 / WARN 11

## ERROR（必须修）

无。

## WARN（口径偏离，暂不阻塞）

| 代码 | 位置 | 问题 |
|---|---|---|
| S-CANONICAL-STATIC | stagetourwiki/lib/metadata.ts | canonical 只在攻略页生成，静态页（/, /faq, /guides …）没有 canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | stagetourwiki.vercel.app/ | title 15 字符（口径 40–60） |
| L-CANONICAL | stagetourwiki.vercel.app/ | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | stagetourwiki.vercel.app/guides | title 28 字符（口径 40–60） |
| L-DESC-LEN | stagetourwiki.vercel.app/guides | description 114 字符（口径 140–160） |
| L-CANONICAL | stagetourwiki.vercel.app/guides | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | stagetourwiki.vercel.app/faq | title 74 字符（口径 40–60） |
| L-CANONICAL | stagetourwiki.vercel.app/faq | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | stagetourwiki.vercel.app/tier-list | title 65 字符（口径 40–60） |
| L-CANONICAL | stagetourwiki.vercel.app/tier-list | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | stagetourwiki.vercel.app/guides/bandmates-characters | title 66 字符（口径 40–60） |
