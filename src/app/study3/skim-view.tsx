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
  let cursor = 0;

  return (
    <div>
      <p className="text-sm leading-6" style={{ color: 'var(--text-secondary)' }}>
        스키밍용입니다. 1.경영전략부터 12.자료구조까지 {study3SkimCount}개를 같은 성향끼리 묶었고, 같은 말은 한 줄만 둡니다. 위에서 아래로 여러 번 훑어 익숙해지면 됩니다.
      </p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={() => setOpenOnly(null)}
          className="rounded-full border px-2.5 py-1 text-[12px] font-medium"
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
            className="rounded-full border px-2.5 py-1 text-[12px] font-medium"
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
        placeholder="키워드나 뜻으로 찾기"
        className="mt-3 w-full rounded-lg border px-3 py-2 text-sm outline-none"
        style={{ background: '#ffffff', borderColor: '#e5e7eb', color: '#1e293b' }}
      />
      <p className="mt-2 text-[12px]" style={{ color: 'var(--text-secondary)' }}>
        {q || openOnly ? `${shown}개 보임 / 전체 ${study3SkimCount}개` : `${study3SkimCount}개 · 같은 성향끼리 묶음 · 중복 없음`}
      </p>

      <div className="mt-4 flex flex-col gap-7">
        {parts.map((part) => {
          const partIndex = study3Skim.findIndex((item) => item.title === part.title);
          const color = PART_COLORS[partIndex] ?? '#0891b2';
          const partCount = part.groups.reduce((sum, group) => sum + group.lines.length, 0);
          return (
            <section key={part.title} id={`skim-part-${partIndex}`} className="scroll-mt-4">
              <div className="mb-2 flex items-end justify-between gap-3">
                <h2 className="text-lg font-bold leading-none" style={{ color }}>
                  {part.title}
                </h2>
                <span className="text-[12px]" style={{ color: '#64748b' }}>
                  {partCount}개
                </span>
              </div>
              <div className="flex flex-col gap-2.5">
                {part.groups.map((group) => (
                  <article key={group.title} className="overflow-hidden rounded-lg border" style={{ background: '#ffffff', borderColor: '#e5e7eb' }}>
                    <header className="flex items-center justify-between px-3 py-1.5" style={{ background: '#f8fafc', borderBottom: '1px solid #e5e7eb' }}>
                      <h3 className="text-[13px] font-semibold" style={{ color }}>
                        {group.title}
                      </h3>
                      <span className="text-[11px]" style={{ color: '#64748b' }}>
                        {group.lines.length}
                      </span>
                    </header>
                    <ul>
                      {group.lines.map((line) => {
                        cursor += 1;
                        const n = cursor;
                        return (
                          <li
                            key={line.head}
                            className="grid grid-cols-1 gap-0 border-b px-3 py-1 last:border-b-0 sm:grid-cols-[12.5rem_minmax(0,1fr)_2.75rem] sm:items-baseline sm:gap-x-3"
                            style={{ borderColor: '#f1f5f9' }}
                          >
                            <span className="text-[13px] font-semibold leading-5" style={{ color: '#1e293b' }}>
                              {line.head}
                            </span>
                            <span className="text-[12px] leading-5" style={{ color: '#64748b' }}>
                              {line.definition}
                            </span>
                            <span className="text-[11px] leading-5 sm:text-right" style={{ color: '#94a3b8' }}>
                              {q || openOnly ? '' : n}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  </article>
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
