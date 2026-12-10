'use client';

import { useMemo, useState } from 'react';
import { study3Skim, study3SkimCount, type SkimGroup } from './skim';

type Tone = 'amber' | 'blue' | 'green' | 'slate' | 'rose';

const TONES: Tone[] = ['amber', 'blue', 'rose', 'green', 'slate'];

const toneStyle: Record<Tone, { background: string; borderColor: string; color: string }> = {
  amber: { background: '#fff7ed', borderColor: '#fdba74', color: '#9a3412' },
  blue: { background: '#eff6ff', borderColor: '#93c5fd', color: '#1e40af' },
  green: { background: '#f0fdf4', borderColor: '#86efac', color: '#166534' },
  slate: { background: '#f8fafc', borderColor: '#cbd5e1', color: '#334155' },
  rose: { background: '#fff1f2', borderColor: '#fda4af', color: '#9f1239' },
};

const PART_CHIP = ['#0891b2', '#0f766e', '#0369a1', '#be123c', '#b45309', '#4338ca', '#047857', '#1d4ed8', '#9a3412', '#0e7490', '#6d28d9'];

function GroupBox({ group, tone }: { group: SkimGroup; tone: Tone }) {
  const style = toneStyle[tone];
  return (
    <article className="overflow-hidden rounded-lg border bg-white" style={{ borderColor: style.borderColor }}>
      <h3 className="flex items-baseline justify-between gap-2 px-2.5 py-1.5 text-[13px] font-bold leading-5" style={{ background: style.background, color: style.color }}>
        <span>{group.title}</span>
        <span className="text-[11px] font-medium opacity-70">{group.lines.length}</span>
      </h3>
      <ul className="space-y-1 px-2.5 py-2">
        {group.lines.map((line) => (
          <li key={line.head} className="text-[12px] leading-5 text-slate-800">
            <span className="font-semibold">{line.head}</span>
            <span className="font-normal text-slate-500"> {line.definition}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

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
    <section>
      <p className="text-sm font-semibold text-cyan-700">스키밍</p>
      <p className="mt-1 text-sm leading-6" style={{ color: 'var(--text-secondary)' }}>
        1~12 키워드 {study3SkimCount}개를 같은 성향끼리 모았습니다. 로드맵처럼 칸을 훑으면 됩니다.
      </p>

      <div className="mt-3 flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={() => setOpenOnly(null)}
          className="rounded-md border px-2.5 py-1 text-[12px] font-medium"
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
            className="rounded-md border px-2.5 py-1 text-[12px] font-medium"
            style={{
              borderColor: openOnly === part.title ? PART_CHIP[index] : '#e5e7eb',
              color: openOnly === part.title ? '#ffffff' : PART_CHIP[index],
              background: openOnly === part.title ? PART_CHIP[index] : '#ffffff',
            }}
          >
            {part.title}
          </button>
        ))}
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="키워드·뜻 찾기"
          className="min-w-[12rem] flex-1 rounded-md border px-2.5 py-1.5 text-[13px] outline-none"
          style={{ background: '#ffffff', borderColor: '#e5e7eb', color: '#1e293b' }}
        />
        <span className="text-[12px]" style={{ color: 'var(--text-secondary)' }}>
          {q || openOnly ? `${shown}개 보임` : `${study3SkimCount}개`}
        </span>
      </div>

      <div className="mt-3 flex flex-col gap-3">
        {parts.map((part) => {
          const partIndex = study3Skim.findIndex((item) => item.title === part.title);
          const partCount = part.groups.reduce((sum, group) => sum + group.lines.length, 0);
          return (
            <section
              key={part.title}
              id={`skim-part-${partIndex}`}
              className="scroll-mt-3 rounded-lg border px-3 py-3 shadow-sm"
              style={{ background: '#ffffff', borderColor: '#e5e7eb', color: '#1e293b' }}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="text-[15px] font-bold leading-6">{part.title}</h2>
                <span className="text-[12px] text-slate-500">{partCount}개 · {part.groups.length}칸</span>
              </div>
              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {part.groups.map((group, index) => (
                  <GroupBox key={group.title} group={group} tone={TONES[index % TONES.length]} />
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
    </section>
  );
}
