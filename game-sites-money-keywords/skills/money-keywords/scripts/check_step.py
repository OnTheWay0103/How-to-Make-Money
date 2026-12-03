#!/usr/bin/env python3
"""核对每一步的过程文件（防漏步骤），并把全量候选词生成可点击排序筛选的本地网页表。只用 Python 标准库。

用法：
  python3 scripts/check_step.py status <运行目录>
      查看当前运行目录做到了第几步、各文件有多少行；多轮对话说「继续」时先跑它定位进度。
  python3 scripts/check_step.py gate5 <运行目录> [--free]
      进第 5 步（看谷歌前 20 名）之前必跑：核对 01 到 04 四个前置文件齐全且词根数达标。未通过时返回非 0，禁止跳步。
  python3 scripts/check_step.py gate9 <运行目录> [--free]
      进第 9 步（写押注与报告）之前必跑：核对 01 到 07 全部前置文件齐全且看排名的词数达标。未通过时返回非 0，禁止直接编结论。
  python3 scripts/check_step.py html <运行目录>
      读取 07-打分与挑刺.tsv 和 04-查量与新旧.tsv，生成单文件可排序筛选的 08-候选词全表.html。
"""
import html
import json
import os
import re
import sys

STEPS = [
    ("01-词根.tsv", "第 1 步：词根表"),
    ("02-候选词.tsv", "第 2 步：趋势、新站导航与社媒/Steam 候选词池"),
    ("03-初筛.tsv", "第 3 步：初筛保留与划掉记录"),
    ("04-查量与新旧.tsv", "第 4 步：月搜索量、出价（CPC）与新旧判断"),
    ("05-前20与站龄.tsv", "第 5 步：真实谷歌前 20 名与域名注册日期"),
    ("06-对标站与收费.tsv", "第 6 步：对标站拆解、收费方式与新站付费产品"),
    ("07-打分与挑刺.tsv", "第 7–8 步：五项打分、挑刺与分档"),
    ("08-候选词全表.html", "第 8 步：可排序筛选的全量候选词网页表"),
    ("09-报告.md", "第 10 步：最终找词报告"),
]


def read_tsv(path):
    """返回 (headers, rows, notes)。跳过空行；# 开头的行记入 notes。"""
    notes, data_lines = [], []
    with open(path, encoding="utf-8", errors="replace") as f:
        for raw in f:
            line = raw.rstrip("\r\n")
            if not line.strip():
                continue
            if line.lstrip().startswith("#"):
                notes.append(line.lstrip("#").strip())
                continue
            data_lines.append(line.split("\t"))
    if not data_lines:
        return [], [], notes
    return data_lines[0], data_lines[1:], notes


def count_unique_first_col(rows):
    seen = set()
    for r in rows:
        if r and r[0].strip():
            seen.add(r[0].strip().lower())
    return len(seen)


def has_reason_note(notes):
    return any(("原因" in n or "方向量小" in n or "现成的词" in n or "不足" in n) for n in notes)


def cmd_status(run_dir):
    if not os.path.isdir(run_dir):
        print(f"运行目录还不存在：{run_dir}\n下一步：创建该目录，从第 1 步开始生成 01-词根.tsv")
        return 0
    print(f"# 运行目录状态：{os.path.abspath(run_dir)}")
    next_step = None
    for fname, label in STEPS:
        p = os.path.join(run_dir, fname)
        if not os.path.exists(p):
            print(f"  [未完] {fname:22s} — {label}")
            if next_step is None:
                next_step = (fname, label)
            continue
        if fname.endswith(".tsv"):
            hdr, rows, notes = read_tsv(p)
            print(f"  [已存] {fname:22s} — {len(rows):3d} 行数据" + (f"（备注：{notes[0][:40]}）" if notes else ""))
        else:
            sz = os.path.getsize(p)
            print(f"  [已存] {fname:22s} — {sz} 字节")
    if next_step:
        print(f"\n-> 当前应继续执行：{next_step[1]}（生成 {next_step[0]}）")
    else:
        print("\n-> 全部 01–09 产物均已生成。")
    return 0


