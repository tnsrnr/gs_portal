'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { level3Definition } from './definitions';
import { RoadmapCard, RoadmapHeading, roadmapTones } from './roadmap-card';
import { CHUNK_NOTES, GROUP_NOTES, PART_NOTES } from './skim-notes';
import { GtpDataStructureDialog } from './gtp-datastructure';
import { GtpOsDialog } from './gtp-os';
import { GptAlgoDialog } from './gpt-algo';
import { GptCaDialog } from './gpt-ca';
import { GptAiDialog } from './gpt-ai';
import { GptDataDialog } from './gpt-data';
import { GptSecDialog } from './gpt-sec';
import { GptNetDialog } from './gpt-net';
import { GptSvcDialog } from './gpt-svc';
import { GptPmDialog } from './gpt-pm';
import { GptStDialog } from './gpt-st';
import { study3SkimPieces, type SkimChunk, type SkimPieceGroup, type SkimPiecePart } from './skim-pieces';
import { StructureDiagramView } from './structure-diagram-view';
import type { SkimLine } from './skim';
import { IMPORTANCE_COUNT, IMPORTANCE_LEVELS, importanceOf, type Importance } from './keyword-importance';
import {
  buildChoiceSlots,
  buildLevel3Questions,
  type Level3Question,
  type Level3QuizMode,
  countMisplaced,
  createRandomPlacement,
  findKeyword,
  formatClock,
  formatDate,
  formatElapsed,
  linesInChunk,
  moveKeyword,
  quizMoveChoiceLabel,
  quizMoveChoices,
  quizPoolSize,
  QUIZ_TOTAL,
  resolveMoveCount,
  saveQuizStat,
  slotKey,
  slotParts,
  type KeywordFilter,
  type QuizMoveChoice,
  type SlotKey,
} from './skim-pieces-quiz';

export type PiecesVariant = 'base' | 'notes';

type Level = 1 | 2 | 3 | 4;

const LEVEL_OPTIONS: { value: Level; label: string }[] = [
  { value: 1, label: '1레벨' },
  { value: 2, label: '2레벨' },
  { value: 3, label: '3레벨' },
  { value: 4, label: '4레벨' },
];

/** 2레벨 대분류 오른쪽 gpt 버튼이 여는 흐름 설명. */
const GPT_DIALOG: Record<string, { id: 'os' | 'ds' | 'algo' | 'ca' | 'ai' | 'data' | 'sec' | 'net' | 'svc' | 'pm' | 'st'; title: string }> = {
  '자료에 담는다': { id: 'ds', title: 'gpt 자료구조 흐름 설명' },
  '운영체제가 돌린다': { id: 'os', title: 'gpt 운영체제 흐름 설명' },
  '풀이 방법': { id: 'algo', title: 'gpt 알고리즘 흐름 설명' },
  '기계가 계산한다': { id: 'ca', title: 'gpt CA 및 System 흐름 설명' },
  인공지능: { id: 'ai', title: 'gpt 인공지능 흐름 설명' },
  '데이터로 본다': { id: 'data', title: 'gpt 데이터분석 흐름 설명' },
  지킨다: { id: 'sec', title: 'gpt 디지털시큐리티 흐름 설명' },
  '망으로 잇는다': { id: 'net', title: 'gpt 디지털네트워크 흐름 설명' },
  '서비스로 닿는다': { id: 'svc', title: 'gpt 디지털서비스 흐름 설명' },
  '일을 끝낸다': { id: 'pm', title: 'gpt 프로젝트관리·소프트웨어 흐름 설명' },
  '방향을 정한다': { id: 'st', title: 'gpt 경영전략 흐름 설명' },
};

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
  /** 오른쪽 내용 */
  kw: string;
  def: string;
  zebra: [string, string];
  rowLine: string;
  hint: string;
};

