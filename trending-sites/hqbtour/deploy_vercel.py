#!/usr/bin/env python3
"""Deploy this static site to Vercel.

Uses the Vercel CLI auth file at:
  ~/Library/Application Support/com.vercel.cli/auth.json

Why not `vercel deploy`? On this machine api.vercel.com is unreachable;
vercel.com/api works with the same token, so we use that endpoint.

Usage:
  python3 deploy_vercel.py
"""

import json
import os
import sys
import time
import urllib.error
import urllib.request

TEAM_ID = "team_Mwrd2QP7hPgKN6pawiY5tOCm"
PROJECT_NAME = "hqbtour"
API = "https://vercel.com/api"
FILES = ["index.html", "robots.txt", "sitemap.xml", "google12f8715471cef7b7.html"]


def token():
    path = os.path.expanduser("~/Library/Application Support/com.vercel.cli/auth.json")
    if not os.path.exists(path):
        sys.exit("Vercel auth not found. Run `vercel login` first.")
    return json.load(open(path))["token"]


def api(path, method="GET", body=None, tok=None):
    data = json.dumps(body).encode() if body is not None else None
    req = urllib.request.Request(
        API + path,
        data=data,
        method=method,
        headers={
            "Authorization": "Bearer " + tok,
            "Content-Type": "application/json",
            "User-Agent": "hqbtour-deploy",
        },
    )
    with urllib.request.urlopen(req, timeout=120) as r:
        return json.load(r)


def main():
    tok = token()
    here = os.path.dirname(os.path.abspath(__file__))
    files = []
    for name in FILES:
        with open(os.path.join(here, name), encoding="utf-8") as f:
            files.append({"file": name, "data": f.read()})

    payload = {
        "name": PROJECT_NAME,
        "files": files,
        "target": "production",
        "projectSettings": {
            "framework": None,
            "buildCommand": None,
            "outputDirectory": None,
            "installCommand": None,
        },
    }
    try:
        dep = api("/v13/deployments?teamId=" + TEAM_ID, "POST", payload, tok)
    except urllib.error.HTTPError as e:
        sys.exit("Deploy failed: HTTP %s\n%s" % (e.code, e.read().decode("utf-8", "ignore")))

    dep_id = dep["id"]
    print("Deployment:", dep["url"])
    for _ in range(60):
        state = api("/v13/deployments/" + dep_id + "?teamId=" + TEAM_ID, tok=tok)
        if state.get("readyState") in ("READY", "ERROR", "CANCELED"):
            print("State:", state.get("readyState"))
            break
        time.sleep(2)
    print("Production: https://%s.vercel.app/" % PROJECT_NAME)


if __name__ == "__main__":
    main()