def cmd_gate5(run_dir, is_free):
    need = STEPS[:4]
    errs = []
    min_roots = 5 if is_free else 8
    for fname, label in need:
        p = os.path.join(run_dir, fname)
        if not os.path.exists(p):
            errs.append(f"缺少 {fname}（{label}）")
            continue
        _, rows, notes = read_tsv(p)
        if not rows and not has_reason_note(notes):
            errs.append(f"{fname} 里没有数据行")
        if fname == "01-词根.tsv":
            n_roots = count_unique_first_col(rows)
            if n_roots < min_roots and not has_reason_note(notes):
                errs.append(f"01-词根.tsv 只有 {n_roots} 个词根，少于下限 {min_roots} 个（若用户给的是现成词或细分确实不足，请在文件开头写一行 `# 原因：...` 说明）")
    if errs:
        print("!! GATE5 未通过，禁止进入第 5 步看谷歌排名：", file=sys.stderr)
        for e in errs:
            print("  - " + e, file=sys.stderr)
        return 1
    print(f"GATE5_OK：01–04 前置文件核对通过，可以开始第 5 步看真实谷歌前 20 名。")
    return 0


def cmd_gate9(run_dir, is_free):
    rc = cmd_gate5(run_dir, is_free)
    if rc != 0:
        return rc
    errs = []
    min_serp = 5 if is_free else 8
    for fname, label in STEPS[4:7]:
        p = os.path.join(run_dir, fname)
        if not os.path.exists(p):
            errs.append(f"缺少 {fname}（{label}）")
            continue
        _, rows, notes = read_tsv(p)
        if not rows and not has_reason_note(notes):
            errs.append(f"{fname} 里没有数据行")
        if fname == "05-前20与站龄.tsv":
            # 统计不同关键词个数：默认第 1 列为词
            n_kw = count_unique_first_col(rows)
            if n_kw < min_serp and not has_reason_note(notes):
                errs.append(f"05-前20与站龄.tsv 只核对了 {n_kw} 个词，少于下限 {min_serp} 个（若方向量小或候选不足，请在文件开头加 `# 原因：...` 说明）")
    if errs:
        print("!! GATE9 未通过，禁止跳步写押注或最终报告：", file=sys.stderr)
        for e in errs:
            print("  - " + e, file=sys.stderr)
        return 1
    print("GATE9_OK：01–07 全部证据表核对通过，可以生成网页词表、押注与最终报告。")
    return 0


def build_html_rows(run_dir):
    p07 = os.path.join(run_dir, "07-打分与挑刺.tsv")
    p04 = os.path.join(run_dir, "04-查量与新旧.tsv")
    h07, r07, _ = read_tsv(p07) if os.path.exists(p07) else ([], [], [])
    h04, r04, _ = read_tsv(p04) if os.path.exists(p04) else ([], [], [])

    if h07 and r07:
        headers = list(h07)
        rows = [list(r) + [""] * max(0, len(headers) - len(r)) for r in r07]
        scored_kws = {r[0].strip().lower() for r in rows if r}
        # 把 04 里查过量但没进前 20 细评的词也附在后面，方便老手一次筛全量词池
        if h04 and r04:
            idx_map = {name.strip(): i for i, name in enumerate(h04)}
            for r in r04:
                if not r or not r[0].strip() or r[0].strip().lower() in scored_kws:
                    continue
                kw = r[0].strip()
                new_row = [""] * len(headers)
                new_row[0] = kw
                for col_i, col_name in enumerate(headers):
                    if col_i == 0:
                        continue
                    for k4, i4 in idx_map.items():
                        if i4 < len(r) and (
                            k4 == col_name
                            or (k4 in col_name and len(k4) >= 2)
                            or (col_name in k4 and len(col_name) >= 2)
                            or ("备注" in col_name and "备注" in k4)
                            or ("出价" in col_name and "出价" in k4)
                        ):
                            new_row[col_i] = r[i4]
                            break
                if headers[-1] in ("建议", "分档", "结论", "建议，挑刺后是哪一档") and not new_row[-1]:
                    new_row[-1] = "仅查量（未进前20细评）"
                rows.append(new_row)
                scored_kws.add(kw.lower())
        return headers, rows
    if h04 and r04:
        return h04, [list(r) + [""] * max(0, len(h04) - len(r)) for r in r04]
    sys.exit("生成网页表失败：找不到 07-打分与挑刺.tsv 或 04-查量与新旧.tsv")


