import fs from 'node:fs';
import { execFileSync } from 'node:child_process';

const ROOT = '/Users/zhaoq0103/DEV/Personal/How-to-Make-Money/games-site';
const top = JSON.parse(fs.readFileSync('/tmp/steam-top-ranks.json', 'utf8'));
const siteAppids = JSON.parse(fs.readFileSync('/tmp/site-appids.json', 'utf8'));
const classes = JSON.parse(fs.readFileSync('/tmp/site-lifecycle-class.json', 'utf8'));
const mature = new Set(classes.filter((r) => r.ageDays >= 90).map((r) => r.dir));
const ids = [...new Set([...top.map((t) => t.appid), ...Object.entries(siteAppids).filter(([d]) => mature.has(d)).map(([, a]) => a)])];
console.log('ids', ids.length);

let GOOD = '104.68.41.123';
function digIps() {
  try {
    return execFileSync('dig', ['+short', 'store.steampowered.com', '@1.1.1.1'], { encoding: 'utf8' })
      .split('\n').map((s) => s.trim()).filter((s) => /^\d+\.\d+\.\d+\.\d+$/.test(s));
  } catch { return []; }
}
function curl(url, ip) {
  return execFileSync('curl', ['-sS', '--max-time', '5', '--resolve', `store.steampowered.com:443:${ip}`, url], {
    encoding: 'utf8', maxBuffer: 16 << 20, timeout: 8000,
  });
}
function fetchDetail(appid) {
  const url = `https://store.steampowered.com/api/appdetails?appids=${appid}&l=english&cc=us`;
  for (let attempt = 0; attempt < 3; attempt++) {
    const ip = attempt === 0 ? GOOD : digIps()[attempt - 1];
    if (!ip) continue;
    try {
      const raw = curl(url, ip);
      const d = JSON.parse(raw)?.[String(appid)]?.data;
      if (!d) continue;
      GOOD = ip;
      return {
        name: d.name, release: d.release_date?.date || null, comingSoon: Boolean(d.release_date?.coming_soon),
        genres: (d.genres || []).map((g) => g.description), categories: (d.categories || []).map((c) => c.description),
        dlcCount: (d.dlc || []).length, isFree: Boolean(d.is_free), developers: d.developers || [],
        type: d.type,
      };
    } catch {}
  }
  return null;
}

const out = {};
let done = 0;
const queue = [...ids];
async function worker() {
  while (queue.length) {
    const id = queue.shift();
    out[id] = fetchDetail(id);
    done++;
    if (done % 25 === 0) {
      console.log('done', done, '/', ids.length, 'ok', Object.values(out).filter(Boolean).length);
      fs.writeFileSync('/tmp/steam-details.partial.json', JSON.stringify(out, null, 2));
    }
  }
}
await Promise.all(Array.from({ length: 6 }, worker));
console.log('ok', Object.values(out).filter(Boolean).length, '/', ids.length);
fs.writeFileSync('/tmp/steam-details.json', JSON.stringify(out, null, 2));
