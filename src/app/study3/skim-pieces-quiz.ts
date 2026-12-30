import { study3SkimPieces, type SkimChunk } from './skim-pieces';
import type { SkimLine } from './skim';

/** 칸·조각 위치. */
export type SlotKey = string;

export type QuizKeyword = {
  id: string;
  head: string;
  topic: string;
  definition: string;
  why: string;
  related: string;
  homePart: string;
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

/** 예전 localStorage 키. DB로 옮긴 뒤에도 한 번 마이그레이션할 때 쓴다. */
export const QUIZ_STATS_KEY = 'study3.pieces.quizStats';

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
  const groupToPart: Record<string, string> = {};
  for (const part of study3SkimPieces) {
    for (const group of part.groups) {
      groupToPart[group.title] = part.title;
      for (const chunk of group.chunks) {
        slots.push(slotKey(group.title, chunk.title));
        for (const line of chunk.lines) {
          keywords.push({
            id: `${group.title}::${chunk.title}::${line.head}`,
            head: line.head,
            topic: line.topic,
            definition: line.definition,
            why: line.why,
            related: line.related,
            homePart: part.title,
            homeGroup: group.title,
            homeChunk: chunk.title,
          });
        }
      }
    }
  }
  return { keywords, slots, groupToPart };
}

const CATALOG = buildQuizCatalog();
export const QUIZ_TOTAL = CATALOG.keywords.length;

/** 슬롯의 갈래(대분류)·칸·조각. */
export function slotParts(key: SlotKey): { partTitle: string; groupTitle: string; chunkTitle: string } {
  const { groupTitle, chunkTitle } = parseSlot(key);
  return { partTitle: CATALOG.groupToPart[groupTitle] ?? '', groupTitle, chunkTitle };
}

function shuffle<T>(items: T[]): T[] {
  const next = [...items];
  for (let i = next.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [next[i], next[j]] = [next[j], next[i]];
  }
  return next;
}

/** 랜덤으로 옮길 개수. 'half'면 전체의 절반. */
export type QuizMoveChoice = 'half' | number;

/** 선택지: 절반 + 100개 단위. 풀이 100 미만이면 전체 개수도 넣는다. */
export function quizMoveChoices(total = QUIZ_TOTAL): QuizMoveChoice[] {
  const choices: QuizMoveChoice[] = ['half'];
  for (let n = 100; n <= total; n += 100) choices.push(n);
  if (total > 0 && total < 100) choices.push(total);
  return choices;
}

export function resolveMoveCount(choice: QuizMoveChoice, total = QUIZ_TOTAL): number {
  if (choice === 'half') return Math.max(1, Math.floor(total / 2));
  return Math.min(total, Math.max(1, choice));
}

export function quizMoveChoiceLabel(choice: QuizMoveChoice, total = QUIZ_TOTAL): string {
  if (choice === 'half') return `절반(${Math.floor(total / 2)}개)`;
  if (choice === total && total < 100) return `전체(${total}개)`;
  return `${choice}개`;
}

/** 대분류(갈래)별 키워드 수. partTitle이 null이면 전체. */
export function quizPoolSize(partTitle: string | null = null, allow?: KeywordFilter): number {
  if (!partTitle && !allow) return QUIZ_TOTAL;
  return CATALOG.keywords.filter((kw) => (!partTitle || kw.homePart === partTitle) && (!allow || allow(kw.head))).length;
}

/** 중요도 필터처럼 키워드 이름으로 보일지 정한다. */
export type KeywordFilter = (head: string) => boolean;

/** 지정한 개수만큼 다른 조각으로 옮긴 배치. partTitle이 있으면 그 대분류 안에서만. */
export function createRandomPlacement(
  moveCount: number,
  partTitle: string | null = null,
  allow?: KeywordFilter,
): { location: Record<string, SlotKey>; misplaced: number } {
  const { keywords, slots } = CATALOG;
  const pool = partTitle || allow
    ? keywords.filter((kw) => (!partTitle || kw.homePart === partTitle) && (!allow || allow(kw.head)))
    : keywords;
  const poolSlots = partTitle || allow
    ? Array.from(new Set(pool.map((kw) => slotKey(kw.homeGroup, kw.homeChunk))))
    : slots;
  const location: Record<string, SlotKey> = {};
  for (const kw of keywords) {
    location[kw.id] = slotKey(kw.homeGroup, kw.homeChunk);
  }
  if (pool.length === 0 || poolSlots.length === 0) return { location, misplaced: 0 };
  const count = Math.min(pool.length, Math.max(1, Math.floor(moveCount)));
  const targets = shuffle(pool).slice(0, count);
  for (const kw of targets) {
    const home = slotKey(kw.homeGroup, kw.homeChunk);
    let dest = home;
    let guard = 0;
    while (dest === home && guard < 40) {
      dest = poolSlots[Math.floor(Math.random() * poolSlots.length)];
      guard += 1;
    }
    if (dest !== home) location[kw.id] = dest;
  }
  return { location, misplaced: targets.filter((kw) => location[kw.id] !== slotKey(kw.homeGroup, kw.homeChunk)).length };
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
    line: { head: kw.head, topic: kw.topic, definition: kw.definition, why: kw.why, related: kw.related },
    misplaced: isMisplaced(kw, location),
  }));
}