const THEMES: Record<'base', Theme> = {
  /** 15번 원본 표 */
  base: {
    part: 'border-slate-400 bg-slate-50',
    partTitle: 'font-bold text-slate-900',
    partSub: 'text-slate-500',
    partMeta: 'text-slate-500',
    table: 'border-slate-500',
    groupHead: 'bg-slate-700',
    groupTitle: 'font-bold text-white',
    groupMeta: 'text-slate-300',
    rowDivide: 'divide-slate-400',
    label: 'border-slate-400 bg-slate-200 font-bold text-slate-900',
    kw: 'font-bold text-slate-900',
    def: 'text-slate-600',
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

/** 카드 제목 끝의 "(영문 풀이: 한글)" 부분만 돌려준다. 없으면 빈 문자열. */
function splitTail(topic: string) {
  if (!topic.endsWith(')')) return '';
  const open = topic.lastIndexOf('(');
  return open > 0 ? topic.slice(open) : '';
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
const QUIZ_MOVE_KEY = 'study3.pieces.quizMove';
const QUIZ_PART_KEY = 'study3.pieces.quizPart';
const IMPORTANCE_KEY = 'study3.pieces.importance';
const FONT_KEY = 'study3.pieces.level3.fontPercent';
const LEVEL1_COLUMNS_KEY = 'study3.pieces.level1.columns';
type Level1Columns = 1 | 2 | 3;
const LEVEL1_GRID: Record<Level1Columns, string> = {
  1: 'grid grid-cols-1 gap-2',
  2: 'grid grid-cols-2 gap-2',
  3: 'grid grid-cols-3 gap-2',
};
const MIN_FONT = 80;
const MAX_FONT = 150;
const FONT_STEP = 5;

const IMPORTANCE_TONE: Record<Importance, string> = {
  상: 'text-red-600',
  중: 'text-cyan-700',
  하: 'text-slate-400',
};

const IMPORTANCE_RANK: Record<Importance, number> = { 상: 0, 중: 1, 하: 2 };

/** 조각 안 키워드는 상, 중, 하 순. 같은 중요도와 미분류는 원래 순서를 지킨다. */
function byImportance<T>(items: T[], headOf: (item: T) => string): T[] {
  return items
    .map((item, index) => {
      const grade = importanceOf(headOf(item));
      return { item, index, rank: grade ? IMPORTANCE_RANK[grade] : 3 };
    })
    .sort((a, b) => a.rank - b.rank || a.index - b.index)
    .map(({ item }) => item);
}

/** 예전 5단계 저장값은 새 상·중·하로 옮긴다. */
function readImportance(saved: unknown): Importance[] | null {
  if (!Array.isArray(saved)) return null;
  const legacy: Record<string, Importance> = { 최상: '상', 최하: '하' };
  const picked = new Set(saved.map((value) => legacy[String(value)] ?? value));
  return IMPORTANCE_LEVELS.filter((value) => picked.has(value));
}

/** 고른 중요도의 키워드만 남기고, 비게 된 조각·칸·대분류는 뺀다. */
function filterParts(allow: KeywordFilter, location: Record<string, SlotKey> | null): SkimPiecePart[] {
  const occupied = new Set<SlotKey>();
  if (location) {
    for (const [id, slot] of Object.entries(location)) {
      const head = id.split('::').slice(2).join('::');
      if (allow(head)) occupied.add(slot);
    }
  }
  return study3SkimPieces
    .map((part) => ({
      ...part,
      groups: part.groups
        .map((group) => ({
          ...group,
          chunks: group.chunks
            .map((chunk) => ({ ...chunk, lines: chunk.lines.filter((line) => allow(line.head)) }))
            .filter((chunk) => chunk.lines.length > 0 || occupied.has(slotKey(group.title, chunk.title))),
        }))
        .filter((group) => group.chunks.length > 0),
    }))
    .filter((part) => part.groups.length > 0);
}
/** null이면 전체 대분류. */
type QuizPartChoice = string | null;

function parseQuizMoveChoice(raw: string | null, poolSize: number): QuizMoveChoice {
  if (raw === 'half' || raw === null) return 'half';
  const n = Number(raw);
  const options = quizMoveChoices(poolSize);
  return Number.isInteger(n) && options.includes(n) ? n : 'half';
}

function TableGroup({
  group,
  textScale,
  variant,
  widths,
  detail,
}: {
  group: SkimPieceGroup;
  textScale: number;
  variant: PiecesVariant;
  widths: Widths;
  /** 3레벨에서는 설명 아래에 카드의 필요성과 관련 키워드를 붙인다. */
  detail: boolean;
}) {
  const t = THEMES.base;
  const count = countLines(group.chunks);
  // 좁은 화면에서도 폭 슬라이더에 따라 두 열의 비율이 바뀌도록 한다.
  const columns = (width: number, remaining: number) => {
    const first = `min(${width}rem, ${(100 * width) / (width + remaining)}%)`;
    return `${first} minmax(0,1fr)`;
  };
  const chunkColumns = columns(widths.label, 18);
  const keywordColumns = columns(widths.kw, 12);
  /** 설명 버전에서는 조각 이름 밑에 조각 설명을 작은 글씨로 붙인다. */
  const showNote = variant === 'notes';
  /** 대분류보다 한 단계 가벼운 중분류 머리글. */
  const hierarchy = variant === 'notes';
  /** 2레벨에서 조각 이름을 눌러 괄호 풀이(영문 전체 이름)까지 펼친 조각. */
  const [expanded, setExpanded] = useState<Set<string>>(() => new Set());
  const toggleExpanded = (head: string) =>
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(head)) next.delete(head);
      else next.add(head);
      return next;
    });

  return (
    <article className={`flex flex-col overflow-hidden rounded border bg-white ${t.table}`}>
      <h3
        className={`flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5 px-3 py-2 ${
          hierarchy ? 'border-b border-slate-300 bg-slate-200' : t.groupHead
        }`}
      >
        <span className="flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <span className={hierarchy ? 'font-semibold text-slate-900' : t.groupTitle} style={{ fontSize: (hierarchy ? 14 : 15) * textScale, lineHeight: `${24 * textScale}px` }}>{group.title}</span>
          {hierarchy && GROUP_NOTES[group.title] && (
            <span className="font-normal leading-[1.4] text-slate-500" style={{ fontSize: 10 * textScale }}>{GROUP_NOTES[group.title]}</span>
          )}
        </span>
        <span className={`font-medium ${hierarchy ? 'text-slate-500' : t.groupMeta}`} style={{ fontSize: (hierarchy ? 11 : 12) * textScale }}>
          {count} · {group.chunks.length}조각
        </span>
      </h3>
      <div className={`flex flex-1 flex-col divide-y ${t.rowDivide}`}>
        {group.chunks.map((chunk) => {
          const full = expanded.has(chunk.title);
          return (
          <div
            key={chunk.title}
            className="grid last:flex-1"
            style={{ gridTemplateColumns: chunkColumns }}
          >
            <div
              style={{ fontSize: (hierarchy ? 13 : 13.5) * textScale, lineHeight: `${20 * textScale}px` }}
              className={`cursor-pointer select-none border-r px-2 py-2 hover:!bg-slate-300 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-cyan-700 ${
                hierarchy ? 'border-slate-200 bg-slate-50 font-medium text-slate-600' : t.label
              } ${full ? '!bg-cyan-100 hover:!bg-cyan-200' : ''}`}
              role="button"
              tabIndex={0}
              aria-pressed={full}
              title={full ? '눌러서 짧은 이름으로' : '눌러서 뜻 대신 영문 전체 이름 보기'}
              onClick={() => toggleExpanded(chunk.title)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  toggleExpanded(chunk.title);
                }
              }}
            >
              {chunk.title}
              {showNote && CHUNK_NOTES[`${group.title}/${chunk.title}`] && (
                <span className="mt-0.5 block font-normal leading-[1.4] text-slate-500" style={{ fontSize: 10 * textScale }}>
                  {CHUNK_NOTES[`${group.title}/${chunk.title}`]}
                </span>
              )}
            </div>
            <div className="min-w-0">
                <ul className={`divide-y ${t.rowLine}`} style={{ fontSize: (hierarchy ? 12.5 : 13) * textScale, lineHeight: `${20 * textScale}px` }}>
                  {byImportance(chunk.lines, (line) => line.head).map((line, index) => {
                    /** 펼친 조각에서는 뜻 자리에 "(Business Strategy: 경영전략)" 같은 괄호 풀이가 대신 들어간다. */
                    const tail = full ? splitTail(line.topic) : '';
                    const importance = importanceOf(line.head);
                    return (
                      <li
                        key={line.head}
                        className={`grid gap-x-2.5 px-2.5 py-1.5 ${t.zebra[index % 2]}`}
                        style={{ gridTemplateColumns: keywordColumns }}
                      >
                        <span>
                          <span className={hierarchy ? 'font-bold text-slate-800' : t.kw}>{line.head}</span>
                          {importance && (
                            <span className={`ml-1 whitespace-nowrap font-normal ${IMPORTANCE_TONE[importance]}`} style={{ fontSize: 10 * textScale }}>({importance})</span>
                          )}
                        </span>
                        <span className={hierarchy ? 'text-slate-600' : t.def}>
                          {tail || level3Definition(line)}
                          {detail && !tail && line.why && (
                            <span className="mt-0.5 block leading-[1.45] text-slate-500" style={{ fontSize: 11 * textScale }}>
                              <span className="font-semibold text-slate-600">필요성</span> {line.why}
                            </span>
                          )}
                          {detail && !tail && line.related && (
                            <span className="mt-0.5 flex flex-wrap items-center gap-1">
                              <span className="font-semibold text-slate-600" style={{ fontSize: 11 * textScale }}>관련</span>
                              {line.related.split(',').map((tag) => tag.trim()).filter(Boolean).map((tag) => (
                                <span
                                  key={tag}
                                  className="rounded-full bg-slate-100 px-1.5 py-0.5 text-slate-600"
                                  style={{ fontSize: 11 * textScale, lineHeight: 1.4 }}
                                >
                                  {tag}
                                </span>
                              ))}
                            </span>
                          )}
                        </span>
                      </li>
                    );
                  })}
                </ul>
            </div>
          </div>
          );
        })}
      </div>
    </article>
  );
}

