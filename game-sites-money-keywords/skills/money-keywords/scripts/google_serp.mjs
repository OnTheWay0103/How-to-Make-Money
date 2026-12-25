// google_serp.mjs — 由 google_serp.sh 通过 stdin 注入到 ego-browser nodejs 运行。
// 不要直接 `ego-browser nodejs google_serp.mjs`：ego-cli 解析文件会报 regex flags 错误。
// 依赖包装脚本先声明 CONFIG_PATH，配置格式：
// { "queries": ["..."], "out": "/abs/out.json", "waitMs": 3200, "pauseMs": 2200, "limit": 20 }

const fs = await import('node:fs/promises');

const config = JSON.parse(await fs.readFile(CONFIG_PATH, 'utf8'));
const queries = config.queries || [];
const outPath = config.out;
const waitMs = Number(config.waitMs) || 3200;
const pauseMs = Number(config.pauseMs) || 2200;
const limit = Math.max(1, Number(config.limit) || 20);

if (!queries.length || !outPath) {
  console.error('配置缺少 queries 或 out');
  process.exit(2);
}

// ego-browser 0.6.5: taskSpace()/newPage() 不存在，改用 createTaskSpace() 或 useTaskSpace() + task.page("p1")
const spaceName = config.taskSpace || 'google-serp';
const task = typeof useTaskSpace === 'function'
  ? await useTaskSpace(spaceName).catch(() => createTaskSpace(spaceName))
  : await createTaskSpace(spaceName);
const page = task.page('p1');
const results = {};

for (const q of queries) {
  try {
    await page.goto(
      `https://www.google.com/search?q=${encodeURIComponent(q)}&gl=us&hl=en&num=20`,
      { timeout: 45000, waitUntil: 'domcontentloaded' }
    );
    await page.waitForTimeout(waitMs);

    results[q] = await page.evaluate((max) => {
      const items = [];
      const seen = new Set();

      document.querySelectorAll('#search a h3, #rso a h3').forEach((h) => {
        const a = h.closest('a');
        if (!a) return;
        const title = h.innerText.trim();
        const cite = (a.querySelector('cite')?.innerText || '')
          .replace(/\s+/g, ' ')
          .trim();
        const key = title + '|' + cite;
        if (seen.has(key)) return;
        seen.add(key);
        items.push({ title, cite });
      });

      const body = document.body.innerText || '';
      return {
        captcha: /unusual traffic|not a robot|verify you are human/i.test(body),
        ai: /AI Overview|AI Mode/i.test(body),
        n: items.length,
        items: items.slice(0, max),
      };
    }, limit);

    console.log(q, '->', results[q].n, 'captcha', results[q].captcha);
  } catch (e) {
    results[q] = { err: String(e).slice(0, 200) };
    console.log(q, 'ERR', String(e).slice(0, 120));
  }

  await page.waitForTimeout(pauseMs);
}

await fs.writeFile(outPath, JSON.stringify(results, null, 1));
console.log('saved', outPath);
