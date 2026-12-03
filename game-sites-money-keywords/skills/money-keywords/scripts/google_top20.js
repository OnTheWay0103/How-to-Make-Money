// 在谷歌的搜索结果页里运行：把一个词的第一页、第二页重新取一次原文，读出自然结果。
// 用在浏览器把页面自动翻成了中文、翻译又关不掉的时候。取回的标题是英文原文。
//
// 用法（在已经打开的 google.com/search 页面里，用浏览器工具的「运行页面脚本」）：
//   1. 先运行这一整段，定义 googleTop20。
//   2. const text = await googleTop20('snow day calculator', 1);   只取第一页
//      看完第一页，要翻第二页的：
//      const text = await googleTop20('snow day calculator', 2);   只补取第二页，返回两页合起来的
//      后面那个数不写，是两页一起取：await googleTop20('snow day calculator')
//   3. 把 text 存成文件。有的浏览器工具一次只带得回约 1000 个字，一个词两页约 1900 字：
//      取过的结果脚本自己记着，不用再取一次，一段一段读就行：
//      window.__googleTop20['snow day calculator'].lines.slice(0, 8).join('\n')，再 .slice(8, 16)、.slice(16)。
//      有的浏览器工具每次运行互不相通，上一次定义的函数下一次找不到：这一段最后已经把它挂到 window 上，下一次照样能调。
//
// 输出每行：名次 | p1 或 p2 | 域名 | 路径 | 标题
// 只回域名和路径，不带问号后面的部分：有的浏览器工具会把带查询串的网址整段挡掉。
// 两页之间停两三秒。碰到人机验证就停，不做验证。
//
// 以「!!」开头的行是提醒，要读，不要当成结果：
//   - 开着的不是 google.com，是别的国家的谷歌。
//   - 结果的链接被谷歌换成了跳转。没登录谷歌的浏览器里常这样。这时改读每条结果上显示的那行网址，路径不全。
//   - 一条都认不出来。换成用户日常在用、登录着谷歌的浏览器再取。
async function googleTop20(query, pages) {
  // 谷歌自己的搜索域名：google.com、google.com.hk、google.co.uk 这些。play.google.com 这类是正常的结果，不算
  const isSearchHost = (h) => /^(www\.)?google\.[a-z]{2,3}(\.[a-z]{2})?$/.test(h);
  // 链接认不出真实网址时，读这条结果上显示的那行网址，形如「https://example.com › tools › checker」
  const shownUrl = (a) => {
    let box = a;
    let cite = null;
    for (let i = 0; i < 3 && box && !cite; i++) { cite = box.querySelector('cite'); box = box.parentElement; }
    if (!cite) return null;
    const parts = cite.textContent.replace(/\s+/g, ' ').trim().split(/\s*›\s*/);
    const host = parts[0].replace(/^https?:\/\//, '').replace(/\/.*$/, '').toLowerCase();
    if (!/^[a-z0-9.-]+\.[a-z]{2,}$/.test(host) || isSearchHost(host)) return null;
    return { host, path: '/' + parts.slice(1).join('/').replace(/\|/g, ' ') };
  };
  // 取过的第一页记在页面里，补取第二页时名次接着往下排、重复的网址不再记
  const store = (window.__googleTop20 = window.__googleTop20 || {});
  let st = store[query];
  let todo;
  if (pages === 2 && st && st.done.includes('p1') && !st.done.includes('p2')) {
    todo = [['p2', 10]];
  } else {
    st = store[query] = { lines: ['## ' + query], seen: new Set(), rank: 0, done: [] };
    if (!/^(www\.)?google\.com$/.test(location.hostname)) {
      st.lines.push('!! 现在开着的是 ' + location.hostname + '，不是 google.com。取的时候带了美国和英语的参数，但结果和在美国看到的不一定一样，AI 摘要也可能看不到。能换成美国线路的先换');
    }
    todo = pages === 1 ? [['p1', 0]] : [['p1', 0], ['p2', 10]];
  }
  for (const [page, start] of todo) {
    const url = '/search?q=' + encodeURIComponent(query).replace(/%20/g, '+') + '&gl=us&hl=en' + (start ? '&start=' + start : '');
    const res = await fetch(url, { credentials: 'include' });
    if (res.url.includes('/sorry') || res.status !== 200) {
      st.lines.push('!! ' + page + ' 没取到：状态 ' + res.status + (res.url.includes('/sorry') ? '，出现人机验证' : ''));
      break;
    }
    const html = await res.text();
    const doc = new DOMParser().parseFromString(html, 'text/html');
    let got = 0;      // 这一页记下了几条
    let cited = 0;    // 其中几条的网址读的是显示的那一行
    let unread = 0;   // 几条认不出网址
    doc.querySelectorAll('#search a h3, #rso a h3, #botstuff a h3').forEach((h3) => {
      const a = h3.closest('a');
      if (!a) return;
      // 「大家还问」、视频和图片的横排、广告，不算自然结果
      if (h3.closest('[data-initq], .related-question-pair, g-scrolling-carousel, [data-text-ad], #tads, #tadsb')) return;
      let u;
      try { u = new URL(a.getAttribute('href') || '', 'https://www.google.com'); } catch (e) { return; }
      let host;
      let path;
      let viaShown = false;
      if (isSearchHost(u.hostname)) {
        if (u.pathname === '/search') return;
        let real = null;
        if (u.pathname === '/url') {
          try { real = new URL(u.searchParams.get('q') || u.searchParams.get('url')); } catch (e) { real = null; }
        }
        if (real && !isSearchHost(real.hostname)) {
          host = real.hostname;
          path = real.pathname;
        } else {
          // 链接是谷歌自己的跳转，比如 /goto?url=一串密文，认不出真实网址
          const s = shownUrl(a);
          if (!s) { unread += 1; return; }
          host = s.host;
          path = s.path;
          viaShown = true;
        }
      } else {
        host = u.hostname;
        path = u.pathname;
      }
      const key = host + path;
      if (st.seen.has(key)) return;
      st.seen.add(key);
      st.rank += 1;
      got += 1;
      if (viaShown) cited += 1;
      st.lines.push([st.rank, page, host.replace(/^www\./, ''), path, h3.textContent.trim().replace(/\s+/g, ' ')].join(' | '));
    });
    if (!got && unread) {
      st.lines.push('!! ' + page + ' 读到 ' + unread + ' 条结果，但链接都被谷歌换成了跳转、也没读到显示的网址，认不出是哪些站。没登录谷歌的浏览器里常这样：换成用户日常在用、登录着谷歌的浏览器再取');
    } else if (!got) {
      st.lines.push('!! ' + page + ' 一条自然结果都没读出来，网页长度 ' + html.length);
    } else if (unread) {
      st.lines.push('!! ' + page + ' 另有 ' + unread + ' 条认不出网址，没记');
    }
    if (cited) {
      st.lines.push('!! ' + page + ' 有 ' + cited + ' 条的链接被谷歌换成了跳转（没登录谷歌的浏览器里常这样），域名读的是结果上显示的那一行，路径是照显示的拼的、不全。拿第一个词和页面上看到的对一遍再用');
    }
    st.done.push(page);
    await new Promise((r) => setTimeout(r, 2000 + Math.random() * 1500));
  }
  return st.lines.join('\n');
}
// 挂到 window 上：有的浏览器工具每次运行互不相通，下一次照样能调
window.googleTop20 = googleTop20;
