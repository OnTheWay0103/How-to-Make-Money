# SEO 修复清单 — 2026-11-13

站点：aviassemblywiki　模式：本地 + 线上
ERROR 0 / WARN 13

## ERROR（必须修）

无。

## WARN（口径偏离，暂不阻塞）

| 代码 | 位置 | 问题 |
|---|---|---|
| S-CANONICAL-STATIC | aviassemblywiki/lib/metadata.ts | canonical 只在攻略页生成，静态页（/, /faq, /guides …）没有 canonical（已知缺口，暂不处理） |
| P-INTERNAL | aviassemblywiki/content/guides/aviassembly-helicopter-vtol.md | 站内攻略链接 2 条（建议 ≥3） |
| L-TITLE-LEN | aviassemblywiki.vercel.app/ | title 16 字符（口径 40–60） |
| L-CANONICAL | aviassemblywiki.vercel.app/ | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | aviassemblywiki.vercel.app/guides | title 29 字符（口径 40–60） |
| L-DESC-LEN | aviassemblywiki.vercel.app/guides | description 124 字符（口径 140–160） |
| L-CANONICAL | aviassemblywiki.vercel.app/guides | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | aviassemblywiki.vercel.app/faq | title 22 字符（口径 40–60） |
| L-DESC-LEN | aviassemblywiki.vercel.app/faq | description 116 字符（口径 140–160） |
| L-CANONICAL | aviassemblywiki.vercel.app/faq | 没有 rel=canonical（已知缺口，暂不处理） |
| L-DESC-LEN | aviassemblywiki.vercel.app/tier-list | description 133 字符（口径 140–160） |
| L-CANONICAL | aviassemblywiki.vercel.app/tier-list | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | aviassemblywiki.vercel.app/guides/aviassembly-aircraft-design | title 71 字符（口径 40–60） |
