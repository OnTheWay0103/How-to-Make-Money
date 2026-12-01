# Trending Sites

独立英文流量站合集。每个子目录都是一个完整静态站，互不依赖。

| 目录 | 定位 | 线上地址 | 部署方式 |
|------|------|----------|----------|
| `hqbtour/` | HQBTour：深圳硬件 sourcing / 华强北带逛 | https://hqbtour.vercel.app/ | Vercel 项目 `hqbtour`；`python3 deploy_vercel.py` |
| `hqbtour-vercel/` | HQBTour 的归档 Vercel 旧版（GA4 + 广告） | 未单独部署 | 归档，不部署 |
| `shenzhen-hardware-guide/` | Shenzhen Hardware Guide（Cloudflare 版） | https://shenzhenhardwareguide.guideforge.workers.dev/ | `wrangler deploy`，见目录内 README |
| `shenzhen-hardware-guide-vercel/` | Shenzhen Hardware Guide（Vercel 版） | https://shenzhenhardwareguide.vercel.app/ | 归档/手动部署 |
| `midterm2026/` | The Midterm Ledger：2026 美国中期选举结果存档站 | https://the-midterm-ledger.vercel.app/ | `cd site && vercel deploy --prod` |

## 注意

- 线上 HQBTour 是合并版：新版设计 + GA4 `G-S7YPDHCSXH` + `bicea.org` 广告位。
- 两套 Shenzhen Hardware Guide 都挂 GA4 `G-XSE8QH3PB4`，同时统计时数据会合并到同一个属性。
- `hqbtour.com` 目前尚未绑定 Vercel；绑定后需要把 canonical / sitemap / robots 从 `hqbtour.vercel.app` 换成 `hqbtour.com`。
- `midterm2026/` 与其他站不同：它是**独立的 git 仓库**（历史在目录内），未被父仓库跟踪。内容已按「结果存档」冻结，只在认证期、2027 年 1 月新国会就职、2027 年春这三个节点回看。
- 静态构建：`midterm2026/` 用 `python3 scripts/build_site.py` 生成 `site/`，`site/` 与 `.vercel` 不进版本库。
