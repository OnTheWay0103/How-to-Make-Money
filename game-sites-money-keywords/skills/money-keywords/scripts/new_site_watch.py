#!/usr/bin/env python3
"""批量算域名年龄：给一批域名，输出注册日、距今天数、是否半年内。

用法：
  python3 new_site_watch.py 域名1 域名2 ...
  python3 new_site_watch.py --file domains.txt

输出 TSV：域名 / 注册日期 / 距今天数 / 半年内
  - ≤60 天：很新
  - ≤180 天：半年内
  - 181–200 天：半年边缘（也记，避免漏掉 mythag 这种 187 天的样本）
  - >200 天：否
  - 查不到：未知（不要当成新站）

底层复用 whois_date.py（rdap.org + 本机 whois），不另发请求。
"""
import datetime
import os
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
WHOIS = os.path.join(HERE, "whois_date.py")


def main():
    args = sys.argv[1:]
    if not args:
        print(__doc__)
        return 2
    if args[0] == "--file":
        if len(args) < 2:
            print("用法：python3 new_site_watch.py --file domains.txt", file=sys.stderr)
            return 2
        with open(args[1], encoding="utf-8") as f:
            domains = [line.strip() for line in f if line.strip() and not line.startswith("#")]
    else:
        domains = [a.strip() for a in args if a.strip()]

    if not domains:
        print("没有域名。", file=sys.stderr)
        return 2

    proc = subprocess.run(
        [sys.executable, WHOIS, *domains],
        capture_output=True,
        text=True,
        timeout=300,
    )
    if proc.returncode != 0 and not proc.stdout:
        print(proc.stderr.strip() or "whois_date.py 失败", file=sys.stderr)
        return 1

    today = datetime.date.today()
    print("域名\t注册日期\t距今天数\t半年内")
    for line in proc.stdout.splitlines():
        parts = line.split("\t")
        if len(parts) < 2:
            continue
        domain, date = parts[0].strip(), parts[1].strip()
        try:
            d = datetime.date.fromisoformat(date[:10])
            days = (today - d).days
            if days <= 60:
                flag = "很新"
            elif days <= 180:
                flag = "半年内"
            elif days <= 200:
                flag = "半年边缘"
            else:
                flag = "否"
            print(f"{domain}\t{d.isoformat()}\t{days}\t{flag}")
        except ValueError:
            print(f"{domain}\t{date}\t未知\t未知")
    return 0


if __name__ == "__main__":
    sys.exit(main())
