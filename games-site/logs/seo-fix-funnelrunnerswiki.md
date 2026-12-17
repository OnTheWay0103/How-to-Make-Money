# SEO 修复清单 — 2026-12-17

站点：funnelrunnerswiki　模式：本地 + 线上
ERROR 0 / WARN 11

## ERROR（必须修）

无。

## WARN（口径偏离，暂不阻塞）

| 代码 | 位置 | 问题 |
|---|---|---|
| S-CANONICAL-STATIC | funnelrunnerswiki/lib/metadata.ts | canonical 只在攻略页生成，静态页（/, /faq, /guides …）没有 canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | funnelrunnerswiki.vercel.app/ | title 19 字符（口径 40–60） |
| L-CANONICAL | funnelrunnerswiki.vercel.app/ | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | funnelrunnerswiki.vercel.app/guides | title 32 字符（口径 40–60） |
| L-DESC-LEN | funnelrunnerswiki.vercel.app/guides | description 127 字符（口径 140–160） |
| L-CANONICAL | funnelrunnerswiki.vercel.app/guides | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | funnelrunnerswiki.vercel.app/faq | title 77 字符（口径 40–60） |
| L-CANONICAL | funnelrunnerswiki.vercel.app/faq | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | funnelrunnerswiki.vercel.app/tier-list | title 65 字符（口径 40–60） |
| L-CANONICAL | funnelrunnerswiki.vercel.app/tier-list | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | funnelrunnerswiki.vercel.app/guides/achievements-guide | title 82 字符（口径 40–60） |
