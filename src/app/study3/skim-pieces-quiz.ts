import { study3SkimPieces, type SkimChunk } from './skim-pieces';
import type { SkimLine } from './skim';

/** 칸·조각 위치. */
export type SlotKey = string;

export type QuizKeyword = {
  id: string;
  head: string;
  topic: string;
  definition: string;
  homeGroup: string;
  homeChunk: string;
};

export type QuizStat = {
  /** YYYY-MM-DD */
  date: string;
  /** HH:mm:ss 시작 */
  startTime: string;
  /** HH:mm:ss 완료 */
  endTime: string;
  /** 초 */
  elapsedSec: number;
  misplaced: number;
  total: number;
};

export const QUIZ_STATS_KEY = 'study3.pieces.quizStats';
const MAX_STATS = 30;

export function slotKey(groupTitle: string, chunkTitle: string): SlotKey {
  return `${groupTitle}::${chunkTitle}`;
}

export function parseSlot(key: SlotKey): { groupTitle: string; chunkTitle: string } {
  const i = key.indexOf('::');
  return { groupTitle: key.slice(0, i), chunkTitle: key.slice(i + 2) };
}

export function slotLabel(key: SlotKey): string {
  const { groupTitle, chunkTitle } = parseSlot(key);
  return `${groupTitle} · ${chunkTitle}`;
}

/** 전체 키워드와 슬롯 목록을 한 번만 만든다. */
export function buildQuizCatalog() {
  const keywords: QuizKeyword[] = [];
  const slots: SlotKey[] = [];
  for (const part of study3SkimPieces) {
    for (const group of part.groups) {
      for (const chunk of group.chunks) {
        slots.push(slotKey(group.title, chunk.title));
        for (const line of chunk.lines) {
          keywords.push({
            id: `${group.title}::${chunk.title}::${line.head}`,
            head: line.head,
            topic: line.topic,
            definition: line.definition,
            homeGroup: group.title,
            homeChunk: chunk.title,
          });
        }
      }
    }
  }
  return { keywords, slots };
}

const CATALOG = buildQuizCatalog();
export const QUIZ_TOTAL = CATALOG.keywords.length;

function shuffle<T>(items: T[]): T[] {
  const next = [...items];
  for (let i = next.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [next[i], next[j]] = [next[j], next[i]];
  }
  return next;
}

/** 절반 정도를 다른 조각으로 옮긴 배치. id → 현재 슬롯 */
export function createRandomPlacement(): { location: Record<string, SlotKey>; misplaced: number } {
  const { keywords, slots } = CATALOG;
  const location: Record<string, SlotKey> = {};
  for (const kw of keywords) {
    location[kw.id] = slotKey(kw.homeGroup, kw.homeChunk);
  }
  const moveCount = Math.max(1, Math.floor(keywords.length / 2));
  const targets = shuffle(keywords).slice(0, moveCount);
  for (const kw of targets) {
    const home = slotKey(kw.homeGroup, kw.homeChunk);
    let dest = home;
    let guard = 0;
    while (dest === home && guard < 20) {
      dest = slots[Math.floor(Math.random() * slots.length)];
      guard += 1;
    }
    location[kw.id] = dest;
  }
  return { location, misplaced: targets.length };
}

export function homeSlot(kw: QuizKeyword): SlotKey {
  return slotKey(kw.homeGroup, kw.homeChunk);
}

export function isMisplaced(kw: QuizKeyword, location: Record<string, SlotKey>): boolean {
  return location[kw.id] !== homeSlot(kw);
}

export function countMisplaced(location: Record<string, SlotKey>): number {
  let n = 0;
  for (const kw of CATALOG.keywords) {
    if (isMisplaced(kw, location)) n += 1;
  }
  return n;
}

/** 해당 조각에 지금 놓인 키워드(원본 순서 유지 + 손님은 뒤에). */
export function linesInChunk(
  groupTitle: string,
  chunk: SkimChunk,
  location: Record<string, SlotKey> | null,
): { kw: QuizKeyword; line: SkimLine; misplaced: boolean }[] {
  if (!location) {
    return chunk.lines.map((line) => {
      const kw = CATALOG.keywords.find((k) => k.homeGroup === groupTitle && k.homeChunk === chunk.title && k.head === line.head)!;
      return { kw, line, misplaced: false };
    });
  }
  const here = slotKey(groupTitle, chunk.title);
  const inSlot = CATALOG.keywords.filter((kw) => location[kw.id] === here);
  const homeOrder = new Map(chunk.lines.map((line, index) => [line.head, index]));
  inSlot.sort((a, b) => {
    const aHome = a.homeGroup === groupTitle && a.homeChunk === chunk.title;
    const bHome = b.homeGroup === groupTitle && b.homeChunk === chunk.title;
    if (aHome && bHome) return (homeOrder.get(a.head) ?? 0) - (homeOrder.get(b.head) ?? 0);
    if (aHome) return -1;
    if (bHome) return 1;
    return a.head.localeCompare(b.head, 'ko');
  });
  return inSlot.map((kw) => ({
    kw,
    line: { head: kw.head, topic: kw.topic, definition: kw.definition },
    misplaced: isMisplaced(kw, location),
  }));
}

/** 정답 1 + 오답 2. */
export function buildChoiceSlots(kw: QuizKeyword, location: Record<string, SlotKey>): SlotKey[] {
  const home = homeSlot(kw);
  const others = CATALOG.slots.filter((s) => s !== home && s !== location[kw.id]);
  const wrong = shuffle(others).slice(0, 2);
  while (wrong.length < 2) {
    const filler = CATALOG.slots.find((s) => s !== home && !wrong.includes(s));
    if (!filler) break;
    wrong.push(filler);
  }
  return shuffle([home, ...wrong]);
}

export function moveKeyword(
  location: Record<string, SlotKey>,
  id: string,
  dest: SlotKey,
): Record<string, SlotKey> {
  return { ...location, [id]: dest };
}

function pad2(n: number) {
  return String(n).padStart(2, '0');
}

export function formatClock(date: Date): string {
  return `${pad2(date.getHours())}:${pad2(date.getMinutes())}:${pad2(date.getSeconds())}`;
}

export function formatDate(date: Date): string {
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
}

export function formatElapsed(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return m > 0 ? `${m}분 ${pad2(s)}초` : `${s}초`;
}

export function loadQuizStats(): QuizStat[] {
  try {
    const raw = JSON.parse(localStorage.getItem(QUIZ_STATS_KEY) ?? '[]') as QuizStat[];
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

export function saveQuizStat(stat: QuizStat): QuizStat[] {
  const next = [stat, ...loadQuizStats()].slice(0, MAX_STATS);
  try {
    localStorage.setItem(QUIZ_STATS_KEY, JSON.stringify(next));
  } catch {
    /* 저장 실패 무시 */
  }
  return next;
}

export function findKeyword(id: string): QuizKeyword | undefined {
  return CATALOG.keywords.find((kw) => kw.id === id);
}
