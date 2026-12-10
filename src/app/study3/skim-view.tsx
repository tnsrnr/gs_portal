'use client';

import { useMemo, useState } from 'react';
import { study3Skim, study3SkimCount } from './skim';

const PART_COLORS = ['#0891b2', '#0f766e', '#0369a1', '#6d28d9', '#be123c', '#b45309', '#4338ca', '#047857', '#1d4ed8', '#9a3412', '#0e7490'];

export function SkimView() {
  const [query, setQuery] = useState('');
  const [openOnly, setOpenOnly] = useState<string | null>(null);
  const q = query.trim().toLowerCase();

  const parts = useMemo(() => {
    const source = openOnly ? study3Skim.filter((part) => part.title === openOnly) : study3Skim;
    if (!q) return source;
    return source
      .map((part) => ({
        ...part,
        groups: part.groups
          .map((group) => ({
            ...group,
            lines: group.lines.filter((line) => `${line.head} ${line.definition}`.toLowerCase().includes(q)),
          }))
          .filter((group) => group.lines.length > 0),
      }))
      .filter((part) => part.groups.length > 0);
  }, [q, openOnly]);

  const shown = parts.reduce((sum, part) => sum + part.groups.reduce((inner, group) => inner + group.lines.length, 0), 0);

  return (
    <div>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[13px] leading-5" style={{ color: 'var(--text-secondary)' }}>
          1~12 키워드 {study3SkimCount}개 · 같은 성향끼리 · 중복 없음 · 위에서 아래로 훑기
        </p>
        <p className="text-[12px]" style={{ color: 'var(--text-secondary)' }}>
          {q || openOnly ? `${shown}개 보임` : `${study3SkimCount}개`}
        </p>
      </div>

      <div className="mt-2 flex flex-wrap gap-1">
        <button
          type="button"
          onClick={() => setOpenOnly(null)}
          className="rounded border px-2 py-0.5 text-[11px] font-medium"
          style={{
            borderColor: openOnly ? '#e5e7eb' : '#0891b2',
            color: openOnly ? '#64748b' : '#ffffff',
            background: openOnly ? '#ffffff' : '#0891b2',
          }}
        >
          전체
        </button>
        {study3Skim.map((part, index) => (
          <button
            key={part.title}
            type="button"
            onClick={() => {
              setOpenOnly(part.title);
              requestAnimationFrame(() => document.getElementById(`skim-part-${index}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
            }}
            className="rounded border px-2 py-0.5 text-[11px] font-medium"
            style={{
              borderColor: openOnly === part.title ? PART_COLORS[index] : '#e5e7eb',
              color: openOnly === part.title ? '#ffffff' : PART_COLORS[index],
              background: openOnly === part.title ? PART_COLORS[index] : '#ffffff',
            }}
          >
            {part.title}
          </button>
        ))}
      </div>

      <input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="키워드·뜻 찾기"
        className="mt-2 w-full rounded border px-2.5 py-1.5 text-[13px] outline-none"
        style={{ background: '#ffffff', borderColor: '#e5e7eb', color: '#1e293b' }}
      />

      <div className="mt-3 flex flex-col gap-4">
        {parts.map((part) => {
          const partIndex = study3Skim.findIndex((item) => item.title === part.title);
          const color = PART_COLORS[partIndex] ?? '#0891b2';
          const partCount = part.groups.reduce((sum, group) => sum + group.lines.length, 0);
          return (
            <section key={part.title} id={`skim-part-${partIndex}`} className="scroll-mt-3">
              <div className="mb-1 flex items-baseline gap-2 border-b pb-1" style={{ borderColor: color }}>
                <h2 className="text-[15px] font-bold leading-none" style={{ color }}>
                  {part.title}
                </h2>
                <span className="text-[11px]" style={{ color: '#94a3b8' }}>
                  {partCount}
                </span>
              </div>
              <div className="flex flex-col gap-2">
                {part.groups.map((group) => (
                  <div key={group.title}>
                    <div className="mb-0.5 flex items-baseline gap-1.5 px-0.5">
                      <h3 className="text-[12px] font-semibold" style={{ color }}>
                        {group.title}
                      </h3>
                      <span className="text-[10px]" style={{ color: '#94a3b8' }}>
                        {group.lines.length}
                      </span>
                    </div>
                    <ul className="overflow-hidden rounded border" style={{ borderColor: '#e5e7eb', background: '#ffffff' }}>
                      {group.lines.map((line, index) => (
                        <li
                          key={line.head}
                          className="grid grid-cols-[minmax(7.5rem,11rem)_minmax(0,1fr)] gap-x-2 px-2 py-[3px] sm:grid-cols-[12rem_minmax(0,1fr)]"
                          style={{
                            background: index % 2 === 0 ? '#ffffff' : '#f8fafc',
                            borderTop: index === 0 ? undefined : '1px solid #f1f5f9',
                          }}
                        >
                          <span className="truncate text-[12px] font-semibold leading-[18px]" style={{ color: '#0f172a' }} title={line.head}>
                            {line.head}
                          </span>
                          <span className="text-[12px] leading-[18px]" style={{ color: '#64748b' }}>
                            {line.definition}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          );
        })}
        {parts.length === 0 && (
          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
            찾는 말이 없습니다.
          </p>
        )}
      </div>
    </div>
  );
}
