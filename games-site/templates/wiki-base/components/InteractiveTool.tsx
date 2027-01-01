'use client';

import { useState } from 'react';
import Link from 'next/link';

/**
 * InteractiveTool — 可复用的交互工具模板（2027-01-02 加，见 docs/工具页模板.md）。
 *
 * 用在「已有高访问页」里内嵌一个「选 → 看结果」的小工具 + 可筛选表格：
 *   - 不改该页 title / description / H1 / slug / 正文 → 不伤害现有搜索排名
 *   - 初始态（无交互）就渲染第一项的结果 → SSR HTML 完整，爬虫可读
 *   - 数据全来自本站已核实页面（表格/清单），不新增事实、不编造数值
 *
 * 用法：
 *   1. 在站点 `lib/tools.ts` 里导出 config（类型见本文件 InteractiveToolConfig）。
 *   2. 在 `app/guides/[slug]/page.tsx` 里：
 *        import InteractiveTool from '@/components/InteractiveTool';
 *        import { TOOLS } from '@/lib/tools';
 *        ...
 *        {TOOLS[slug] && <InteractiveTool config={TOOLS[slug]} />}
 *   3. 把这个文件复制到站点 components/InteractiveTool.tsx（new-site.mjs 生成的新站自带）。
 *
 * 放在 ReactMarkdown 之后、RelatedGuides 之前。MUST NOT 改正文/标题/描述。
 */

export interface ToolFact {
  label: string;
  value: string;
}

export interface ToolPick {
  name: string;
  badge?: string;
  detail?: string;
}

export interface ToolLink {
  href: string;
  label: string;
}

export interface ToolOption {
  key: string;
  label: string;
  /** 该选项的「为什么」/说明 */
  summary?: string;
  /** 2 列事实卡（Recommended weapon / Archetype / Talent tree …） */
  facts?: ToolFact[];
  /** 额外段落（补充建议） */
  notes?: string[];
  /** 推荐的条目列表（带 badge 与一句话说明） */
  picks?: ToolPick[];
  /** 该选项相关的站内链接 */
  links?: ToolLink[];
}

export interface ToolTableColumn {
  key: string;
  label: string;
  /** 该列的值渲染成 badge（颜色走 badgeStyles） */
  badge?: boolean;
}

export interface ToolTable {
  label: string;
  filterColumn?: string;
  filters?: { value: string; label: string }[];
  columns: ToolTableColumn[];
  rows: Record<string, string>[];
  /** badge 值 → tailwind 类，例如 { S: 'border-purple-400/50 bg-purple-400/10 text-purple-300' } */
  badgeStyles?: Record<string, string>;
}

export interface ToolToggle {
  id: string;
  label: string;
  /** 勾选时在结果区追加的提示 */
  note: string;
}

export interface InteractiveToolConfig {
  /** 左上角小标签，默认 "Interactive tool" */
  kicker?: string;
  heading: string;
  intro?: string;
  chooserLabel?: string;
  options: ToolOption[];
  toggles?: ToolToggle[];
  table?: ToolTable;
  /** 底部固定链接（如 All 12 kaiju / Unlock order） */
  links?: ToolLink[];
}

