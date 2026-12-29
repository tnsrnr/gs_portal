'use client';

import { Fragment, useEffect, useMemo, useRef, useState } from 'react';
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

/** 표 형태 한 가지. */
export type PiecesVariant = 'base' | 'notes';

type Level = 1 | 2 | 3;

const LEVEL_OPTIONS: { value: Level; label: string }[] = [
  { value: 1, label: '1레벨' },
  { value: 2, label: '2레벨' },
  { value: 3, label: '3레벨' },
];

/** 3레벨 대분류 오른쪽 gpt 버튼이 여는 흐름 설명. */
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
  kw3: string;
  sep: string;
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
    partTitle: 'text-[16px] font-bold text-slate-900',
    partSub: 'text-[12px] text-slate-500',
    partMeta: 'text-[12px] text-slate-500',
    table: 'border-slate-500',
    groupHead: 'bg-slate-700',
    groupTitle: 'text-[15px] font-bold text-white',
    groupMeta: 'text-[12px] text-slate-300',
    rowDivide: 'divide-slate-400',
    label: 'border-slate-400 bg-slate-200 text-[13.5px] font-bold text-slate-900',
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
const WIDTH_KEY = 'study3.pieces.widths';
const PER_ROW_KEY = 'study3.pieces.perRow';
const DEFAULT_PER_ROW = 3;
const QUIZ_MOVE_KEY = 'study3.pieces.quizMove';
const QUIZ_PART_KEY = 'study3.pieces.quizPart';
const IMPORTANCE_KEY = 'study3.pieces.importance';