HTML_TEMPLATE = """<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Money Keywords 候选词全表 — __TITLE__</title>
<style>
  :root { --bg:#f8fafc; --card:#ffffff; --line:#e2e8f0; --text:#0f172a; --muted:#64748b; --acc:#2563eb; }
  * { box-sizing:border-box; }
  body { margin:0; padding:20px 24px; font:14px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif; background:var(--bg); color:var(--text); }
  h1 { margin:0 0 6px; font-size:20px; }
  .sub { color:var(--muted); margin-bottom:14px; font-size:13px; }
  .bar { display:flex; flex-wrap:wrap; gap:8px; align-items:center; margin-bottom:14px; background:var(--card); padding:10px 12px; border:1px solid var(--line); border-radius:8px; }
  .bar input { flex:1; min-width:220px; padding:6px 10px; border:1px solid #cbd5e1; border-radius:6px; font-size:13px; }
  .pill { padding:5px 10px; border:1px solid #cbd5e1; border-radius:999px; background:#fff; cursor:pointer; font-size:12px; color:#334155; }
  .pill.active { background:var(--acc); color:#fff; border-color:var(--acc); }
  .count { margin-left:auto; font-size:12px; color:var(--muted); }
  .wrap { overflow-x:auto; background:var(--card); border:1px solid var(--line); border-radius:8px; }
  table { width:100%; border-collapse:collapse; font-size:13px; }
  th, td { padding:8px 10px; border-bottom:1px solid var(--line); text-align:left; vertical-align:top; }
  th { position:sticky; top:0; background:#f1f5f9; cursor:pointer; user-select:none; white-space:nowrap; font-weight:600; }
  th:hover { background:#e2e8f0; }
  tr:hover td { background:#f8fafc; }
  .tag-good { color:#15803d; font-weight:600; }
  .tag-mid { color:#b45309; font-weight:600; }
  .tag-warn { color:#b91c1c; font-weight:600; }
</style>
</head>
<body>
<h1>Money Keywords 候选词全表（__TITLE__）</h1>
<div class="sub">点击任意表头可按数字或字母升降序排列；输入英文词、中文释义或状态可实时筛选。月搜索量为估算搜索次数，出价单位为美元。</div>
<div class="bar">
  <input id="q" type="search" placeholder="输入关键词、对标站、新词、极新待验等筛选…">
  <button class="pill active" data-f="">全部</button>
  <button class="pill" data-f="值得做">值得做</button>
  <button class="pill" data-f="可以备选">可以备选</button>
  <button class="pill" data-f="极新">极新待验</button>
  <button class="pill" data-f="新词">新词</button>
  <button class="pill" data-f="合规风险">有合规风险</button>
  <span class="count" id="cnt"></span>
</div>
<div class="wrap">
  <table id="tbl">
    <thead><tr id="thead"></tr></thead>
    <tbody id="tbody"></tbody>
  </table>
</div>
<script>
const HEADERS = __HEADERS_JSON__;
const ROWS = __ROWS_JSON__;
let sortCol = -1, sortAsc = false, quickFilter = "";

function numVal(s) {
  if (s === null || s === undefined) return -Infinity;
  const str = String(s).replace(/,/g, "").trim();
  if (!str || str.includes("未知") || str.includes("没查") || str.includes("没收录")) return -Infinity;
  const mRange = str.match(/(\\d+(?:\\.\\d+)?)\\s*(?:到|-|–|~)\\s*(\\d+(?:\\.\\d+)?)/);
  if (mRange) return (parseFloat(mRange[1]) + parseFloat(mRange[2])) / 2;
  const m = str.match(/-?\\d+(?:\\.\\d+)?/);
  return m ? parseFloat(m[0]) : -Infinity;
}

function render() {
  const kw = document.getElementById("q").value.trim().toLowerCase();
  let list = ROWS.filter(r => {
    const joined = r.join(" ").toLowerCase();
    if (kw && !joined.includes(kw)) return false;
    if (quickFilter && !joined.includes(quickFilter.toLowerCase())) return false;
    return true;
  });
  if (sortCol >= 0) {
    const numericHits = list.filter(r => numVal(r[sortCol]) !== -Infinity).length;
    const useNum = numericHits >= Math.max(1, list.length * 0.4);
    list.sort((a, b) => {
      if (useNum) {
        const na = numVal(a[sortCol]), nb = numVal(b[sortCol]);
        if (na !== nb) return sortAsc ? (na - nb) : (nb - na);
      }
      const sa = String(a[sortCol] || ""), sb = String(b[sortCol] || "");
      return sortAsc ? sa.localeCompare(sb) : sb.localeCompare(sa);
    });
  }
  const thead = document.getElementById("thead");
  thead.innerHTML = "";
  HEADERS.forEach((h, i) => {
    const th = document.createElement("th");
    const arrow = sortCol === i ? (sortAsc ? " ▲" : " ▼") : "";
    th.textContent = h + arrow;
    th.onclick = () => {
      if (sortCol === i) sortAsc = !sortAsc;
      else { sortCol = i; sortAsc = false; }
      render();
    };
    thead.appendChild(th);
  });
  const tbody = document.getElementById("tbody");
  tbody.innerHTML = "";
  list.forEach(r => {
    const tr = document.createElement("tr");
    r.forEach(cell => {
      const td = document.createElement("td");
      const txt = String(cell || "");
      td.textContent = txt;
      if (txt.includes("值得做")) td.className = "tag-good";
      else if (txt.includes("可以备选") || txt.includes("极新")) td.className = "tag-mid";
      else if (txt.includes("合规风险") || txt.includes("做烂") || txt.includes("扎堆")) td.className = "tag-warn";
      tr.appendChild(td);
    });
    tbody.appendChild(tr);
  });
  document.getElementById("cnt").textContent = `显示 ${list.length} / 共 ${ROWS.length} 个候选词`;
}

document.getElementById("q").addEventListener("input", render);
document.querySelectorAll(".pill").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".pill").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    quickFilter = btn.getAttribute("data-f") || "";
    render();
  });
});
render();
</script>
</body>
</html>
"""


