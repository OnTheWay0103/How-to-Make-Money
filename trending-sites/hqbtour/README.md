# HQBTour 网站

**线上地址：https://hqbtour.vercel.app/**

面向海外硬件创始人、采购团队、 sourcing agent 的深圳华强北 + 供应链考察落地页。

> 重新部署：`python3 deploy_vercel.py`（使用本机 Vercel 登录态；当前网络下 `api.vercel.com` 不可达，脚本走 `vercel.com/api`）

## 文件

| 文件 | 用途 |
|------|------|
| `index.html` | 完整独立站点，可直接部署到任意静态托管 |
| `artifact.html` | 去掉 `html/head/body` 外壳的预览版（不含 GA4/广告，因为 Artifact 的 CSP 不允许外部脚本） |
| `deploy_vercel.py` | 从当前目录部署到 Vercel（走 `vercel.com/api`） |
| `google12f8715471cef7b7.html` | Google Search Console 验证文件 |
| `robots.txt` | 搜索引擎抓取规则 |
| `sitemap.xml` | 单页 sitemap |

当前线上版本 = 新版设计 + GA4 + 原广告位：

- GA4：`G-S7YPDHCSXH`
- 广告：`bicea.org` 可见广告位（FAQ 前）+ 底部脚本
- canonical / og:url / sitemap：`https://hqbtour.vercel.app/`
- 联系邮箱：`zhaoq8278@gmail.com`（原 live 版可用的邮箱）

## 本地预览

```bash
cd /Users/zhaoq0103/DEV/Personal/How-to-Make-Money/trending-sites/hqbtour
python3 -m http.server 8000
```

打开 http://localhost:8000

## 部署

已部署到 Vercel 项目 `hqbtour`，生产地址：https://hqbtour.vercel.app/

修改后重新部署：

```bash
cd /Users/zhaoq0103/DEV/Personal/How-to-Make-Money/trending-sites/hqbtour
python3 deploy_vercel.py
```

也支持 Cloudflare Pages / Netlify 等静态托管，直接上传当前目录即可。

### 域名

当前实际线上域名：`hqbtour.vercel.app`

计划主域名：`hqbtour.com`（尚未绑定到 Vercel）。绑定后需要把 `canonical`、`og:url`、`sitemap.xml`、`robots.txt` 里的 `hqbtour.vercel.app` 换成 `hqbtour.com`。

其余域名建议 301 跳转到主站，或分别做 SEO 落地页：

| 域名 | 建议用途 |
|------|----------|
| `huaqiangbeiguide.com` | 华强北市场攻略/带逛专题页 |
| `szhardwaretour.com` | 硬件创始人考察团专题页 |
| `szsupplytour.com` | 深圳供应链/工厂对接专题页 |
| `hqbtour.com` | 品牌主站 |

> 注意：`huɑqiangbei`（U+0251 ɑ）不是 ASCII a，不要注册或使用；`szsuppytour.com` 是错拼。

## 需要替换的占位信息

1. **邮箱**：当前用 `zhaoq8278@gmail.com`（原 live 版可用的邮箱）。开通 `hello@hqbtour.com` 后，在 `index.html` 里全局替换即可
2. **表单接收地址**：`index.html` 底部脚本里的 `FORM_ENDPOINT`
   - 默认留空：提交后生成 brief，用户复制后发邮件
   - 填入 Formspree / Netlify Forms / 自建 API 后，会直接 POST JSON
3. **价格**：$1,299 / $2,499 / $3,999 为研究表中的参考价，按实际成本调整
4. **案例/评价**：当前没有放任何虚构客户评价；有真实案例后再加
5. **广告位**：`bicea.org` 的可见广告位在 FAQ 前，底部还有一个脚本；不要可以在 `index.html` 搜索 `bicea.org` 删除

## SEO 关键词映射

| 关键词 | 页面位置 |
|--------|----------|
| Shenzhen sourcing agent | Hero、服务卡、Who it's for |
| Huaqiangbei electronics market | Hero、服务卡、路线 |
| Shenzhen electronics market | Hero、meta description |
| Shenzhen hardware tour / tech tour | Routes、Who it's for |
| Shenzhen factory tour | Services、Routes、FAQ |
| Shenzhen rapid prototyping | Services、Routes |

## 后续建议

- 单页跑通后，把 4 个高意图词拆成独立落地页（`/huaqiangbei-electronics-market-tour/`、`/shenzhen-sourcing-agent/`、`/shenzhen-factory-tour/`、`/shenzhen-rapid-prototyping/`）
- `byd shenzhen factory tour` 建议写成博客/攻略内容，不要直接承诺 BYD 参观（访问需对方批准）
- 加真实行程照片、供应商类型、团队介绍，提高 B2B 信任
- 接一个日程预约（Calendly / 企业微信 / WhatsApp Business）
