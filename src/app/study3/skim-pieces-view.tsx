'use client';

import { useMemo, useState } from 'react';
import { study3SkimPieces, study3SkimPieceCount, type SkimChunk, type SkimPieceGroup } from './skim-pieces';

type Tone = 'amber' | 'blue' | 'green' | 'slate' | 'rose';

const TONES: Tone[] = ['amber', 'blue', 'rose', 'green', 'slate'];

const toneStyle: Record<Tone, { background: string; borderColor: string; color: string; soft: string }> = {
  amber: { background: '#fff7ed', borderColor: '#fdba74', color: '#9a3412', soft: '#ffedd5' },
  blue: { background: '#eff6ff', borderColor: '#93c5fd', color: '#1e40af', soft: '#dbeafe' },
  green: { background: '#f0fdf4', borderColor: '#86efac', color: '#166534', soft: '#dcfce7' },
  slate: { background: '#f8fafc', borderColor: '#cbd5e1', color: '#334155', soft: '#e2e8f0' },
  rose: { background: '#fff1f2', borderColor: '#fda4af', color: '#9f1239', soft: '#fecdd3' },
};

const PART_CHIP = ['#0891b2', '#0f766e', '#0369a1', '#be123c', '#b45309', '#4338ca', '#047857', '#1d4ed8', '#9a3412', '#0e7490', '#6d28d9'];

function ChunkBox({ chunk, tone }: { chunk: SkimChunk; tone: Tone }) {
  const style = toneStyle[tone];
  return (
    <div className="overflow-hidden rounded-md border" style={{ borderColor: style.soft, background: '#ffffff' }}>
      <p className="px-2 py-1 text-[11px] font-bold leading-4" style={{ background: style.soft, color: style.color }}>
        {chunk.title}
        <span className="ml-1 font-medium opacity-70">{chunk.lines.length}</span>
      </p>
      <ul className="space-y-0.5 px-2 py-1.5">
        {chunk.lines.map((line) => (
          <li key={line.head} className="text-[12px] leading-5 text-slate-800">
            <span className="font-semibold">{line.head}</span>
            <span className="font-normal text-slate-500"> {line.definition}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function GroupCard({ group, tone }: { group: SkimPieceGroup; tone: Tone }) {
  const style = toneStyle[tone];
  const count = group.chunks.reduce((sum, chunk) => sum + chunk.lines.length, 0);
  return (
    <article className="overflow-hidden rounded-lg border bg-white" style={{ borderColor: style.borderColor }}>
      <h3 className="flex items-baseline justify-between gap-2 px-2.5 py-1.5 text-[13px] font-bold leading-5" style={{ background: style.background, color: style.color }}>
        <span>{group.title}</span>
        <span className="text-[11px] font-medium opacity-70">
          {count} · {group.chunks.length}조각
        </span>
      </h3>
      <div className="grid grid-cols-1 gap-1.5 p-2 sm:grid-cols-2">
        {group.chunks.map((chunk, index) => (
          <ChunkBox key={chunk.title} chunk={chunk} tone={TONES[index % TONES.length]} />
        ))}
      </div>
    </article>
  );
}

export function SkimPiecesView() {
  const [query, setQuery] = useState('');
  const [openOnly, setOpenOnly] = useState<string | null>(null);
  const q = query.trim().toLowerCase();

  const parts = useMemo(() => {
    const source = openOnly ? study3SkimPieces.filter((part) => part.title === openOnly) : study3SkimPieces;
    if (!q) return source;
    return source
      .map((part) => ({
        ...part,
        groups: part.groups
          .map((group) => ({
            ...group,
            chunks: group.chunks
              .map((chunk) => ({
                ...chunk,
                lines: chunk.lines.filter((line) => `${line.head} ${line.definition}`.toLowerCase().includes(q)),
              }))
              .filter((chunk) => chunk.lines.length > 0),
          }))
          .filter((group) => group.chunks.length > 0),
      }))
      .filter((part) => part.groups.length > 0);
  }, [q, openOnly]);

  const shown = parts.reduce(
    (sum, part) => sum + part.groups.reduce((inner, group) => inner + group.chunks.reduce((n, chunk) => n + chunk.lines.length, 0), 0),
    0,
  );

  return (
    <section>
      <p className="text-sm font-semibold text-cyan-700">조각 스키밍</p>
      <p className="mt-1 text-sm leading-6" style={{ color: 'var(--text-secondary)' }}>
        13번 칸을 그대로 두고, 테두리 안을 더 작은 구역으로 나눴습니다. {study3SkimPieceCount}개를 조각 단위로 외우면 됩니다.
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
        {study3SkimPieces.map((part, index) => (
          <button
            key={part.title}
            type="button"
            onClick={() => {
              setOpenOnly(part.title);
              requestAnimationFrame(() => document.getElementById(`piece-part-${index}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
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
          {q || openOnly ? `${shown}개 보임` : `${study3SkimPieceCount}개`}
        </span>
      </div>

      <div className="mt-3 flex flex-col gap-3">
        {parts.map((part) => {
          const partIndex = study3SkimPieces.findIndex((item) => item.title === part.title);
          const partCount = part.groups.reduce((sum, group) => sum + group.chunks.reduce((n, chunk) => n + chunk.lines.length, 0), 0);
          return (
            <section
              key={part.title}
              id={`piece-part-${partIndex}`}
              className="scroll-mt-3 rounded-lg border px-3 py-3 shadow-sm"
              style={{ background: '#ffffff', borderColor: '#e5e7eb', color: '#1e293b' }}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="text-[15px] font-bold leading-6">{part.title}</h2>
                <span className="text-[12px] text-slate-500">
                  {partCount}개 · {part.groups.length}칸
                </span>
              </div>
              <div className="mt-3 grid grid-cols-1 gap-2 lg:grid-cols-2">
                {part.groups.map((group, index) => (
                  <GroupCard key={group.title} group={group} tone={TONES[index % TONES.length]} />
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
