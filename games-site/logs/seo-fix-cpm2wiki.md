# SEO 修复清单 — 2026-12-23

站点：cpm2wiki　模式：本地 + 线上
ERROR 0 / WARN 9

## ERROR（必须修）

无。

## WARN（口径偏离，暂不阻塞）

| 代码 | 位置 | 问题 |
|---|---|---|
| S-CANONICAL-STATIC | cpm2wiki/lib/metadata.ts | canonical 只在攻略页生成，静态页（/, /faq, /guides …）没有 canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | cpm2wiki.vercel.app/ | title 10 字符（口径 40–60） |
| L-CANONICAL | cpm2wiki.vercel.app/ | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | cpm2wiki.vercel.app/guides | title 23 字符（口径 40–60） |
| L-DESC-LEN | cpm2wiki.vercel.app/guides | description 125 字符（口径 140–160） |
| L-CANONICAL | cpm2wiki.vercel.app/guides | 没有 rel=canonical（已知缺口，暂不处理） |
| L-CANONICAL | cpm2wiki.vercel.app/faq | 没有 rel=canonical（已知缺口，暂不处理） |
| L-CANONICAL | cpm2wiki.vercel.app/tier-list | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | cpm2wiki.vercel.app/guides/cpm2-beginner-guide | title 67 字符（口径 40–60） |
