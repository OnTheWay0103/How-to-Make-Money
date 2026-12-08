# SEO 修复清单 — 2026-12-08

站点：warhammersurvivorswiki　模式：本地 + 线上
ERROR 0 / WARN 12

## ERROR（必须修）

无。

## WARN（口径偏离，暂不阻塞）

| 代码 | 位置 | 问题 |
|---|---|---|
| S-CANONICAL-STATIC | warhammersurvivorswiki/lib/metadata.ts | canonical 只在攻略页生成，静态页（/, /faq, /guides …）没有 canonical（已知缺口，暂不处理） |
| P-INTERNAL | warhammersurvivorswiki/content/guides/warhammer-survivors-stages-guide.md | 站内攻略链接 2 条（建议 ≥3） |
| L-TITLE-LEN | warhammersurvivorswiki.vercel.app/ | title 24 字符（口径 40–60） |
| L-CANONICAL | warhammersurvivorswiki.vercel.app/ | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | warhammersurvivorswiki.vercel.app/guides | title 37 字符（口径 40–60） |
| L-DESC-LEN | warhammersurvivorswiki.vercel.app/guides | description 132 字符（口径 140–160） |
| L-CANONICAL | warhammersurvivorswiki.vercel.app/guides | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | warhammersurvivorswiki.vercel.app/faq | title 85 字符（口径 40–60） |
| L-CANONICAL | warhammersurvivorswiki.vercel.app/faq | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | warhammersurvivorswiki.vercel.app/tier-list | title 79 字符（口径 40–60） |
| L-CANONICAL | warhammersurvivorswiki.vercel.app/tier-list | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | warhammersurvivorswiki.vercel.app/guides/warhammer-survivors-beginner-guide | title 81 字符（口径 40–60） |
