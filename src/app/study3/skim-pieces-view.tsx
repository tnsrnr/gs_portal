'use client';

import { useMemo, useState } from 'react';
import { study3SkimPieces, study3SkimPieceCount, type SkimChunk, type SkimPieceGroup } from './skim-pieces';

/** 상위→하위: 테두리·배경 깊이만 다르게. 색상 순환 없음. */
const LEVEL = {
  part: { border: '#94a3b8', title: '#0f172a', meta: '#64748b' },
  group: { border: '#64748b', headBg: '#e2e8f0', headText: '#1e293b', body: '#ffffff' },
  chunk: { border: '#94a3b8', headBg: '#f1f5f9', headText: '#0f172a', body: '#ffffff' },
  chip: { idleBorder: '#cbd5e1', idleText: '#64748b', activeBg: '#0e7490', activeText: '#ffffff' },
} as const;

function ChunkBox({ chunk }: { chunk: SkimChunk }) {
  return (
    <div className="overflow-hidden rounded border" style={{ borderColor: LEVEL.chunk.border, background: LEVEL.chunk.body }}>
      <p className="px-2.5 py-1.5 text-[13px] font-bold leading-5" style={{ background: LEVEL.chunk.headBg, color: LEVEL.chunk.headText }}>
        {chunk.title}
        <span className="ml-1.5 text-[11px] font-medium" style={{ color: LEVEL.part.meta }}>
          {chunk.lines.length}
        </span>
      </p>
      <ul className="space-y-1 px-2.5 py-2">
        {chunk.lines.map((line) => (
          <li key={line.head} className="text-[12.5px] leading-5">
            <span className="font-semibold text-slate-900">{line.head}</span>
            <span className="font-normal text-slate-500"> {line.definition}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function GroupCard({ group }: { group: SkimPieceGroup }) {
  const count = group.chunks.reduce((sum, chunk) => sum + chunk.lines.length, 0);
  return (
    <article className="overflow-hidden rounded-md border" style={{ borderColor: LEVEL.group.border, background: LEVEL.group.body }}>
      <h3 className="flex items-baseline justify-between gap-2 px-2.5 py-1.5 text-[13px] font-bold leading-5" style={{ background: LEVEL.group.headBg, color: LEVEL.group.headText }}>
        <span>{group.title}</span>
        <span className="text-[11px] font-medium" style={{ color: LEVEL.part.meta }}>
          {count} · {group.chunks.length}조각
        </span>
      </h3>
      <div
        className="grid gap-1.5 p-2"
        style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 14rem), 1fr))' }}
      >
        {group.chunks.map((chunk) => (
          <ChunkBox key={chunk.title} chunk={chunk} />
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
      <p className="text-sm font-semibold text-cyan-800">조각 스키밍</p>
      <p className="mt-1 text-sm leading-6" style={{ color: 'var(--text-secondary)' }}>
        13번 칸을 그대로 두고, 테두리 안을 더 작은 구역으로 나눴습니다. {study3SkimPieceCount}개를 조각 단위로 외우면 됩니다.
      </p>

      <div className="mt-3 flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={() => setOpenOnly(null)}
          className="rounded border px-2.5 py-1 text-[12px] font-medium"
          style={{
            borderColor: openOnly ? LEVEL.chip.idleBorder : LEVEL.chip.activeBg,
            color: openOnly ? LEVEL.chip.idleText : LEVEL.chip.activeText,
            background: openOnly ? '#ffffff' : LEVEL.chip.activeBg,
          }}
        >
          전체
        </button>
        {study3SkimPieces.map((part, index) => {
          const active = openOnly === part.title;
          return (
            <button
              key={part.title}
              type="button"
              onClick={() => {
                setOpenOnly(part.title);
                requestAnimationFrame(() => document.getElementById(`piece-part-${index}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
              }}
              className="rounded border px-2.5 py-1 text-[12px] font-medium"
              style={{
                borderColor: active ? LEVEL.chip.activeBg : LEVEL.chip.idleBorder,
                color: active ? LEVEL.chip.activeText : LEVEL.chip.idleText,
                background: active ? LEVEL.chip.activeBg : '#ffffff',
              }}
            >
              {part.title}
            </button>
          );
        })}
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="키워드·뜻 찾기"
          className="min-w-[12rem] flex-1 rounded border px-2.5 py-1.5 text-[13px] outline-none"
          style={{ background: '#ffffff', borderColor: LEVEL.chip.idleBorder, color: '#1e293b' }}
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
              className="scroll-mt-3 rounded-md border px-3 py-3"
              style={{ background: '#f8fafc', borderColor: LEVEL.part.border, color: LEVEL.part.title }}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="text-[15px] font-bold leading-6">{part.title}</h2>
                <span className="text-[12px]" style={{ color: LEVEL.part.meta }}>
                  {partCount}개 · {part.groups.length}칸
                </span>
              </div>
              <div
                className="mt-3 grid gap-2"
                style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 22rem), 1fr))' }}
              >
                {part.groups.map((group) => (
                  <GroupCard key={group.title} group={group} />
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