const IMPORTANCE_TONE: Record<Importance, string> = {
  상: 'text-red-600',
  중: 'text-cyan-700',
  하: 'text-slate-400',
};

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
  level,
  variant,
  widths,
  perRow,
  quizLocation,
  onQuizPick,
  allow,
}: {
  group: SkimPieceGroup;
  level: Level;
  variant: PiecesVariant;
  widths: Widths;
  perRow: number;
  quizLocation: Record<string, SlotKey> | null;
  onQuizPick: (id: string) => void;
  allow?: KeywordFilter;
}) {
  const t = THEMES.base;
  const count = countLines(group.chunks);
  /** 설명 버전의 2·3레벨에서는 조각 이름 밑에 1레벨의 조각 설명을 작은 글씨로 붙인다. */
  const showNote = variant === 'notes' && level >= 2;
  /** 대분류보다 한 단계 가벼운 중분류 머리글. */
  const hierarchy = variant === 'notes' && level >= 2;
  const [picked, setPicked] = useState<{ chunkTitle: string; head: string; definition: string } | null>(null);
  /** 3레벨에서 조각 이름을 눌러, 그 조각 키워드를 괄호 풀이(영문 전체 이름)까지 펼친 조각. */
  const [expanded, setExpanded] = useState<Set<string>>(() => new Set());
  const toggleExpanded = (head: string) =>
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(head)) next.delete(head);
      else next.add(head);
      return next;
    });

  useEffect(() => {
    if (!picked) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setPicked(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [picked]);
  return (
    <article className={`flex flex-col overflow-hidden rounded border bg-white ${t.table}`}>
      <h3
        className={`flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5 px-3 ${level === 2 ? 'py-1.5' : 'py-2'} ${
          hierarchy ? 'border-b border-slate-300 bg-slate-200' : t.groupHead
        }`}
      >
        <span className="flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <span className={`leading-6 ${hierarchy ? 'text-[14px] font-semibold text-slate-900' : t.groupTitle}`}>{group.title}</span>
          {variant === 'notes' && level === 3 && GROUP_NOTES[group.title] && (
            <span className={`text-[10px] font-normal leading-[1.4] ${hierarchy ? 'text-slate-500' : 'text-slate-300'}`}>{GROUP_NOTES[group.title]}</span>
          )}
        </span>
        {level >= 3 && (
          <span className={`font-medium ${hierarchy ? 'text-[11px] text-slate-500' : t.groupMeta}`}>
            {count} · {group.chunks.length}조각
          </span>
        )}
      </h3>
      <div className={`flex flex-1 flex-col divide-y ${t.rowDivide}`}>
        {group.chunks.map((chunk) => {
          const full = level === 3 && expanded.has(chunk.title);
          const level2Rows = level === 2 ? linesInChunk(group.title, chunk, quizLocation).filter((row) => !allow || allow(row.line.head)) : [];
          return (
          <div
            key={chunk.title}
            className="grid last:flex-1"
            style={{ gridTemplateColumns: `${widths.label}rem minmax(0,1fr)` }}
          >
            <div
              className={`border-r px-2 leading-5 ${level === 2 ? 'py-1.5' : 'py-2'} ${
                hierarchy ? 'border-slate-200 bg-slate-50 text-[13px] font-medium text-slate-600' : t.label
              } ${
                level === 3
                  ? 'cursor-pointer select-none hover:!bg-slate-300 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-cyan-700'
                  : ''
              } ${full ? '!bg-cyan-100 hover:!bg-cyan-200' : ''}`}
              {...(level === 3
                ? {
                    role: 'button',
                    tabIndex: 0,
                    'aria-pressed': full,
                    title: full ? '눌러서 짧은 이름으로' : '눌러서 뜻 대신 영문 전체 이름 보기',
                    onClick: () => toggleExpanded(chunk.title),
                    onKeyDown: (event: React.KeyboardEvent) => {
                      if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault();
                        toggleExpanded(chunk.title);
                      }
                    },
                  }
                : {})}
            >
              {chunk.title}
              {showNote && CHUNK_NOTES[`${group.title}/${chunk.title}`] && (
                <span className={`mt-0.5 block text-[10px] font-normal leading-[1.4] ${hierarchy ? 'text-slate-500' : 'text-slate-700'}`}>
                  {CHUNK_NOTES[`${group.title}/${chunk.title}`]}
                </span>
              )}
            </div>
            <div className="min-w-0">
              {level === 2 && (
                <div className="px-2.5 py-1.5">
                  {Array.from({ length: Math.ceil(level2Rows.length / perRow) || 1 }, (_, row) => (
                    <p key={row} className={t.kw3}>
                      {level2Rows.slice(row * perRow, row * perRow + perRow).map((rowItem, index) => (
                        <Fragment key={rowItem.kw.id}>
                          {index > 0 && <span className={`mx-1.5 font-normal ${t.sep}`}>|</span>}
                          <button
                            type="button"
                            onClick={() => {
                              if (quizLocation && rowItem.misplaced) {
                                onQuizPick(rowItem.kw.id);
                                return;
                              }
                              setPicked({ chunkTitle: chunk.title, head: rowItem.line.head, definition: rowItem.line.definition });
                            }}
                            className={`cursor-pointer rounded-sm text-left focus-visible:outline focus-visible:outline-1 focus-visible:outline-cyan-700 ${
                              rowItem.misplaced
                                ? 'font-bold text-red-600 hover:bg-red-50 hover:underline'
                                : 'hover:bg-cyan-50 hover:underline hover:decoration-dotted'
                            }`}
                          >
                            {rowItem.line.head}
                          </button>
                        </Fragment>
                      ))}
                    </p>
                  ))}
                </div>
              )}
              {level >= 3 && (
                <ul className={`divide-y ${t.rowLine}`}>
                  {chunk.lines.map((line, index) => {
                    /** 펼친 조각에서는 뜻 자리에 "(Business Strategy: 경영전략)" 같은 괄호 풀이가 대신 들어간다. */
                    const tail = full ? splitTail(line.topic) : '';
                    const importance = importanceOf(line.head);
                    return (
                      <li
                        key={line.head}
                        className={`grid gap-x-2.5 px-2.5 py-1.5 leading-5 ${t.zebra[index % 2]}`}
                        style={{ gridTemplateColumns: `${widths.kw}rem minmax(0,1fr)` }}
                      >
                        <span>
                          <span className={hierarchy ? 'text-[12.5px] font-bold text-slate-800' : t.kw}>{line.head}</span>
                          {importance && (
                            <span className={`ml-1 whitespace-nowrap text-[10px] font-normal ${IMPORTANCE_TONE[importance]}`}>({importance})</span>
                          )}
                        </span>
                        <span className={hierarchy ? 'text-[12.5px] text-slate-600' : t.def}>{tail || line.definition}</span>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </div>
          );
        })}
      </div>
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
                <h4 className="mt-0.5 text-[17px] font-bold text-slate-900">{picked.head}</h4>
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
    </article>
  );
}

export function SkimPiecesView({ variant = 'base' }: { variant?: PiecesVariant }) {
  const [level, setLevel] = useState<Level>(3);
  /** null이면 자동(내용에 맞춘 최적값). */
  const [manual, setManual] = useState<Widths | null>(null);
  const t = THEMES.base;
  const notes = variant === 'notes';
  const widths = manual ?? AUTO_WIDTHS;
  /** 2레벨에서 한 줄에 놓을 키워드 수(넘으면 줄바꿈). */
  const [perRow, setPerRow] = useState(DEFAULT_PER_ROW);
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
      const saved = JSON.parse(localStorage.getItem(WIDTH_KEY) ?? 'null') as Widths | null;
      if (saved && typeof saved.label === 'number' && typeof saved.kw === 'number') setManual(saved);
    } catch {
      /* 저장값이 깨져 있으면 자동으로 둔다. */
    }
    try {
      const saved = Number(localStorage.getItem(PER_ROW_KEY));
      if (Number.isInteger(saved) && saved >= 1 && saved <= 10) setPerRow(saved);
    } catch {
      /* 무시 */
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
  }, []);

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

  const changePerRow = (next: number) => {
    setPerRow(next);
    try {
      localStorage.setItem(PER_ROW_KEY, String(next));
    } catch {
      /* 저장 실패는 무시한다. */
    }
  };

  const changeWidths = (next: Widths | null) => {
    setManual(next);
    try {
      if (next) localStorage.setItem(WIDTH_KEY, JSON.stringify(next));
      else localStorage.removeItem(WIDTH_KEY);
    } catch {
      /* 저장 실패는 무시한다. */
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
    setLevel(2);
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
    const questions = buildLevel3Questions(mode, count, quizPart, allow);
    if (questions.length === 0) {
      setQuizDoneMsg('출제할 키워드가 없습니다.');
      return;
    }
    setQuizLocation(null);
    setQuizPick(null);
    setQuizDoneMsg(null);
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
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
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
                    }}
                    className="sr-only"
                  />
                  {option.label}
                </label>
              );
            })}
          </div>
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
        </div>

        <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
          {level >= 2 && (
            <>
              <label className="flex items-center gap-1.5">
                조각 폭
                <input
                  type="range"
                  min={4}
                  max={12}
                  step={0.5}
                  value={widths.label}
                  onChange={(event) => changeWidths({ ...widths, label: Number(event.target.value) })}
                  className="w-20 accent-cyan-700"
                />
                <span className="w-8 tabular-nums">{widths.label}</span>
              </label>
              {level === 2 && (
                <label className="flex items-center gap-1.5">
                  한 줄
                  <input
                    type="range"
                    min={1}
                    max={10}
                    step={1}
                    value={perRow}
                    onChange={(event) => changePerRow(Number(event.target.value))}
                    className="w-20 accent-cyan-700"
                  />
                  <span className="w-6 tabular-nums">{perRow}</span>
                </label>
              )}
              {level >= 3 && (
                <label className="flex items-center gap-1.5">
                  키워드 폭
                  <input
                    type="range"
                    min={4}
                    max={18}
                    step={0.5}
                    value={widths.kw}
                    onChange={(event) => changeWidths({ ...widths, kw: Number(event.target.value) })}
                    className="w-20 accent-cyan-700"
                  />
                  <span className="w-8 tabular-nums">{widths.kw}</span>
                </label>
              )}
              <button
                type="button"
                onClick={() => changeWidths(null)}
                className="rounded border px-1.5 py-0.5 font-medium"
                style={{
                  borderColor: manual ? '#cbd5e1' : '#0e7490',
                  background: manual ? '#ffffff' : '#0e7490',
                  color: manual ? '#475569' : '#ffffff',
                }}
              >
                자동
              </button>
            </>
          )}
          <label className="flex items-center gap-1">
            <select
              value={quizPart ?? ''}
              disabled={!!quizLocation || !!level3Quiz}
              onChange={(event) => changeQuizPart(event.target.value || null)}
              aria-label="대분류"
              className="max-w-[11rem] rounded border border-slate-300 bg-white px-1 py-0.5 text-[12px] text-slate-700 disabled:opacity-60"
            >
              <option value="">전체({quizPoolSize(null, allow)}개)</option>
              {study3SkimPieces.map((part) => (
                <option key={part.title} value={part.title}>
                  {PART_SUBJECT[part.title] ?? part.title}({quizPoolSize(part.title, allow)}개)
                </option>
              ))}
            </select>
          </label>
          <label className="flex items-center gap-1">
            <select
              value={String(quizMoveChoice)}
              disabled={!!quizLocation || !!level3Quiz}
              onChange={(event) =>
                changeQuizMove(event.target.value === 'half' ? 'half' : Number(event.target.value))
              }
              aria-label="랜덤 개수"
              className="rounded border border-slate-300 bg-white px-1 py-0.5 text-[12px] text-slate-700 disabled:opacity-60"
            >
              {quizMoveOptions.map((option) => (
                <option key={String(option)} value={String(option)}>
                  {quizMoveChoiceLabel(option, quizPool)}
                </option>
              ))}
            </select>
          </label>
          {level === 3 ? (
            <>
              <button
                type="button"
                onClick={() => startLevel3Quiz('definition')}
                disabled={!!level3Quiz}
                className="rounded border border-red-400 bg-red-50 px-1.5 py-0.5 font-bold text-red-700 hover:bg-red-100 disabled:opacity-60"
                title="뜻이 나오면 비슷한 키워드 2개 중 하나를 고릅니다"
              >
                뜻→키워드
              </button>
              <button
                type="button"
                onClick={() => startLevel3Quiz('keyword')}
                disabled={!!level3Quiz}
                className="rounded border border-red-400 bg-red-50 px-1.5 py-0.5 font-bold text-red-700 hover:bg-red-100 disabled:opacity-60"
                title="키워드가 나오면 비슷한 뜻 2개 중 하나를 고릅니다"
              >
                키워드→뜻
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={startQuiz}
              disabled={!!quizLocation}
              className="rounded border border-red-400 bg-red-50 px-1.5 py-0.5 font-bold text-red-700 hover:bg-red-100 disabled:opacity-60"
              title={`${quizPart ? PART_SUBJECT[quizPart] ?? quizPart : '전체'} · ${quizMoveChoiceLabel(quizMoveChoice, quizPool)}`}
            >
              랜덤
            </button>
          )}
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
        </div>
      </div>

      {shownParts.length === 0 && <p className="mt-3 rounded border border-slate-300 bg-white px-3 py-2 text-[13px] text-slate-600">중요도를 하나 이상 체크하면 해당 키워드가 나옵니다.</p>}

      {level === 1 && (
        <div className="mt-3 grid gap-2.5" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 30rem), 1fr))' }}>
          {shownParts.map((part) => (
            <article key={part.title} className={`flex flex-col overflow-hidden rounded border bg-white ${t.table}`}>
              <h2 className={`px-3 py-1.5 leading-6 ${t.groupHead} ${t.groupTitle}`}>
                <PartName title={part.title} muted="text-slate-300" />
              </h2>
              {notes && PART_NOTES[part.title] && (
                <p className="border-b border-slate-300 bg-slate-50 px-3 py-1.5 text-[10px] font-normal leading-[1.4] text-slate-700">
                  {PART_NOTES[part.title]}
                </p>
              )}
              <div className={`flex flex-1 flex-col divide-y ${t.rowDivide}`}>
                {part.groups.map((group) => (
                  <div key={group.title} className={`grid last:flex-1 ${notes ? 'grid-cols-[9.5rem_minmax(0,1fr)] sm:grid-cols-[12.5rem_minmax(0,1fr)]' : 'grid-cols-[7.5rem_minmax(0,1fr)] sm:grid-cols-[9rem_minmax(0,1fr)]'}`}>
                    <div className={`border-r px-2.5 py-1.5 leading-5 ${t.label}`}>
                      {group.title}
                      {notes && GROUP_NOTES[group.title] && (
                        <span className="mt-0.5 block text-[10px] font-normal leading-[1.4] text-slate-700">
                          {GROUP_NOTES[group.title]}
                        </span>
                      )}
                    </div>
                    {notes ? (
                      <ul className={`divide-y ${t.rowLine}`}>
                        {group.chunks.map((chunk, index) => (
                          <li
                            key={chunk.title}
                            className={`grid gap-x-2.5 px-2.5 py-1.5 leading-5 ${t.zebra[index % 2]}`}
                            style={{ gridTemplateColumns: '7.5rem minmax(0,1fr)' }}
                          >
                            <span className="text-[13px] font-bold text-slate-900">{chunk.title}</span>
                            <span className="text-[12px] text-slate-600">{CHUNK_NOTES[`${group.title}/${chunk.title}`]}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="px-2.5 py-1.5 text-[13px] font-semibold leading-6 text-slate-800">
                        {group.chunks.map((chunk, index) => (
                          <Fragment key={chunk.title}>
                            {index > 0 && <span className={`mx-1.5 font-normal ${t.sep}`}>|</span>}
                            {chunk.title}
                          </Fragment>
                        ))}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      )}

      {level >= 2 && (
        <div className="mt-3 flex flex-col gap-3">
          {shownParts.map((part) => (
            <section key={part.title} className={`overflow-hidden rounded-md border ${notes && level >= 2 ? 'border-slate-300 bg-white' : `${level === 2 ? 'px-3 py-2' : 'px-3 py-3'} ${t.part}`}`}>
              <div className={`flex flex-wrap items-baseline justify-between gap-2 ${notes && level >= 2 ? 'border-b border-slate-300 bg-slate-300 px-3 py-2' : ''}`}>
                <h2 className={`flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-0.5 leading-6 ${notes && level >= 2 ? 'text-[16px] font-bold text-slate-900' : t.partTitle}`}>
                  <PartName title={part.title} muted={notes && level >= 2 ? 'text-slate-600' : undefined} />
                  {notes && level === 3 && PART_NOTES[part.title] ? (
                    <span className="text-[11px] font-normal leading-[1.4] text-slate-600">{PART_NOTES[part.title]}</span>
                  ) : (
                    level >= 3 && PART_SUBTITLE[part.title] && (
                      <span className={`font-normal ${notes && level >= 2 ? 'text-[12px] text-slate-600' : t.partSub}`}>{PART_SUBTITLE[part.title]}</span>
                    )
                  )}
                </h2>
                {level >= 3 && (
                  <span className="ml-auto flex shrink-0 items-center gap-2">
                    <span className={notes && level >= 2 ? 'text-[12px] text-slate-600' : t.partMeta}>
                      {part.groups.reduce((sum, group) => sum + countLines(group.chunks), 0)}개 · {part.groups.length}칸
                    </span>
                    {notes && level === 3 && GPT_DIALOG[part.title] && (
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
                )}
              </div>
              <div
                className={`grid ${level === 2 ? 'mt-2 gap-2' : 'mt-3 gap-2.5'} ${notes && level >= 2 ? (level === 2 ? 'px-3 pb-2' : 'px-3 pb-3') : ''}`}
                style={{ gridTemplateColumns: `repeat(auto-fit, minmax(min(100%, ${level === 2 ? (notes ? 32 : 24) : 38}rem), 1fr))` }}
              >
                {part.groups.map((group) => (
                  <TableGroup
                    key={group.title}
                    group={group}
                    level={level}
                    variant={variant}
                    widths={widths}
                    perRow={perRow}
                    quizLocation={quizLocation}
                    onQuizPick={onQuizPick}
                    allow={allow}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
      )}

      {gtpOpen === 'ds' && notes && level === 3 && <GtpDataStructureDialog onClose={() => setGtpOpen(null)} />}
      {gtpOpen === 'os' && notes && level === 3 && <GtpOsDialog onClose={() => setGtpOpen(null)} />}
      {gtpOpen === 'algo' && notes && level === 3 && <GptAlgoDialog onClose={() => setGtpOpen(null)} />}
      {gtpOpen === 'ca' && notes && level === 3 && <GptCaDialog onClose={() => setGtpOpen(null)} />}
      {gtpOpen === 'ai' && notes && level === 3 && <GptAiDialog onClose={() => setGtpOpen(null)} />}
      {gtpOpen === 'data' && notes && level === 3 && <GptDataDialog onClose={() => setGtpOpen(null)} />}
      {gtpOpen === 'sec' && notes && level === 3 && <GptSecDialog onClose={() => setGtpOpen(null)} />}
      {gtpOpen === 'net' && notes && level === 3 && <GptNetDialog onClose={() => setGtpOpen(null)} />}
      {gtpOpen === 'svc' && notes && level === 3 && <GptSvcDialog onClose={() => setGtpOpen(null)} />}
      {gtpOpen === 'pm' && notes && level === 3 && <GptPmDialog onClose={() => setGtpOpen(null)} />}
      {gtpOpen === 'st' && notes && level === 3 && <GptStDialog onClose={() => setGtpOpen(null)} />}

      {level3Quiz && (() => {
        const question = level3Quiz.questions[level3Quiz.index];
        const missed = level3Quiz.wrongId !== null;
        return (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
            <div
              role="dialog"
              aria-modal="true"
              aria-label={level3Quiz.mode === 'definition' ? '뜻에 맞는 키워드 선택' : '키워드에 맞는 뜻 선택'}
              className="w-full max-w-lg rounded-lg border border-slate-300 bg-white p-4 shadow-xl"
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
              <h4 className={`mt-3 font-bold leading-6 text-slate-900 ${level3Quiz.mode === 'definition' ? 'text-[15px]' : 'text-[18px]'}`}>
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
                          <span className="min-w-0 break-keep text-[14px] leading-6 text-slate-800">{choice.text}</span>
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
