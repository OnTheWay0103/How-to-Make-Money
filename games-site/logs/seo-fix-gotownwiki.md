# SEO 修复清单 — 2026-12-22

站点：gotownwiki　模式：本地 + 线上
ERROR 0 / WARN 56

## ERROR（必须修）

无。

## WARN（口径偏离，暂不阻塞）

| 代码 | 位置 | 问题 |
|---|---|---|
| S-CANONICAL-STATIC | gotownwiki/lib/metadata.ts | canonical 只在攻略页生成，静态页（/, /faq, /guides …）没有 canonical（已知缺口，暂不处理） |
| P-TITLE-LEN | gotownwiki/content/guides/achievement-guide.md | title 32 字符（口径 40–60） |
| P-DESC-LEN | gotownwiki/content/guides/achievement-guide.md | description 215 字符（口径 140–160） |
| P-WORDS | gotownwiki/content/guides/achievement-guide.md | 524 词，低于项目口径 1200 |
| P-TITLE-LEN | gotownwiki/content/guides/automation-guide.md | title 37 字符（口径 40–60） |
| P-WORDS | gotownwiki/content/guides/automation-guide.md | 712 词，低于项目口径 1200 |
| P-INTERNAL | gotownwiki/content/guides/automation-guide.md | 站内攻略链接 0 条（建议 ≥3） |
| P-TITLE-LEN | gotownwiki/content/guides/beginner-guide.md | title 28 字符（口径 40–60） |
| P-DESC-LEN | gotownwiki/content/guides/beginner-guide.md | description 164 字符（口径 140–160） |
| P-WORDS | gotownwiki/content/guides/beginner-guide.md | 939 词，低于项目口径 1200 |
| P-TITLE-LEN | gotownwiki/content/guides/building-unlock-guide.md | title 35 字符（口径 40–60） |
| P-WORDS | gotownwiki/content/guides/building-unlock-guide.md | 564 词，低于项目口径 1200 |
| P-INTERNAL | gotownwiki/content/guides/building-unlock-guide.md | 站内攻略链接 0 条（建议 ≥3） |
| P-INTERNAL | gotownwiki/content/guides/coop-multiplayer-guide.md | 站内攻略链接 2 条（建议 ≥3） |
| P-WORDS | gotownwiki/content/guides/crafting-production-guide.md | 922 词，低于项目口径 1200 |
| P-INTERNAL | gotownwiki/content/guides/crafting-production-guide.md | 站内攻略链接 2 条（建议 ≥3） |
| P-TITLE-LEN | gotownwiki/content/guides/creative-mode-guide.md | title 33 字符（口径 40–60） |
| P-DESC-LEN | gotownwiki/content/guides/creative-mode-guide.md | description 217 字符（口径 140–160） |
| P-WORDS | gotownwiki/content/guides/creative-mode-guide.md | 525 词，低于项目口径 1200 |
| P-TITLE-LEN | gotownwiki/content/guides/money-making-guide.md | title 36 字符（口径 40–60） |
| P-WORDS | gotownwiki/content/guides/money-making-guide.md | 707 词，低于项目口径 1200 |
| P-INTERNAL | gotownwiki/content/guides/money-making-guide.md | 站内攻略链接 0 条（建议 ≥3） |
| P-DESC-LEN | gotownwiki/content/guides/one-point-zero-update-guide.md | description 266 字符（口径 140–160） |
| P-WORDS | gotownwiki/content/guides/one-point-zero-update-guide.md | 528 词，低于项目口径 1200 |
| P-TITLE-LEN | gotownwiki/content/guides/photo-mode-guide.md | title 73 字符（口径 40–60） |
| P-DESC-LEN | gotownwiki/content/guides/photo-mode-guide.md | description 169 字符（口径 140–160） |
| P-INTERNAL | gotownwiki/content/guides/photo-mode-guide.md | 站内攻略链接 2 条（建议 ≥3） |
| P-TITLE-LEN | gotownwiki/content/guides/progression-guide.md | title 63 字符（口径 40–60） |
| P-DESC-LEN | gotownwiki/content/guides/progression-guide.md | description 205 字符（口径 140–160） |
| P-WORDS | gotownwiki/content/guides/progression-guide.md | 1012 词，低于项目口径 1200 |
| P-INTERNAL | gotownwiki/content/guides/safe-code-guide.md | 站内攻略链接 2 条（建议 ≥3） |
| P-TITLE-LEN | gotownwiki/content/guides/tips-and-tricks.md | title 29 字符（口径 40–60） |
| P-WORDS | gotownwiki/content/guides/tips-and-tricks.md | 767 词，低于项目口径 1200 |
| P-LEAD-LEN | gotownwiki/content/guides/tips-and-tricks.md | 首段 29 词（口径 40–60） |
| P-INTERNAL | gotownwiki/content/guides/tips-and-tricks.md | 站内攻略链接 0 条（建议 ≥3） |
| P-TITLE-LEN | gotownwiki/content/guides/tourist-attraction-guide.md | title 37 字符（口径 40–60） |
| P-DESC-LEN | gotownwiki/content/guides/tourist-attraction-guide.md | description 172 字符（口径 140–160） |
| P-WORDS | gotownwiki/content/guides/tourist-attraction-guide.md | 554 词，低于项目口径 1200 |
| P-INTERNAL | gotownwiki/content/guides/tourist-attraction-guide.md | 站内攻略链接 0 条（建议 ≥3） |
| P-DESC-LEN | gotownwiki/content/guides/townie-guide.md | description 178 字符（口径 140–160） |
| P-TITLE-LEN | gotownwiki/content/guides/treasure-hunting-guide.md | title 36 字符（口径 40–60） |
| P-DESC-LEN | gotownwiki/content/guides/treasure-hunting-guide.md | description 165 字符（口径 140–160） |
| P-WORDS | gotownwiki/content/guides/treasure-hunting-guide.md | 591 词，低于项目口径 1200 |
| P-INTERNAL | gotownwiki/content/guides/treasure-hunting-guide.md | 站内攻略链接 0 条（建议 ≥3） |
| L-TITLE-LEN | gotownwiki.vercel.app/ | title 16 字符（口径 40–60） |
| L-DESC-LEN | gotownwiki.vercel.app/ | description 191 字符（口径 140–160） |
| L-CANONICAL | gotownwiki.vercel.app/ | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | gotownwiki.vercel.app/guides | title 29 字符（口径 40–60） |
| L-CANONICAL | gotownwiki.vercel.app/guides | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | gotownwiki.vercel.app/faq | title 83 字符（口径 40–60） |
| L-DESC-LEN | gotownwiki.vercel.app/faq | description 126 字符（口径 140–160） |
| L-CANONICAL | gotownwiki.vercel.app/faq | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | gotownwiki.vercel.app/tier-list | title 37 字符（口径 40–60） |
| L-DESC-LEN | gotownwiki.vercel.app/tier-list | description 168 字符（口径 140–160） |
| L-CANONICAL | gotownwiki.vercel.app/tier-list | 没有 rel=canonical（已知缺口，暂不处理） |
| L-DESC-LEN | gotownwiki.vercel.app/guides/achievement-guide | description 215 字符（口径 140–160） |
