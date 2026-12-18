# SEO 修复清单 — 2026-12-18

站点：groundbranchwiki　模式：本地 + 线上
ERROR 0 / WARN 14

## ERROR（必须修）

无。

## WARN（口径偏离，暂不阻塞）

| 代码 | 位置 | 问题 |
|---|---|---|
| S-CANONICAL-STATIC | groundbranchwiki/lib/metadata.ts | canonical 只在攻略页生成，静态页（/, /faq, /guides …）没有 canonical（已知缺口，暂不处理） |
| P-WORDS | groundbranchwiki/content/guides/ground-branch-vs-operator.md | 1042 词，低于项目口径 1200 |
| L-TITLE-LEN | groundbranchwiki.vercel.app/ | title 18 字符（口径 40–60） |
| L-DESC-LEN | groundbranchwiki.vercel.app/ | description 124 字符（口径 140–160） |
| L-CANONICAL | groundbranchwiki.vercel.app/ | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | groundbranchwiki.vercel.app/guides | title 31 字符（口径 40–60） |
| L-DESC-LEN | groundbranchwiki.vercel.app/guides | description 133 字符（口径 140–160） |
| L-CANONICAL | groundbranchwiki.vercel.app/guides | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | groundbranchwiki.vercel.app/faq | title 24 字符（口径 40–60） |
| L-DESC-LEN | groundbranchwiki.vercel.app/faq | description 118 字符（口径 140–160） |
| L-CANONICAL | groundbranchwiki.vercel.app/faq | 没有 rel=canonical（已知缺口，暂不处理） |
| L-DESC-LEN | groundbranchwiki.vercel.app/tier-list | description 178 字符（口径 140–160） |
| L-CANONICAL | groundbranchwiki.vercel.app/tier-list | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | groundbranchwiki.vercel.app/guides/ground-branch-vs-operator | title 78 字符（口径 40–60） |