def cmd_html(run_dir):
    headers, rows = build_html_rows(run_dir)
    title = html.escape(os.path.basename(os.path.abspath(run_dir)))
    out_html = (HTML_TEMPLATE
                .replace("__TITLE__", title)
                .replace("__HEADERS_JSON__", json.dumps(headers, ensure_ascii=False))
                .replace("__ROWS_JSON__", json.dumps(rows, ensure_ascii=False)))
    out_path = os.path.join(run_dir, "08-候选词全表.html")
    with open(out_path, "w", encoding="utf-8") as f:
        f.write(out_html)
    print(f"已生成可排序候选词全表：{out_path}（共 {len(rows)} 行）")
    return 0


def main():
    args = sys.argv[1:]
    if len(args) < 2 or args[0] in ("-h", "--help"):
        sys.exit(__doc__.strip())
    cmd = args[0]
    is_free = "--free" in args
    rest = [a for a in args[1:] if a != "--free"]
    run_dir = rest[0]
    if cmd == "status":
        sys.exit(cmd_status(run_dir))
    if cmd == "gate5":
        sys.exit(cmd_gate5(run_dir, is_free))
    if cmd == "gate9":
        sys.exit(cmd_gate9(run_dir, is_free))
    if cmd == "html":
        sys.exit(cmd_html(run_dir))
    sys.exit("不认识的子命令：" + cmd + "\n" + __doc__.strip())


if __name__ == "__main__":
    main()
