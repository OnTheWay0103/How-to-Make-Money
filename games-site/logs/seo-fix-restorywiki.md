# SEO 修复清单 — 2026-12-15

站点：restorywiki　模式：本地 + 线上
ERROR 0 / WARN 55

## ERROR（必须修）

无。

## WARN（口径偏离，暂不阻塞）

| 代码 | 位置 | 问题 |
|---|---|---|
| S-CANONICAL-STATIC | restorywiki/lib/metadata.ts | canonical 只在攻略页生成，静态页（/, /faq, /guides …）没有 canonical（已知缺口，暂不处理） |
| P-DESC-LEN | restorywiki/content/guides/achievement-guide.md | description 333 字符（口径 140–160） |
| P-LEAD-LEN | restorywiki/content/guides/achievement-guide.md | 首段 29 词（口径 40–60） |
| P-DESC-LEN | restorywiki/content/guides/assembly-competitions-guide.md | description 222 字符（口径 140–160） |
| P-WORDS | restorywiki/content/guides/assembly-competitions-guide.md | 1193 词，低于项目口径 1200 |
| P-DESC-LEN | restorywiki/content/guides/beginner-guide.md | description 194 字符（口径 140–160） |
| P-WORDS | restorywiki/content/guides/beginner-guide.md | 716 词，低于项目口径 1200 |
| P-TITLE-LEN | restorywiki/content/guides/characters-guide.md | title 61 字符（口径 40–60） |
| P-DESC-LEN | restorywiki/content/guides/characters-guide.md | description 265 字符（口径 140–160） |
| P-WORDS | restorywiki/content/guides/characters-guide.md | 831 词，低于项目口径 1200 |
| P-DESC-LEN | restorywiki/content/guides/cleaning-guide.md | description 217 字符（口径 140–160） |
| P-WORDS | restorywiki/content/guides/cleaning-guide.md | 952 词，低于项目口径 1200 |
| P-DESC-LEN | restorywiki/content/guides/device-database.md | description 265 字符（口径 140–160） |
| P-WORDS | restorywiki/content/guides/device-database.md | 1006 词，低于项目口径 1200 |
| P-TITLE-LEN | restorywiki/content/guides/faq-content.md | title 72 字符（口径 40–60） |
| P-DESC-LEN | restorywiki/content/guides/faq-content.md | description 228 字符（口径 140–160） |
| P-DESC-LEN | restorywiki/content/guides/game-length-guide.md | description 231 字符（口径 140–160） |
| P-WORDS | restorywiki/content/guides/game-length-guide.md | 1008 词，低于项目口径 1200 |
| P-DESC-LEN | restorywiki/content/guides/license-guide.md | description 209 字符（口径 140–160） |
| P-WORDS | restorywiki/content/guides/license-guide.md | 540 词，低于项目口径 1200 |
| P-LEAD-LEN | restorywiki/content/guides/license-guide.md | 首段 19 词（口径 40–60） |
| P-DESC-LEN | restorywiki/content/guides/money-making-guide.md | description 248 字符（口径 140–160） |
| P-WORDS | restorywiki/content/guides/money-making-guide.md | 1102 词，低于项目口径 1200 |
| P-DESC-LEN | restorywiki/content/guides/price-platforms.md | description 179 字符（口径 140–160） |
| P-WORDS | restorywiki/content/guides/price-platforms.md | 353 词，低于项目口径 1200 |
| P-LEAD-LEN | restorywiki/content/guides/price-platforms.md | 首段 7 词（口径 40–60） |
| P-INTERNAL | restorywiki/content/guides/price-platforms.md | 站内攻略链接 0 条（建议 ≥3） |
| P-TITLE-LEN | restorywiki/content/guides/repair-process-guide.md | title 67 字符（口径 40–60） |
| P-DESC-LEN | restorywiki/content/guides/repair-process-guide.md | description 295 字符（口径 140–160） |
| P-LEAD-LEN | restorywiki/content/guides/repair-process-guide.md | 首段 9 词（口径 40–60） |
| P-DESC-LEN | restorywiki/content/guides/reprogramming-guide.md | description 239 字符（口径 140–160） |
| P-WORDS | restorywiki/content/guides/reprogramming-guide.md | 765 词，低于项目口径 1200 |
| P-TITLE-LEN | restorywiki/content/guides/save-file-backup-guide.md | title 62 字符（口径 40–60） |
| P-DESC-LEN | restorywiki/content/guides/save-file-backup-guide.md | description 217 字符（口径 140–160） |
| P-INTERNAL | restorywiki/content/guides/save-file-backup-guide.md | 站内攻略链接 1 条（建议 ≥3） |
| P-DESC-LEN | restorywiki/content/guides/shop-management-guide.md | description 245 字符（口径 140–160） |
| P-WORDS | restorywiki/content/guides/shop-management-guide.md | 861 词，低于项目口径 1200 |
| P-TITLE-LEN | restorywiki/content/guides/stickers-customization-guide.md | title 81 字符（口径 40–60） |
| P-DESC-LEN | restorywiki/content/guides/stickers-customization-guide.md | description 259 字符（口径 140–160） |
| P-WORDS | restorywiki/content/guides/stickers-customization-guide.md | 477 词，低于项目口径 1200 |
| P-TITLE-LEN | restorywiki/content/guides/tool-equipment-guide.md | title 64 字符（口径 40–60） |
| P-DESC-LEN | restorywiki/content/guides/tool-equipment-guide.md | description 212 字符（口径 140–160） |
| P-WORDS | restorywiki/content/guides/tool-equipment-guide.md | 522 词，低于项目口径 1200 |
| P-DESC-LEN | restorywiki/content/guides/walkthrough-guide.md | description 275 字符（口径 140–160） |
| L-TITLE-LEN | restorywiki.vercel.app/ | title 12 字符（口径 40–60） |
| L-DESC-LEN | restorywiki.vercel.app/ | description 257 字符（口径 140–160） |
| L-CANONICAL | restorywiki.vercel.app/ | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | restorywiki.vercel.app/guides | title 25 字符（口径 40–60） |
| L-CANONICAL | restorywiki.vercel.app/guides | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | restorywiki.vercel.app/faq | title 64 字符（口径 40–60） |
| L-CANONICAL | restorywiki.vercel.app/faq | 没有 rel=canonical（已知缺口，暂不处理） |
| L-DESC-LEN | restorywiki.vercel.app/tier-list | description 189 字符（口径 140–160） |
| L-CANONICAL | restorywiki.vercel.app/tier-list | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | restorywiki.vercel.app/guides/achievement-guide | title 73 字符（口径 40–60） |
| L-DESC-LEN | restorywiki.vercel.app/guides/achievement-guide | description 333 字符（口径 140–160） |
