#!/usr/bin/env python3
"""[DEPRECATED 2026-11-25] 直连 Chrome 调试端口（9222）的方案已弃用。

本人硬性规则（2026-11-24 明确）：AI 一律用 ego lite（egolite）浏览器，
禁止启动/接管 Google Chrome。本脚本保留仅为历史记录，执行即拒绝。

替代方案：
  1. 先读用法指南：  ego-browser skill
  2. 用 ego-browser nodejs 跑浏览器脚本（page.goto / page.evaluate /
     page.snapshot 等），例如读谷歌前 20：
       ego-browser nodejs <<'EOF'
       const task = await taskSpace("google-top20");
       const page = task.page("p1");
       await page.goto("https://www.google.com/search?q=<关键词>&num=20");
       // 页面侧脚本（如 money-keywords skill 的 google_top20.js）
       // 通过 page.evaluate() 执行
       console.log(await page.evaluate("..."));
       EOF
"""
import sys

sys.stderr.write(
    "cdp.py 已弃用（2026-11-25）：禁止直连 Chrome/9222，浏览器一律用 "
    "ego-browser（egolite）。先运行 `ego-browser skill` 看用法。\n"
)
sys.exit(2)

import json  # noqa: E402  (以下为历史实现，永不执行)
import time  # noqa: E402
import urllib.parse  # noqa: E402
import urllib.request  # noqa: E402

import websocket  # noqa: E402

BASE = "http://127.0.0.1:9222"


def http_json(path, method="GET"):
    req = urllib.request.Request(BASE + path, method=method)
    return json.load(urllib.request.urlopen(req, timeout=10))


def tabs():
    return http_json("/json/list")


def new_tab(url="about:blank"):
    q = urllib.parse.quote(url, safe=":/?&=%#")
    return http_json("/json/new?" + q, method="PUT")


def pick_tab():
    ts = [t for t in tabs() if t.get("type") == "page"]
    if not ts:
        return new_tab()
    return ts[0]


class CDP:
    def __init__(self, ws_url):
        self.ws = websocket.create_connection(ws_url, timeout=30)
        self.n = 0

    def send(self, method, params=None):
        self.n += 1
        self.ws.send(json.dumps({"id": self.n, "method": method, "params": params or {}}))
        while True:
            msg = json.loads(self.ws.recv())
            if msg.get("id") == self.n:
                if "error" in msg:
                    raise RuntimeError(msg["error"])
                return msg.get("result", {})

    def eval(self, expr, await_promise=True):
        r = self.send(
            "Runtime.evaluate",
            {
                "expression": expr,
                "awaitPromise": await_promise,
                "returnByValue": True,
                "userGesture": True,
                "timeout": 60000,
            },
        )
        if r.get("exceptionDetails"):
            raise RuntimeError(json.dumps(r["exceptionDetails"])[:2000])
        return r.get("result", {}).get("value")

    def nav(self, url, wait=4):
        self.send("Page.enable")
        self.send("Page.navigate", {"url": url})
        deadline = time.time() + wait
        while time.time() < deadline:
            time.sleep(0.5)
            try:
                if self.eval("document.readyState", await_promise=False) == "complete":
                    break
            except Exception:
                pass
        time.sleep(1.0)

    def close(self):
        self.ws.close()


def main():
    args = sys.argv[1:]
    if not args:
        print(__doc__)
        return
    cmd = args[0]
    if cmd == "tabs":
        for t in tabs():
            print(t.get("type"), "|", t.get("title", "")[:70], "|", t.get("url", "")[:100])
        return
    tab = pick_tab()
    c = CDP(tab["webSocketDebuggerUrl"])
    try:
        if cmd == "nav":
            wait = 5
            if "--wait" in args:
                wait = float(args[args.index("--wait") + 1])
            c.nav(args[1], wait=wait)
            print("URL:", c.eval("location.href", await_promise=False))
            print("TITLE:", c.eval("document.title", await_promise=False))
        elif cmd == "eval":
            with open(args[1], encoding="utf-8") as f:
                js = f.read()
            print(json.dumps(c.eval(js), ensure_ascii=False, indent=1)[:20000])
        elif cmd == "evalstr":
            print(json.dumps(c.eval(args[1]), ensure_ascii=False, indent=1)[:20000])
        elif cmd == "text":
            mx = 4000
            if "--max" in args:
                mx = int(args[args.index("--max") + 1])
            print((c.eval("document.body.innerText", await_promise=False) or "")[:mx])
        else:
            print(__doc__)
    finally:
        c.close()


if __name__ == "__main__":
    main()