function RoadmapGroup({
  group, index, quizLocation, onQuizPick, allow,
}: {
  group: SkimPieceGroup;
  index: number;
  quizLocation: Record<string, SlotKey> | null;
  onQuizPick: (id: string) => void;
  allow?: KeywordFilter;
}) {
  const [picked, setPicked] = useState<{ chunkTitle: string; head: string; topic: string; definition: string } | null>(null);
  useEffect(() => {
    if (!picked) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setPicked(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [picked]);

  return (
    <RoadmapCard
      heading="h3"
      tone={roadmapTones[index % roadmapTones.length]}
      title={`${String.fromCharCode(0x2460 + index)} ${group.title}`}
      lead={GROUP_NOTES[group.title]}
    >
      <ul className="space-y-1.5 px-2 py-2 text-[12px] leading-5">
        {group.chunks.map((chunk) => {
          const items = byImportance(
            linesInChunk(group.title, chunk, quizLocation).filter(({ line }) => !allow || allow(line.head)),
            ({ line }) => line.head,
          );
          if (items.length === 0) return null;
          const note = CHUNK_NOTES[`${group.title}/${chunk.title}`];
          return (
            <li key={chunk.title} className="overflow-hidden rounded-md border border-slate-200 bg-slate-50">
              <h4 className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 border-b border-slate-200 bg-white px-2 py-1 leading-5">
                <span className="font-bold text-slate-800">{chunk.title}</span>
                {note && <span className="text-[11px] font-normal text-slate-500">{note}</span>}
              </h4>
              <ul className="space-y-0.5 px-2 py-1">
                {items.map(({ kw, line, misplaced }) => {
                  const importance = importanceOf(line.head);
                  const tail = splitTail(line.topic);
                  return (
                    <li key={kw.id} className="text-[12px] leading-5">
                      <button
                        type="button"
                        onClick={() => misplaced ? onQuizPick(kw.id) : setPicked({ chunkTitle: chunk.title, head: line.head, topic: line.topic, definition: level3Definition(line) })}
                        className={`max-w-full rounded-sm text-left hover:underline focus-visible:outline-cyan-700 ${
                          misplaced ? 'font-bold text-red-600 hover:bg-red-50' : 'font-medium text-slate-700 hover:bg-cyan-50 hover:text-cyan-800'
                        }`}
                      >
                        {line.head}
                        {tail && <span className="ml-1 font-normal text-slate-500">{tail}</span>}
                      </button>
                      {importance && (
                        <span className={`ml-1 whitespace-nowrap font-normal ${IMPORTANCE_TONE[importance]}`}>({importance})</span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </li>
          );
        })}
      </ul>
      {picked && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4"
          onClick={() => setPicked(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${picked.head} 설명`}
            className="w-full max-w-md rounded-lg border border-slate-300 bg-white p-4 shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[12px] text-slate-500">
                  {group.title} · {picked.chunkTitle}
                </p>
                <h4 className="mt-0.5 text-[17px] font-bold text-slate-900">
                  {picked.head}
                  {splitTail(picked.topic) && <span className="ml-1.5 text-[13px] font-normal text-slate-600">{splitTail(picked.topic)}</span>}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setPicked(null)}
                aria-label="닫기"
                className="rounded px-2 py-0.5 text-[18px] leading-none text-slate-500 hover:bg-slate-100"
              >
                ×
              </button>
            </div>
            <p className="mt-3 text-[14px] leading-6 text-slate-700">{picked.definition}</p>
          </div>
        </div>
      )}
    </RoadmapCard>
  );
}

/** 3레벨은 키워드 제목, 관련 칩, 설명, 필요성을 카드형으로 보여 준다. */
function Level3Group({ group, textScale }: { group: SkimPieceGroup; textScale: number }) {
  const count = countLines(group.chunks);
  const titleOf = (line: SkimLine) => {
    const tail = splitTail(line.topic);
    return tail ? `${line.head} ${tail}` : line.head;
  };

  return (
    <article className="flex flex-col overflow-hidden rounded border border-slate-300 bg-white">
      <h3 className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5 border-b border-slate-300 bg-slate-200 px-3 py-2">
        <span className="flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <span className="font-semibold text-slate-900" style={{ fontSize: 15 * textScale, lineHeight: `${24 * textScale}px` }}>{group.title}</span>
          {GROUP_NOTES[group.title] && (
            <span className="font-normal leading-[1.45] text-slate-600" style={{ fontSize: 12.5 * textScale }}>{GROUP_NOTES[group.title]}</span>
          )}
        </span>
        <span className="font-medium text-slate-500" style={{ fontSize: 11 * textScale }}>
          {count} · {group.chunks.length}조각
        </span>
      </h3>
      <div className="flex flex-col divide-y divide-slate-200">
        {group.chunks.map((chunk) => (
          <section key={chunk.title}>
            <div className="border-b border-slate-100 bg-slate-50 px-3 py-1.5">
              <p className="flex flex-wrap items-baseline gap-x-1.5 leading-[1.45]">
                <span className="font-semibold text-slate-800" style={{ fontSize: 14 * textScale }}>{chunk.title}</span>
                {CHUNK_NOTES[`${group.title}/${chunk.title}`] && (
                  <span className="font-normal text-slate-600" style={{ fontSize: 13 * textScale }}>
                    : {CHUNK_NOTES[`${group.title}/${chunk.title}`]}
                  </span>
                )}
              </p>
            </div>
            <ul className="divide-y divide-slate-200">
              {byImportance(chunk.lines, (line) => line.head).map((line) => {
                const importance = importanceOf(line.head);
                const relatedTags = line.related.split(',').map((tag) => tag.trim()).filter(Boolean);
                return (
                  <li key={line.head} className="px-3 py-2.5">
                    <p className="flex flex-wrap items-center gap-x-1.5 gap-y-1 font-bold text-slate-900" style={{ fontSize: 14 * textScale }}>
                      <span>
                        {titleOf(line)}
                        {importance && (
                          <span className={`ml-1 whitespace-nowrap font-normal ${IMPORTANCE_TONE[importance]}`} style={{ fontSize: 10 * textScale }}>
                            ({importance})
                          </span>
                        )}
                      </span>
                      {relatedTags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-slate-100 px-1.5 py-0.5 font-normal text-slate-600"
                          style={{ fontSize: 11 * textScale, lineHeight: 1.4 }}
                        >
                          ({tag})
                        </span>
                      ))}
                    </p>
                    <div className="mt-1 flex gap-1.5">
                      <span className="shrink-0 font-semibold text-slate-400" style={{ fontSize: 12.5 * textScale, lineHeight: 1.45 }} aria-hidden>
                        →
                      </span>
                      <p className="min-w-0 leading-[1.45] text-slate-700" style={{ fontSize: 12.5 * textScale }}>
                        {level3Definition(line)}
                      </p>
                    </div>
                    {line.why && (
                      <p className="mt-1.5 flex gap-3 pl-[1.15rem] leading-[1.45] text-slate-500" style={{ fontSize: 11.5 * textScale }}>
                        <span className="shrink-0 font-semibold text-slate-600">필요성:</span>
                        <span>{line.why}</span>
                      </p>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </article>
  );
}


export function SkimPiecesView({ variant = 'base' }: { variant?: PiecesVariant }) {
  const [level, setLevel] = useState<Level>(1);
  const [fontPercent, setFontPercent] = useState(100);
  const [level1Columns, setLevel1Columns] = useState<Level1Columns>(3);
  const textScale = level >= 2 ? fontPercent / 100 : 1;
  const t = THEMES.base;
  const notes = variant === 'notes';
  const widths = AUTO_WIDTHS;
  const [quizSetup, setQuizSetup] = useState(false);
  const [quizLocation, setQuizLocation] = useState<Record<string, SlotKey> | null>(null);
  const [quizStartedAt, setQuizStartedAt] = useState<Date | null>(null);
  const [quizElapsed, setQuizElapsed] = useState(0);
  const [quizPick, setQuizPick] = useState<{ id: string; choices: SlotKey[] } | null>(null);
  const [quizDoneMsg, setQuizDoneMsg] = useState<string | null>(null);
  const [quizPart, setQuizPart] = useState<QuizPartChoice>(null);
  const [quizMoveChoice, setQuizMoveChoice] = useState<QuizMoveChoice>('half');
  const quizTargetRef = useRef(0);
  const [level3Quiz, setLevel3Quiz] = useState<{
    mode: Level3QuizMode;
    questions: Level3Question[];
    index: number;
    /** 처음 고른 보기가 오답이면 그 보기. 정답을 다시 누를 때까지 남는다. */
    wrongId: string | null;
    correct: number;
    startedAt: Date;
  } | null>(null);
  const [gtpOpen, setGtpOpen] = useState<'os' | 'ds' | 'algo' | 'ca' | 'ai' | 'data' | 'sec' | 'net' | 'svc' | 'pm' | 'st' | null>(null);

  const [importance, setImportance] = useState<Importance[]>(() => [...IMPORTANCE_LEVELS]);
  const allow = useMemo<KeywordFilter | undefined>(() => {
    if (importance.length === IMPORTANCE_LEVELS.length) return undefined;
    const chosen = new Set(importance);
    return (head) => {
      const value = importanceOf(head);
      return !!value && chosen.has(value);
    };
  }, [importance]);
  const shownParts = useMemo(() => (allow ? filterParts(allow, quizLocation) : study3SkimPieces), [allow, quizLocation]);

  const quizPool = quizPoolSize(quizPart, allow);
  const quizMoveOptions = useMemo(() => quizMoveChoices(quizPool), [quizPool]);

  const misplacedLeft = useMemo(
    () => (quizLocation ? countMisplaced(quizLocation) : 0),
    [quizLocation],
  );

  useEffect(() => {
    try {
      const saved = Number(localStorage.getItem(FONT_KEY));
      if (saved >= MIN_FONT && saved <= MAX_FONT && saved % FONT_STEP === 0) setFontPercent(saved);
    } catch {
      /* 저장소를 사용할 수 없으면 기본 크기로 둔다. */
    }
    try {
      const part = localStorage.getItem(QUIZ_PART_KEY);
      const nextPart = part && PART_SUBJECT[part] ? part : null;
      setQuizPart(nextPart);
      setQuizMoveChoice(parseQuizMoveChoice(localStorage.getItem(QUIZ_MOVE_KEY), quizPoolSize(nextPart)));
    } catch {
      /* 무시 */
    }
    try {
      const saved = JSON.parse(localStorage.getItem(IMPORTANCE_KEY) ?? 'null') as unknown;
      const next = readImportance(saved);
      if (next) setImportance(next);
    } catch {
      /* 무시 */
    }
    try {
      const saved = Number(localStorage.getItem(LEVEL1_COLUMNS_KEY));
      if (saved === 1 || saved === 2 || saved === 3) setLevel1Columns(saved);
    } catch {
      /* 무시 */
    }
  }, []);

  const changeLevel1Columns = (next: Level1Columns) => {
    setLevel1Columns(next);
    try {
      localStorage.setItem(LEVEL1_COLUMNS_KEY, String(next));
    } catch {
      /* 저장하지 못해도 현재 화면에 적용한다. */
    }
  };

  const toggleImportance = (value: Importance) => {
    const next = IMPORTANCE_LEVELS.filter((item) => (item === value ? !importance.includes(item) : importance.includes(item)));
    setImportance(next);
    try {
      localStorage.setItem(IMPORTANCE_KEY, JSON.stringify(next));
    } catch {
      /* 무시 */
    }
  };

  useEffect(() => {
    if (quizMoveChoice !== 'half' && !quizMoveOptions.includes(quizMoveChoice)) {
      setQuizMoveChoice('half');
      try {
        localStorage.setItem(QUIZ_MOVE_KEY, 'half');
      } catch {
        /* 무시 */
      }
    }
  }, [quizMoveChoice, quizMoveOptions]);

  useEffect(() => {
    if (!quizStartedAt || !quizLocation || misplacedLeft === 0) return;
    const tick = window.setInterval(() => {
      setQuizElapsed(Math.floor((Date.now() - quizStartedAt.getTime()) / 1000));
    }, 500);
    return () => window.clearInterval(tick);
  }, [quizStartedAt, quizLocation, misplacedLeft]);

  const changeFont = (next: number) => {
    const percent = clamp(next, MIN_FONT, MAX_FONT);
    setFontPercent(percent);
    try {
      localStorage.setItem(FONT_KEY, String(percent));
    } catch {
      /* 저장하지 못해도 현재 화면에 적용한다. */
    }
  };

  const changeQuizPart = (next: QuizPartChoice) => {
    setQuizPart(next);
    try {
      if (next) localStorage.setItem(QUIZ_PART_KEY, next);
      else localStorage.removeItem(QUIZ_PART_KEY);
    } catch {
      /* 무시 */
    }
  };

  const changeQuizMove = (next: QuizMoveChoice) => {
    setQuizMoveChoice(next);
    try {
      localStorage.setItem(QUIZ_MOVE_KEY, String(next));
    } catch {
      /* 무시 */
    }
  };

  const startQuiz = () => {
    const moveCount = resolveMoveCount(quizMoveChoice, quizPool);
    const { location, misplaced } = createRandomPlacement(moveCount, quizPart, allow);
    if (misplaced === 0) {
      setQuizDoneMsg('이 대분류에는 섞을 키워드가 없습니다.');
      return;
    }
    const started = new Date();
    setLevel(1);
    setQuizLocation(location);
    setQuizStartedAt(started);
    setQuizElapsed(0);
    setQuizPick(null);
    quizTargetRef.current = misplaced;
    const scope = quizPart ? PART_SUBJECT[quizPart] ?? quizPart : '전체';
    setQuizDoneMsg(`${scope} · 빨간 키워드 ${misplaced}개를 제자리로 옮기세요.`);
  };

  const finishQuizIfDone = (nextLocation: Record<string, SlotKey>, started: Date) => {
    if (countMisplaced(nextLocation) > 0) return;
    const ended = new Date();
    const elapsedSec = Math.max(1, Math.floor((ended.getTime() - started.getTime()) / 1000));
    const stat = {
      date: formatDate(ended),
      startTime: formatClock(started),
      endTime: formatClock(ended),
      elapsedSec,
      misplaced: quizTargetRef.current || resolveMoveCount(quizMoveChoice, quizPool),
      total: quizPool || QUIZ_TOTAL,
    };
    setQuizLocation(null);
    setQuizStartedAt(null);
    setQuizPick(null);
    setQuizElapsed(elapsedSec);
    setQuizDoneMsg(`완료! ${formatElapsed(elapsedSec)} 걸렸습니다. 저장 중…`);
    void (async () => {
      try {
        await saveQuizStat(stat);
        setQuizDoneMsg(`완료! ${formatElapsed(elapsedSec)} 걸렸습니다.`);
      } catch {
        setQuizDoneMsg(`완료! ${formatElapsed(elapsedSec)} 걸렸지만 통계 저장에 실패했습니다.`);
      }
    })();
  };

  const onQuizPick = (id: string) => {
    if (!quizLocation) return;
    const kw = findKeyword(id);
    if (!kw) return;
    setQuizPick({ id, choices: buildChoiceSlots(kw, quizLocation) });
  };

  const startLevel3Quiz = (mode: Level3QuizMode) => {
    const count = resolveMoveCount(quizMoveChoice, quizPool);
    const questions = buildLevel3Questions(mode, count, quizPart, allow, level3Definition);
    if (questions.length === 0) {
      setQuizDoneMsg('출제할 키워드가 없습니다.');
      return;
    }
    setQuizLocation(null);
    setQuizPick(null);
    setQuizDoneMsg(null);
    setQuizSetup(false);
    setLevel3Quiz({
      mode,
      questions,
      index: 0,
      wrongId: null,
      correct: 0,
      startedAt: new Date(),
    });
  };

  const answerLevel3 = (choiceId: string) => {
    setLevel3Quiz((prev) => {
      if (!prev) return prev;
      const question = prev.questions[prev.index];
      const isAnswer = choiceId === question.answerId;

      // 오답이면 그 자리에 머물고, 정답을 다시 눌러야 넘어간다.
      if (!isAnswer) {
        if (prev.wrongId) return prev;
        return { ...prev, wrongId: choiceId };
      }

      const correct = prev.correct + (prev.wrongId ? 0 : 1);
      if (prev.index + 1 >= prev.questions.length) {
        const elapsedSec = Math.max(1, Math.floor((Date.now() - prev.startedAt.getTime()) / 1000));
        const label = prev.mode === 'definition' ? '뜻 → 키워드' : '키워드 → 뜻';
        setQuizDoneMsg(`${label} 완료! ${prev.questions.length}문제 중 ${correct}개 정답 · ${formatElapsed(elapsedSec)}`);
        return null;
      }
      return { ...prev, index: prev.index + 1, wrongId: null, correct };
    });
  };

  const onQuizMove = (dest: SlotKey) => {
    if (!quizLocation || !quizPick || !quizStartedAt) return;
    const next = moveKeyword(quizLocation, quizPick.id, dest);
    setQuizLocation(next);
    setQuizPick(null);
    finishQuizIfDone(next, quizStartedAt);
  };

  return (
    <section className="break-keep [overflow-wrap:anywhere]">
      <div className="rounded border border-slate-300 bg-white px-2 py-1.5 text-[12px] text-slate-600">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <div role="radiogroup" aria-label="보기 레벨" className="flex items-center gap-1">
            {LEVEL_OPTIONS.map((option) => {
              const active = level === option.value;
              return (
                <label
                  key={option.value}
                  className="flex cursor-pointer items-center rounded px-1.5 py-0.5 font-bold"
                  style={{
                    background: active ? '#0e7490' : 'transparent',
                    color: active ? '#ffffff' : '#64748b',
                  }}
                >
                  <input
                    type="radio"
                    name="piece-level"
                    value={option.value}
                    checked={active}
                    onChange={() => {
                      setLevel(option.value);
                      setLevel3Quiz(null);
                      if (option.value === 1 || option.value === 4) {
                        setQuizLocation(null);
                        setQuizStartedAt(null);
                        setQuizPick(null);
                        setQuizDoneMsg(null);
                        setQuizSetup(false);
                        setGtpOpen(null);
                      }
                    }}
                    className="sr-only"
                  />
                  {option.label}
                </label>
              );
            })}
          </div>
          {level >= 2 && (
            <div role="group" aria-label="글자 크기" className="inline-flex touch-manipulation items-stretch divide-x divide-slate-200 rounded border border-slate-300 text-slate-700">
              <button
                type="button"
                aria-label="글자 크기 줄이기"
                disabled={fontPercent === MIN_FONT}
                onClick={() => changeFont(fontPercent - FONT_STEP)}
                className="h-8 w-8 text-base font-semibold hover:bg-cyan-50 focus-visible:outline-cyan-700 disabled:text-slate-300 sm:h-6"
              >
                −
              </button>
              <button
                type="button"
                aria-label={`글자 크기 ${fontPercent}%, 기본 크기로 재설정`}
                title="기본 크기로 재설정"
                onClick={() => changeFont(100)}
                className="w-12 font-semibold tabular-nums hover:bg-cyan-50 focus-visible:outline-cyan-700"
              >
                {fontPercent}%
              </button>
              <button
                type="button"
                aria-label="글자 크기 키우기"
                disabled={fontPercent === MAX_FONT}
                onClick={() => changeFont(fontPercent + FONT_STEP)}
                className="h-8 w-8 text-base font-semibold hover:bg-cyan-50 focus-visible:outline-cyan-700 disabled:text-slate-300 sm:h-6"
              >
                +
              </button>
            </div>
          )}
          {level === 1 && (
            <div role="radiogroup" aria-label="한 줄 상자 수" className="flex items-center gap-1">
              {([1, 2, 3] as const).map((count) => {
                const active = level1Columns === count;
                return (
                  <label
                    key={count}
                    className="flex cursor-pointer items-center rounded px-1.5 py-0.5 font-bold"
                    style={{
                      background: active ? '#0e7490' : 'transparent',
                      color: active ? '#ffffff' : '#64748b',
                    }}
                  >
                    <input
                      type="radio"
                      name="level1-columns"
                      value={count}
                      checked={active}
                      onChange={() => changeLevel1Columns(count)}
                      className="sr-only"
                    />
                    {count}개
                  </label>
                );
              })}
            </div>
          )}
          <span className="hidden h-3.5 w-px bg-slate-200 sm:block" aria-hidden />
          <div role="group" aria-label="중요도" className="flex flex-wrap items-center gap-x-2 gap-y-1">
            {IMPORTANCE_LEVELS.map((value) => (
              <label key={value} className="flex cursor-pointer items-center gap-1">
                <input
                  type="checkbox"
                  checked={importance.includes(value)}
                  disabled={!!quizLocation || !!level3Quiz}
                  onChange={() => toggleImportance(value)}
                  className="accent-cyan-700"
                />
                <span className="font-semibold text-slate-700">{value}</span>
                <span className="tabular-nums text-slate-400">{IMPORTANCE_COUNT[value]}</span>
              </label>
            ))}
          </div>
          {(level === 2 || level === 3) && (
            <>
              <button
                type="button"
                onClick={() => setQuizSetup(true)}
                disabled={!!level3Quiz}
                className="rounded border border-red-400 bg-red-50 px-1.5 py-0.5 font-bold text-red-700 hover:bg-red-100 disabled:opacity-60"
                title="대분류와 개수를 고른 뒤, 뜻이 나오면 비슷한 키워드 2개 중 하나를 고릅니다"
              >
                뜻→키워드
              </button>
              {level3Quiz && (
                <button
                  type="button"
                  onClick={() => setLevel3Quiz(null)}
                  className="rounded border border-slate-300 px-1.5 py-0.5 font-medium text-slate-600 hover:bg-slate-50"
                >
                  퀴즈 취소
                </button>
              )}
              {quizLocation && (
                <button
                  type="button"
                  onClick={() => {
                    setQuizLocation(null);
                    setQuizStartedAt(null);
                    setQuizPick(null);
                    setQuizDoneMsg(null);
                  }}
                  className="rounded border border-slate-300 px-1.5 py-0.5 font-medium text-slate-600 hover:bg-slate-50"
                >
                  퀴즈 취소
                </button>
              )}
              {quizLocation && quizStartedAt ? (
                <p className="tabular-nums font-medium text-red-600">
                  진행 {formatElapsed(quizElapsed)} · 남은 빨간 키워드 {misplacedLeft}개
                </p>
              ) : quizDoneMsg ? (
                <p className="font-medium text-cyan-800">{quizDoneMsg}</p>
              ) : null}
            </>
          )}
        </div>
      </div>

      {level !== 4 && shownParts.length === 0 && <p className="mt-3 rounded border border-slate-300 bg-white px-3 py-2 text-[13px] text-slate-600">중요도를 하나 이상 체크하면 해당 키워드가 나옵니다.</p>}

      {level === 4 ? (
        <div className="mt-3">
          <StructureDiagramView textScale={textScale} allow={allow} />
        </div>
      ) : (
      <div className={level === 1 ? 'mt-5 space-y-6' : 'mt-3 flex flex-col gap-3'}>
          {shownParts.map((part) => level === 1 ? (
            <section key={part.title}>
              <RoadmapHeading title={PART_SUBJECT[part.title] ?? part.title} lead={PART_NOTES[part.title]} />
              <div className={`${LEVEL1_GRID[level1Columns]} mt-3 rounded-lg border border-slate-200 bg-white p-2 shadow-sm sm:p-3`}>
                {part.groups.map((group, index) => (
                  <RoadmapGroup
                    key={group.title}
                    group={group}
                    index={index}
                    quizLocation={quizLocation}
                    onQuizPick={onQuizPick}
                    allow={allow}
                  />
                ))}
              </div>
            </section>
          ) : (
            <section key={part.title} className={`overflow-hidden rounded-md border ${notes ? 'border-slate-300 bg-white' : `px-3 py-3 ${t.part}`}`}>
              <div className={`flex flex-wrap items-baseline justify-between gap-2 ${notes ? 'border-b border-slate-300 bg-slate-300 px-3 py-2' : ''}`}>
                <h2 className={`flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-0.5 ${notes ? 'font-bold text-slate-900' : t.partTitle}`} style={{ fontSize: 16 * textScale, lineHeight: 1.5 }}>
                  <PartName title={part.title} muted={notes ? 'text-slate-600' : undefined} />
                  {notes && PART_NOTES[part.title] ? (
                    <span className="font-normal leading-[1.45] text-slate-600" style={{ fontSize: (level === 3 ? 12.5 : 11) * textScale }}>{PART_NOTES[part.title]}</span>
                  ) : (
                    PART_SUBTITLE[part.title] && (
                      <span className={`font-normal ${notes ? 'text-slate-600' : t.partSub}`} style={{ fontSize: 12 * textScale }}>{PART_SUBTITLE[part.title]}</span>
                    )
                  )}
                </h2>
                <span className="ml-auto flex shrink-0 items-center gap-2">
                    <span className={notes ? 'text-slate-600' : t.partMeta} style={{ fontSize: 12 * textScale }}>
                      {part.groups.reduce((sum, group) => sum + countLines(group.chunks), 0)}개 · {part.groups.length}칸
                    </span>
                    {notes && GPT_DIALOG[part.title] && (
                      <button
                        type="button"
                        onClick={() => setGtpOpen(GPT_DIALOG[part.title].id)}
                        className="rounded border border-slate-400 bg-white px-2 py-0.5 text-[12px] font-bold text-slate-800 hover:bg-slate-50"
                        title={GPT_DIALOG[part.title].title}
                      >
                        gpt
                      </button>
                    )}
                </span>
              </div>
              <div
                className={`mt-3 grid gap-2.5 ${notes ? 'px-3 pb-3' : ''}`}
                style={{ gridTemplateColumns: level === 3 ? 'minmax(0, 1fr)' : 'repeat(auto-fit, minmax(min(100%, 38rem), 1fr))' }}
              >
                {part.groups.map((group) => level === 3 ? (
                  <Level3Group key={`${level}:${group.title}`} group={group} textScale={textScale} />
                ) : (
                  <TableGroup
                    key={`${level}:${group.title}`}
                    group={group}
                    textScale={textScale}
                    variant={variant}
                    widths={widths}
                    detail={false}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
      )}

      {notes && (level === 2 || level === 3) && gtpOpen && (
        <>
          {gtpOpen === 'ds' && <GtpDataStructureDialog onClose={() => setGtpOpen(null)} />}
          {gtpOpen === 'os' && <GtpOsDialog onClose={() => setGtpOpen(null)} />}
          {gtpOpen === 'algo' && <GptAlgoDialog onClose={() => setGtpOpen(null)} />}
          {gtpOpen === 'ca' && <GptCaDialog onClose={() => setGtpOpen(null)} />}
          {gtpOpen === 'ai' && <GptAiDialog onClose={() => setGtpOpen(null)} />}
          {gtpOpen === 'data' && <GptDataDialog onClose={() => setGtpOpen(null)} />}
          {gtpOpen === 'sec' && <GptSecDialog onClose={() => setGtpOpen(null)} />}
          {gtpOpen === 'net' && <GptNetDialog onClose={() => setGtpOpen(null)} />}
          {gtpOpen === 'svc' && <GptSvcDialog onClose={() => setGtpOpen(null)} />}
          {gtpOpen === 'pm' && <GptPmDialog onClose={() => setGtpOpen(null)} />}
          {gtpOpen === 'st' && <GptStDialog onClose={() => setGtpOpen(null)} />}
        </>
      )}

      {quizSetup && !level3Quiz && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4"
          onClick={() => setQuizSetup(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="퀴즈 범위 선택"
            className="w-full max-w-md rounded-lg border border-slate-300 bg-white p-4 shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h4 className="text-[16px] font-bold text-slate-900">뜻→키워드</h4>
                <p className="mt-0.5 text-[12px] text-slate-500">대분류와 문제 수를 고른 뒤 시작합니다.</p>
              </div>
              <button
                type="button"
                onClick={() => setQuizSetup(false)}
                aria-label="닫기"
                className="rounded px-2 py-0.5 text-[18px] leading-none text-slate-500 hover:bg-slate-100"
              >
                ×
              </button>
            </div>
            <label className="mt-3 flex flex-col gap-1 text-[13px] text-slate-700">
              대분류
              <select
                value={quizPart ?? ''}
                onChange={(event) => changeQuizPart(event.target.value || null)}
                aria-label="대분류"
                className="rounded border border-slate-300 bg-white px-2 py-1.5 text-[13px] text-slate-800"
              >
                <option value="">전체({quizPoolSize(null, allow)}개)</option>
                {study3SkimPieces.map((part) => (
                  <option key={part.title} value={part.title}>
                    {PART_SUBJECT[part.title] ?? part.title}({quizPoolSize(part.title, allow)}개)
                  </option>
                ))}
              </select>
            </label>
            <label className="mt-3 flex flex-col gap-1 text-[13px] text-slate-700">
              문제 수
              <select
                value={String(quizMoveChoice)}
                onChange={(event) =>
                  changeQuizMove(event.target.value === 'half' ? 'half' : Number(event.target.value))
                }
                aria-label="문제 수"
                className="rounded border border-slate-300 bg-white px-2 py-1.5 text-[13px] text-slate-800"
              >
                {quizMoveOptions.map((option) => (
                  <option key={String(option)} value={String(option)}>
                    {quizMoveChoiceLabel(option, quizPool)}
                  </option>
                ))}
              </select>
            </label>
            <button
              type="button"
              onClick={() => startLevel3Quiz('definition')}
              className="mt-4 w-full rounded border border-red-400 bg-red-50 px-3 py-2 text-[13px] font-bold text-red-700 hover:bg-red-100"
            >
              시작
            </button>
          </div>
        </div>
      )}

      {level3Quiz && (() => {
        const question = level3Quiz.questions[level3Quiz.index];
        const missed = level3Quiz.wrongId !== null;
        return (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
            <div
              role="dialog"
              aria-modal="true"
              aria-label={level3Quiz.mode === 'definition' ? '뜻에 맞는 키워드 선택' : '키워드에 맞는 뜻 선택'}
              className="max-h-full w-full max-w-lg overflow-y-auto rounded-lg border border-slate-300 bg-white p-4 shadow-xl"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[12px] text-slate-500">
                    {level3Quiz.mode === 'definition' ? '뜻에 맞는 키워드를 고르세요' : '키워드에 맞는 뜻을 고르세요'}
                    {' · '}
                    {level3Quiz.index + 1}/{level3Quiz.questions.length}
                    {' · '}
                    정답 {level3Quiz.correct}
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-400">
                    {PART_SUBJECT[question.homePart] ?? question.homePart} → {question.homeGroup} → {question.homeChunk}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setLevel3Quiz(null)}
                  aria-label="닫기"
                  className="shrink-0 rounded px-2 py-0.5 text-[18px] leading-none text-slate-500 hover:bg-slate-100"
                >
                  ×
                </button>
              </div>
              <h4 className="mt-3 font-bold text-slate-900" style={{ fontSize: (level3Quiz.mode === 'definition' ? 15 : 18) * textScale, lineHeight: `${24 * textScale}px` }}>
                {question.prompt}
              </h4>
              <ul className="mt-3 space-y-2">
                {question.choices.map((choice, index) => {
                  const isAnswer = choice.id === question.answerId;
                  const isWrong = choice.id === level3Quiz.wrongId;
                  let style = 'border-slate-300 hover:border-cyan-600 hover:bg-cyan-50';
                  if (missed && isAnswer) style = 'border-emerald-500 bg-emerald-50';
                  else if (missed && isWrong) style = 'border-red-400 bg-red-50';
                  return (
                    <li key={choice.id}>
                      <button
                        type="button"
                        onClick={() => answerLevel3(choice.id)}
                        className={`w-full rounded border px-3 py-2.5 text-left ${style}`}
                      >
                        <span className="flex items-start gap-2.5">
                          <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-200 text-[12px] font-bold text-slate-700">
                            {index + 1}
                          </span>
                          <span className="min-w-0 break-keep text-slate-800" style={{ fontSize: 14 * textScale, lineHeight: `${24 * textScale}px` }}>{choice.text}</span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
              {missed && (
                <p className="mt-3 text-[13px] font-bold text-red-600">
                  오답입니다. 초록색 정답을 누르면 다음으로 넘어갑니다.
                </p>
              )}
            </div>
          </div>
        );
      })()}

      {quizPick && (() => {
        const picked = findKeyword(quizPick.id);
        const tail = picked ? splitTail(picked.topic) : '';
        return (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4"
          onClick={() => setQuizPick(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="키워드 위치 선택"
            className="w-full max-w-lg rounded-lg border border-slate-300 bg-white p-4 shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[12px] text-slate-500">어디로 옮길까요? (보기 2개)</p>
                <h4 className="mt-0.5 text-[17px] font-bold text-red-600">
                  {picked?.head}
                  {tail && <span className="ml-1.5 text-[12px] font-normal text-slate-600">{tail}</span>}
                </h4>
                {picked?.definition && (
                  <p className="mt-1 text-[12px] leading-5 text-slate-500">{picked.definition}</p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setQuizPick(null)}
                aria-label="닫기"
                className="shrink-0 rounded px-2 py-0.5 text-[18px] leading-none text-slate-500 hover:bg-slate-100"
              >
                ×
              </button>
            </div>
            <ul className="mt-3 space-y-2">
              {quizPick.choices.map((choice, index) => {
                const { partTitle, groupTitle, chunkTitle } = slotParts(choice);
                const partName = PART_SUBJECT[partTitle] ?? partTitle;
                return (
                  <li key={choice}>
                    <button
                      type="button"
                      onClick={() => onQuizMove(choice)}
                      className="w-full rounded border border-slate-300 px-3 py-2.5 text-left hover:border-cyan-600 hover:bg-cyan-50"
                    >
                      <span className="flex items-start gap-2.5">
                        <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-200 text-[12px] font-bold text-slate-700">
                          {index + 1}
                        </span>
                        <span className="min-w-0 break-keep text-[13px] leading-6 text-slate-800">
                          <span className="font-bold text-slate-900">{partName || '갈래'}</span>
                          <span className="mx-1.5 font-normal text-slate-400" aria-hidden>
                            →
                          </span>
                          <span className="font-semibold text-slate-800">{groupTitle}</span>
                          <span className="mx-1.5 font-normal text-slate-400" aria-hidden>
                            →
                          </span>
                          <span className="font-medium text-cyan-800">{chunkTitle}</span>
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
        );
      })()}
    </section>
  );
}
