'use client';

import { Fragment, useEffect, useState } from 'react';
import { study3SkimPieces, type SkimChunk, type SkimPieceGroup } from './skim-pieces';

/** 표 형태 한 가지. */
export type PiecesVariant = 'base';

type Level = 1 | 2 | 3 | 4;

const LEVEL_OPTIONS: { value: Level; label: string; hint: string }[] = [
  { value: 1, label: '1레벨', hint: '큰 갈래' },
  { value: 2, label: '2레벨', hint: '칸 + 조각 이름' },
  { value: 3, label: '3레벨', hint: '키워드까지' },
  { value: 4, label: '4레벨', hint: '뜻까지 전부' },
];

/** 큰 갈래 이름만으로는 막연해서, 그 안에 뭐가 있는지 한 줄로 보여 준다. */
const PART_SUBTITLE: Record<string, string> = {
  '방향을 정한다': '경영전략·성과·거버넌스·업무시스템·조달·플랫폼',
  '일을 끝낸다': '프로젝트관리·개발방법론·요구·설계·테스트·품질',
  '서비스로 닿는다': '웹·클라우드·스마트시티·헬스·블록체인',
  '망으로 잇는다': '계층·주소·무선·IoT·SDN',
  지킨다: '암호·인증·웹 위협·방어·개인정보',
  '데이터로 본다': '모델링·트랜잭션·BI·DB·빅데이터',
  인공지능: '머신러닝·딥러닝·평가·LLM·책임',
  '기계가 계산한다': '성능 법칙·CPU·메모리·저장장치·프레임워크',
  '풀이 방법': '알고리즘 틀·정렬·그래프·압축·해시',
  '운영체제가 돌린다': '스케줄·동기화·메모리·디스크',
  '자료에 담는다': '선형·트리·수식 순회',
};

type Theme = {
  /** 큰 갈래 상자 */
  part: string;
  partTitle: string;
  partSub: string;
  partMeta: string;
  /** 칸(표) 전체 테두리 */
  table: string;
  groupHead: string;
  groupTitle: string;
  groupMeta: string;
  /** 조각 이름 칸 */
  rowDivide: string;
  label: string;
  labelCount: string;
  /** 오른쪽 내용 */
  kw3: string;
  sep: string;
  kw: string;
  def: string;
  zebra: [string, string];
  rowLine: string;
  hint: string;
};

const THEMES: Record<PiecesVariant, Theme> = {
  /** 15번 원본 표 */
  base: {
    part: 'border-slate-400 bg-slate-50',
    partTitle: 'text-[16px] font-bold text-slate-900',
    partSub: 'text-[12px] text-slate-500',
    partMeta: 'text-[12px] text-slate-500',
    table: 'border-slate-500',
    groupHead: 'bg-slate-700',
    groupTitle: 'text-[15px] font-bold text-white',
    groupMeta: 'text-[12px] text-slate-300',
    rowDivide: 'divide-slate-400',
    label: 'border-slate-400 bg-slate-200 text-[13.5px] font-bold text-slate-900',
    labelCount: 'text-[11px] font-medium text-slate-600',
    kw3: 'text-[14px] font-semibold leading-7 text-slate-900',
    sep: 'text-slate-400',
    kw: 'text-[13px] font-bold text-slate-900',
    def: 'text-[13px] text-slate-600',
    zebra: ['bg-white', 'bg-slate-50'],
    rowLine: 'divide-slate-200',
    hint: 'text-[13px] text-slate-500',
  },
};

/** 갈래 이름이 어느 과목인지 번호와 과목명을 앞에 붙인다. */
const PART_SUBJECT: Record<string, string> = {
  '방향을 정한다': '1.경영전략',
  '일을 끝낸다': '2·3.프로젝트관리·소프트웨어',
  '서비스로 닿는다': '4.디지털서비스',
  '망으로 잇는다': '5.디지털네트워크',
  지킨다: '6.디지털시큐리티',
  '데이터로 본다': '7.데이터분석',
  인공지능: '8.인공지능',
  '기계가 계산한다': '9.CA및System',
  '풀이 방법': '10.알고리즘',
  '운영체제가 돌린다': '11.운영체제',
  '자료에 담는다': '12.자료구조',
};

function PartName({ title, muted }: { title: string; muted?: string }) {
  const subject = PART_SUBJECT[title];
  if (!subject) return <>{title}</>;
  return (
    <>
      {subject}
      <span className={`font-medium ${muted ?? 'text-slate-500'}`}> — {title}</span>
    </>
  );
}

function countLines(chunks: SkimChunk[]) {
  return chunks.reduce((sum, chunk) => sum + chunk.lines.length, 0);
}

/** 글자 폭을 rem으로 어림한다. 한글·한자는 넓고 영문·숫자는 좁다. */
function estimateRem(text: string, fontRem: number) {
  let em = 0;
  for (const ch of text) em += /[\u1100-\u11ff\u3130-\u318f\uac00-\ud7af\u4e00-\u9fff]/.test(ch) ? 1 : ch === ' ' ? 0.3 : 0.58;
  return em * fontRem;
}