/** 오답 후보가 정답과 얼마나 가까운지. 클수록 그럴듯하다. */
function plausibilityScore(kw: QuizKeyword, slot: SlotKey): number {
  const { partTitle, groupTitle, chunkTitle } = slotParts(slot);
  let score = 0;
  if (groupTitle === kw.homeGroup) score += 100;
  else if (partTitle === kw.homePart) score += 40;
  // 같은 칸의 다른 조각이면 가장 그럴듯. 같은 갈래의 다른 칸이면 그다음.
  if (groupTitle === kw.homeGroup && chunkTitle !== kw.homeChunk) score += 20;
  return score;
}

/** 정답 1 + 그럴듯한 오답 1. 보기 2개. */
export function buildChoiceSlots(kw: QuizKeyword, location: Record<string, SlotKey>): SlotKey[] {
  const home = homeSlot(kw);
  const current = location[kw.id];
  const others = CATALOG.slots.filter((s) => s !== home && s !== current);
  if (others.length === 0) return [home];

  // 점수 높은 순으로 두고, 동점이면 섞는다. 상위 후보 중에서 하나 고른다.
  const ranked = [...others].sort((a, b) => {
    const diff = plausibilityScore(kw, b) - plausibilityScore(kw, a);
    return diff !== 0 ? diff : Math.random() - 0.5;
  });
  const bestScore = plausibilityScore(kw, ranked[0]);
  const top = ranked.filter((s) => plausibilityScore(kw, s) >= bestScore - 20);
  const wrong = shuffle(top.length > 0 ? top : ranked).slice(0, 1);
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

type QuizSessionRow = {
  study_date: string;
  start_time: string;
  end_time: string;
  study_duration: number;
  misplaced: number;
  total: number;
};

function rowToStat(row: QuizSessionRow): QuizStat {
  return {
    date: String(row.study_date).slice(0, 10),
    startTime: row.start_time,
    endTime: row.end_time,
    elapsedSec: row.study_duration,
    misplaced: row.misplaced,
    total: row.total,
  };
}

/** DB에 쌓인 랜덤 퀴즈 기록을 가져온다. */
export async function fetchQuizStats(limit = 30): Promise<QuizStat[]> {
  const response = await fetch(`/api/pieces-quiz-sessions?limit=${limit}`);
  const result = await response.json();
  if (!result.success || !Array.isArray(result.data)) return [];
  return result.data.map(rowToStat);
}

/** 퀴즈 완료분을 DB에 저장하고, 최신 목록을 다시 받아 온다. */
export async function saveQuizStat(stat: QuizStat): Promise<QuizStat[]> {
  const response = await fetch('/api/pieces-quiz-sessions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      study_duration: stat.elapsedSec,
      study_date: stat.date,
      start_time: stat.startTime,
      end_time: stat.endTime,
      misplaced: stat.misplaced,
      total: stat.total,
    }),
  });
  const result = await response.json();
  if (!result.success) throw new Error(result.error || '퀴즈 통계 저장 실패');
  return fetchQuizStats();
}

/** 예전에 localStorage에만 있던 기록을 DB로 한 번 옮긴다. */
export async function migrateLocalQuizStats(): Promise<QuizStat[] | null> {
  try {
    const raw = JSON.parse(localStorage.getItem(QUIZ_STATS_KEY) ?? '[]') as QuizStat[];
    if (!Array.isArray(raw) || raw.length === 0) return null;
    for (const stat of [...raw].reverse()) {
      await fetch('/api/pieces-quiz-sessions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          study_duration: stat.elapsedSec,
          study_date: stat.date,
          start_time: stat.startTime,
          end_time: stat.endTime,
          misplaced: stat.misplaced,
          total: stat.total,
        }),
      });
    }
    localStorage.removeItem(QUIZ_STATS_KEY);
    return fetchQuizStats();
  } catch {
    return null;
  }
}