export default function InteractiveTool({ config }: { config: InteractiveToolConfig }) {
  const [selected, setSelected] = useState<string>(config.options[0]?.key ?? '');
  const [activeToggle, setActiveToggle] = useState<Record<string, boolean>>({});
  const [filter, setFilter] = useState<string>(config.table?.filters?.[0]?.value ?? '');

  const o = config.options.find((x) => x.key === selected) ?? config.options[0];
  if (!o) return null;

  const table = config.table;
  const rows = table
    ? table.filterColumn && filter && filter !== (table.filters?.[0]?.value ?? '')
      ? table.rows.filter((r) => r[table.filterColumn!] === filter)
      : table.rows
    : [];

  return (
    <section
      aria-label={config.heading}
      className="not-prose my-10 rounded-xl border border-[#1d3038] bg-[#0e1b20]/60 p-5 md:p-6"
    >
      <div className="flex items-center gap-2 mb-1">
        <span className="text-xs font-medium uppercase tracking-wider text-amber-400 bg-amber-400/10 rounded px-2 py-0.5">
          {config.kicker ?? 'Interactive tool'}
        </span>
      </div>
      <h2 className="text-xl md:text-2xl font-bold text-white mb-2">{config.heading}</h2>
      {config.intro && <p className="text-sm text-gray-400 mb-5">{config.intro}</p>}

      <div className="mb-5">
        <p className="text-xs uppercase tracking-wider text-gray-500 mb-2">
          {config.chooserLabel ?? 'Pick one'}
        </p>
        <div className="flex flex-wrap gap-2">
          {config.options.map((x) => (
            <button
              key={x.key}
              type="button"
              onClick={() => setSelected(x.key)}
              aria-pressed={selected === x.key}
              className={`rounded-lg border px-3 py-1.5 text-sm transition-colors ${
                selected === x.key
                  ? 'border-amber-400 bg-amber-400/15 text-amber-300'
                  : 'border-[#1d3038] bg-[#0a1316] text-gray-300 hover:border-amber-400/50'
              }`}
            >
              {x.label}
            </button>
          ))}
        </div>
      </div>

      {config.toggles && config.toggles.length > 0 && (
        <div className="mb-5 flex flex-wrap gap-4">
          {config.toggles.map((t) => (
            <label key={t.id} className="flex items-center gap-2 text-sm text-gray-300 cursor-pointer">
              <input
                type="checkbox"
                checked={!!activeToggle[t.id]}
                onChange={(e) => setActiveToggle({ ...activeToggle, [t.id]: e.target.checked })}
                className="accent-amber-400"
              />
              {t.label}
            </label>
          ))}
        </div>
      )}

      <div className="rounded-lg border border-amber-400/40 bg-[#0a1316] p-4">
        <p className="text-xs uppercase tracking-wider text-amber-400 mb-2">
          {config.options.length > 1 ? 'Your result' : 'Result'}
        </p>
        {o.facts && o.facts.length > 0 && (
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-sm">
            {o.facts.map((f) => (
              <div key={f.label}>
                <dt className="text-gray-500">{f.label}</dt>
                <dd className="text-white font-medium">{f.value}</dd>
              </div>
            ))}
          </dl>
        )}
        {o.summary && <p className="text-sm text-gray-400 mt-3">{o.summary}</p>}
        {o.picks && o.picks.length > 0 && (
          <ul className="space-y-2 mt-2">
            {o.picks.map((p) => (
              <li key={p.name} className="flex flex-wrap items-baseline gap-2 text-sm">
                {p.badge && (
                  <span
                    className={`inline-block rounded border px-1.5 py-0.5 text-xs font-bold ${
                      table?.badgeStyles?.[p.badge] ?? 'border-gray-500/50 bg-gray-500/10 text-gray-300'
                    }`}
                  >
                    {p.badge}
                  </span>
                )}
                <span className="text-white font-medium">{p.name}</span>
                {p.detail && <span className="text-gray-400">{p.detail}</span>}
              </li>
            ))}
          </ul>
        )}
        {o.notes?.map((n, i) => (
          <p key={i} className="text-sm text-gray-400 mt-2">
            {n}
          </p>
        ))}
        {config.toggles
          ?.filter((t) => activeToggle[t.id])
          .map((t) => (
            <p key={t.id} className="text-sm text-amber-300/90 mt-2">
              {t.note}
            </p>
          ))}
        {(o.links ?? []).length > 0 && (
          <div className="mt-4 flex flex-wrap gap-3 text-sm">
            {o.links!.map((l) => (
              <Link key={l.href + l.label} href={l.href} className="text-amber-400 hover:underline">
                {l.label}
              </Link>
            ))}
          </div>
        )}
      </div>

      {table && table.rows.length > 0 && (
        <div className="mt-6">
          <p className="text-xs uppercase tracking-wider text-gray-500 mb-2">{table.label}</p>
          {table.filters && table.filters.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-3">
              {table.filters.map((f) => (
                <button
                  key={f.value}
                  type="button"
                  onClick={() => setFilter(f.value)}
                  aria-pressed={filter === f.value}
                  className={`rounded-lg border px-3 py-1 text-sm transition-colors ${
                    filter === f.value
                      ? 'border-amber-400 bg-amber-400/15 text-amber-300'
                      : 'border-[#1d3038] bg-[#0a1316] text-gray-300 hover:border-amber-400/50'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          )}
          <div className="overflow-x-auto rounded-lg border border-[#1d3038]">
            <table className="w-full text-sm">
              <thead className="bg-[#13252c] text-gray-300">
                <tr>
                  {table.columns.map((c) => (
                    <th key={c.key} className="text-left px-3 py-2 font-medium">
                      {c.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((r, i) => (
                  <tr key={i} className="border-t border-[#1d3038] text-gray-300">
                    {table.columns.map((c) => (
                      <td key={c.key} className={`px-3 py-2 ${c.badge ? '' : c.key === table.columns[1]?.key ? 'text-white' : ''}`}>
                        {c.badge && r[c.key] ? (
                          <span
                            className={`inline-block rounded border px-1.5 py-0.5 text-xs font-bold ${
                              table.badgeStyles?.[r[c.key]] ?? 'border-gray-500/50 bg-gray-500/10 text-gray-300'
                            }`}
                          >
                            {r[c.key]}
                          </span>
                        ) : (
                          r[c.key] ?? ''
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {config.links && config.links.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-3 text-sm">
          {config.links.map((l) => (
            <Link key={l.href + l.label} href={l.href} className="text-amber-400 hover:underline">
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