function percentile(values: number[], p: number) {
  const sorted = [...values].sort((a, b) => a - b);
  return sorted[Math.min(sorted.length - 1, Math.floor(sorted.length * p))] ?? 0;
}

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

type Widths = { label: number; kw: number };

/** 내용에 맞춰 앞 두 칸(조각 이름·키워드) 폭을 자동으로 정한다. 줄바꿈이 거의 없는 선까지만. */
function autoWidths(): Widths {
  const labels: number[] = [];
  const heads: number[] = [];
  for (const part of study3SkimPieces)
    for (const group of part.groups)
      for (const chunk of group.chunks) {
        labels.push(estimateRem(chunk.title, 0.85));
        for (const line of chunk.lines) heads.push(estimateRem(line.head, 0.82));
      }
  return {
    label: Math.round(clamp(percentile(labels, 0.9) + 1.1, 4.5, 9) * 2) / 2,
    kw: Math.round(clamp(percentile(heads, 0.8) + 1.1, 5, 13) * 2) / 2,
  };
}

const AUTO_WIDTHS = autoWidths();
const WIDTH_KEY = 'study3.pieces.widths';

function TableGroup({
  group,
  level,
  variant,
  widths,
}: {
  group: SkimPieceGroup;
  level: Level;
  variant: PiecesVariant;
  widths: Widths;
}) {
  const t = THEMES[variant];
  const count = countLines(group.chunks);
  return (
    <article className={`flex flex-col overflow-hidden rounded border bg-white ${t.table}`}>
      <h3 className={`flex items-baseline justify-between gap-2 px-3 ${level === 3 ? 'py-1.5' : 'py-2'} ${t.groupHead}`}>
        <span className={`leading-6 ${t.groupTitle}`}>{group.title}</span>
        {level === 4 && (
          <span className={`font-medium ${t.groupMeta}`}>
            {count} · {group.chunks.length}조각
          </span>
        )}
      </h3>
      <div className={`flex flex-1 flex-col divide-y ${t.rowDivide}`}>
        {group.chunks.map((chunk) => (
          <div key={chunk.title} className="grid last:flex-1" style={{ gridTemplateColumns: `${widths.label}rem minmax(0,1fr)` }}>
            <div className={`border-r px-2 leading-5 ${level === 3 ? 'py-1.5' : 'py-2'} ${t.label}`}>
              {chunk.title}
              {level === 4 && <span className={`mt-0.5 block ${t.labelCount}`}>{chunk.lines.length}개</span>}
            </div>
            <div className="min-w-0">
              {level === 3 && (
                <p className={`px-2.5 py-1.5 ${t.kw3}`}>
                  {chunk.lines.map((line, index) => (
                    <Fragment key={line.head}>
                      {index > 0 && <span className={`mx-1.5 font-normal ${t.sep}`}>|</span>}
                      <span>
                        {line.head}
                      </span>
                    </Fragment>
                  ))}
                </p>
              )}
              {level === 4 && (
                <ul className={`divide-y ${t.rowLine}`}>
                  {chunk.lines.map((line, index) => (
                    <li
                      key={line.head}
                      className={`grid gap-x-2.5 px-2.5 py-1.5 leading-5 ${t.zebra[index % 2]}`}
                      style={{ gridTemplateColumns: `${widths.kw}rem minmax(0,1fr)` }}
                    >
                      <span>
                        <span className={t.kw}>
                          {line.head}
                        </span>
                      </span>
                      <span className={t.def}>{line.definition}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        ))}
      </div>
    </article>
  );
}

export function SkimPiecesView({ variant = 'base' }: { variant?: PiecesVariant }) {
  const [level, setLevel] = useState<Level>(4);
  /** null이면 자동(내용에 맞춘 최적값). */
  const [manual, setManual] = useState<Widths | null>(null);
  const t = THEMES[variant];
  const widths = manual ?? AUTO_WIDTHS;

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(WIDTH_KEY) ?? 'null') as Widths | null;
      if (saved && typeof saved.label === 'number' && typeof saved.kw === 'number') setManual(saved);
    } catch {
      /* 저장값이 깨져 있으면 자동으로 둔다. */
    }
  }, []);

  const changeWidths = (next: Widths | null) => {
    setManual(next);
    try {
      if (next) localStorage.setItem(WIDTH_KEY, JSON.stringify(next));
      else localStorage.removeItem(WIDTH_KEY);
    } catch {
      /* 저장 실패는 무시한다. */
    }
  };

  return (
    <section>
      <div role="radiogroup" aria-label="보기 레벨" className="flex flex-wrap gap-2">
        {LEVEL_OPTIONS.map((option) => {
          const active = level === option.value;
          return (
            <label
              key={option.value}
              className="flex cursor-pointer items-center gap-1.5 rounded border px-2.5 py-1.5 text-[13px]"
              style={{
                borderColor: active ? '#0e7490' : '#cbd5e1',
                background: active ? '#ecfeff' : '#ffffff',
                color: active ? '#0e7490' : '#64748b',
              }}
            >
              <input
                type="radio"
                name="piece-level"
                value={option.value}
                checked={active}
                onChange={() => setLevel(option.value)}
                className="accent-cyan-700"
              />
              <span className="font-bold">{option.label}</span>
              <span className="text-[12px] opacity-80">{option.hint}</span>
            </label>
          );
        })}
      </div>

      {level >= 3 && (
        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[12.5px] text-slate-600">
          <label className="flex items-center gap-2">
            조각 이름 폭
            <input
              type="range"
              min={4}
              max={12}
              step={0.5}
              value={widths.label}
              onChange={(event) => changeWidths({ ...widths, label: Number(event.target.value) })}
              className="w-28 accent-cyan-700"
            />
            <span className="w-10 tabular-nums">{widths.label}rem</span>
          </label>
          {level === 4 && (
            <label className="flex items-center gap-2">
              키워드 폭
              <input
                type="range"
                min={4}
                max={18}
                step={0.5}
                value={widths.kw}
                onChange={(event) => changeWidths({ ...widths, kw: Number(event.target.value) })}
                className="w-28 accent-cyan-700"
              />
              <span className="w-10 tabular-nums">{widths.kw}rem</span>
            </label>
          )}
          <button
            type="button"
            onClick={() => changeWidths(null)}
            className="rounded border px-2 py-1 font-medium"
            style={{
              borderColor: manual ? '#cbd5e1' : '#0e7490',
              background: manual ? '#ffffff' : '#0e7490',
              color: manual ? '#475569' : '#ffffff',
            }}
          >
            자동(최적)
          </button>
        </div>
      )}

      {level === 1 && (
        <div className={`mt-3 overflow-hidden rounded border ${t.table}`}>
          <div className={`divide-y ${t.rowDivide}`}>
            {study3SkimPieces.map((part) => (
              <div key={part.title} className="grid grid-cols-[11rem_minmax(0,1fr)] sm:grid-cols-[15rem_minmax(0,1fr)]">
                <div className={`border-r px-3 py-1.5 leading-5 ${t.label}`}>
                  <PartName title={part.title} muted="text-slate-500" />
                </div>
                <p className="px-3 py-1.5 text-[13.5px] font-semibold leading-6 text-slate-800">
                  {part.groups.map((group, index) => (
                    <Fragment key={group.title}>
                      {index > 0 && <span className={`mx-1.5 font-normal ${t.sep}`}>|</span>}
                      {group.title}
                    </Fragment>
                  ))}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {level === 2 && (
        <div className="mt-3 grid gap-2.5" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 30rem), 1fr))' }}>
          {study3SkimPieces.map((part) => (
            <article key={part.title} className={`flex flex-col overflow-hidden rounded border bg-white ${t.table}`}>
              <h2 className={`px-3 py-1.5 leading-6 ${t.groupHead} ${t.groupTitle}`}>
                <PartName title={part.title} muted="text-slate-300" />
              </h2>
              <div className={`flex flex-1 flex-col divide-y ${t.rowDivide}`}>
                {part.groups.map((group) => (
                  <div key={group.title} className="grid last:flex-1 grid-cols-[7.5rem_minmax(0,1fr)] sm:grid-cols-[9rem_minmax(0,1fr)]">
                    <div className={`border-r px-2.5 py-1.5 leading-5 ${t.label}`}>{group.title}</div>
                    <p className="px-2.5 py-1.5 text-[13px] font-semibold leading-6 text-slate-800">
                      {group.chunks.map((chunk, index) => (
                        <Fragment key={chunk.title}>
                          {index > 0 && <span className={`mx-1.5 font-normal ${t.sep}`}>|</span>}
                          {chunk.title}
                        </Fragment>
                      ))}
                    </p>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      )}

      {level >= 3 && (
        <div className="mt-3 flex flex-col gap-3">
          {study3SkimPieces.map((part) => (
            <section key={part.title} className={`rounded-md border px-3 ${level === 3 ? 'py-2' : 'py-3'} ${t.part}`}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className={`leading-6 ${t.partTitle}`}>
                  <PartName title={part.title} />

                  {level === 4 && PART_SUBTITLE[part.title] && <span className={`ml-2 font-normal ${t.partSub}`}>{PART_SUBTITLE[part.title]}</span>}
                </h2>
                {level === 4 && (
                  <span className={t.partMeta}>
                    {part.groups.reduce((sum, group) => sum + countLines(group.chunks), 0)}개 · {part.groups.length}칸
                  </span>
                )}
              </div>
              <div
                className={`grid ${level === 3 ? 'mt-2 gap-2' : 'mt-3 gap-2.5'}`}
                style={{ gridTemplateColumns: `repeat(auto-fit, minmax(min(100%, ${level === 3 ? 24 : 38}rem), 1fr))` }}
              >
                {part.groups.map((group) => (
                  <TableGroup key={group.title} group={group} level={level} variant={variant} widths={widths} />
                ))}
              </div>
            </section>
          ))}
        </div>
      )}    </section>
  );
}