export function findKeyword(id: string): QuizKeyword | undefined {
  return CATALOG.keywords.find((kw) => kw.id === id);
}

/** 2레벨 랜덤: 뜻을 보고 키워드를 고르거나, 키워드를 보고 뜻을 고른다. */
export type Level3QuizMode = 'definition' | 'keyword';

export type Level3Question = {
  id: string;
  mode: Level3QuizMode;
  prompt: string;
  choices: { id: string; text: string }[];
  answerId: string;
  homePart: string;
  homeGroup: string;
  homeChunk: string;
};

function compactText(value: string) {
  return value.toLowerCase().replace(/[^0-9a-z가-힣]/g, '');
}

function bigrams(value: string) {
  const text = compactText(value);
  const grams = new Set<string>();
  if (text.length < 2) {
    if (text) grams.add(text);
    return grams;
  }
  for (let i = 0; i < text.length - 1; i += 1) grams.add(text.slice(i, i + 2));
  return grams;
}

function textSimilarity(a: string, b: string) {
  const left = bigrams(a);
  const right = bigrams(b);
  if (left.size === 0 || right.size === 0) return 0;
  let shared = 0;
  left.forEach((gram) => {
    if (right.has(gram)) shared += 1;
  });
  return (2 * shared) / (left.size + right.size);
}

/** 같은 조각·칸·대분류에 있고, 이름과 뜻이 닮을수록 높다. */
function distractorScore(answer: QuizKeyword, candidate: QuizKeyword) {
  let score = 0;
  if (candidate.homeChunk === answer.homeChunk && candidate.homeGroup === answer.homeGroup) score += 1000;
  else if (candidate.homeGroup === answer.homeGroup) score += 600;
  else if (candidate.homePart === answer.homePart) score += 250;
  score += textSimilarity(answer.head, candidate.head) * 120;
  score += textSimilarity(answer.definition, candidate.definition) * 80;
  score += textSimilarity(answer.topic, candidate.topic) * 40;
  return score;
}

function pickDistractor(answer: QuizKeyword, mode: Level3QuizMode): QuizKeyword | null {
  const answerText = mode === 'definition' ? compactText(answer.head) : compactText(answer.definition);
  const candidates = CATALOG.keywords.filter((kw) => {
    if (kw.id === answer.id) return false;
    const text = mode === 'definition' ? compactText(kw.head) : compactText(kw.definition);
    if (!text || text === answerText) return false;
    if (compactText(kw.head) === compactText(answer.head)) return false;
    if (compactText(kw.definition) === compactText(answer.definition)) return false;
    return true;
  });
  if (candidates.length === 0) return null;
  const ranked = candidates
    .map((kw) => ({ kw, score: distractorScore(answer, kw) + Math.random() * 8 }))
    .sort((a, b) => b.score - a.score);
  return ranked[0].kw;
}

export function buildLevel3Questions(
  mode: Level3QuizMode,
  count: number,
  partTitle: string | null = null,
  allow?: KeywordFilter,
  definitionOf: (keyword: QuizKeyword) => string = (keyword) => keyword.definition,
): Level3Question[] {
  const pool = (partTitle ? CATALOG.keywords.filter((kw) => kw.homePart === partTitle) : CATALOG.keywords).filter(
    (kw) => kw.head.trim() && kw.definition.trim() && (!allow || allow(kw.head)),
  );
  const chosen = shuffle(pool).slice(0, Math.min(pool.length, Math.max(1, Math.floor(count))));
  const questions: Level3Question[] = [];
  for (const answer of chosen) {
    const wrong = pickDistractor(answer, mode);
    if (!wrong) continue;
    // 비슷한 오답을 고르는 기준은 유지하고, 문제와 보기에는 현재 레벨의 뜻을 쓴다.
    const answerText = mode === 'definition' ? answer.head : definitionOf(answer);
    const wrongText = mode === 'definition' ? wrong.head : definitionOf(wrong);
    questions.push({
      id: answer.id,
      mode,
      prompt: mode === 'definition' ? definitionOf(answer) : answer.head,
      choices: shuffle([
        { id: answer.id, text: answerText },
        { id: wrong.id, text: wrongText },
      ]),
      answerId: answer.id,
      homePart: answer.homePart,
      homeGroup: answer.homeGroup,
      homeChunk: answer.homeChunk,
    });
  }
  return questions;
}
