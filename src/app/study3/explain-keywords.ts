import { study3SkimPieces } from './skim-pieces';

export type ExplainPart = { text: string; keyword: boolean };

type Pattern = { text: string; latin: boolean; flexHangul: boolean };

const PARTICLES = [
  '으로부터', '에서부터', '에게서', '으로서', '으로써', '이라고',
  '에서', '에게', '으로', '부터', '까지', '처럼', '보다', '이나', '든지', '라고', '라는',
  '은', '는', '이', '가', '을', '를', '의', '에', '와', '과', '도', '만', '로', '나', '며', '고',
];

const DERIVED_STOP = new Set([
  '모델', '패턴', '이론', '기법', '구조', '방법', '관리', '시스템', '데이터', '프로세스',
  '테스트', '개발', '설계', '구현', '서비스', '네트워크', '보안', '정보', '기술', '표준',
  '문서', '계획', '분석', '처리', '제어', '방식', '기능', '요구', '상태', '실행',
]);

function isHangul(ch: string) {
  return ch >= '\uac00' && ch <= '\ud7af';
}

function isLatinWord(ch: string) {
  return /[A-Za-z0-9]/.test(ch);
}

function compactLen(text: string) {
  return text.replace(/\s+/g, '').length;
}

function latinOnly(text: string) {
  return /^[A-Za-z0-9][A-Za-z0-9+.#/_-]*$/.test(text);
}

function hangulOnly(text: string) {
  return /^[\uac00-\ud7af\s]+$/.test(text);
}

function topicAliases(topic: string) {
  if (!topic.endsWith(')')) return [];
  const open = topic.lastIndexOf('(');
  if (open <= 0) return [];
  return topic
    .slice(open + 1, -1)
    .split(/[:：,/]/)
    .map((part) => part.trim())
    .filter((part) => compactLen(part) >= 2);
}

function headAliases(head: string) {
  const aliases: string[] = [];
  if (head.endsWith(')')) {
    const open = head.lastIndexOf('(');
    if (open > 0) {
      const inner = head.slice(open + 1, -1).trim();
      if (compactLen(inner) >= 2 && /[A-Za-z0-9]/.test(inner)) aliases.push(inner);
      const outer = head.slice(0, open).trim();
      if (compactLen(outer) >= 2 && !outer.includes('(')) aliases.push(outer);
    }
  }
  const stem = head.replace(/\s+(모델|Pattern|패턴)$/i, '').trim();
  if (stem !== head && compactLen(stem) >= 3 && !DERIVED_STOP.has(stem)) aliases.push(stem);
  const lead = head.match(/^([A-Za-z][A-Za-z0-9+.#/_-]{2,})(?=\s|$|\()/);
  if (lead) aliases.push(lead[1]);
  return aliases;
}

function buildPatterns() {
  const heads = new Set<string>();
  const patterns = new Map<string, Pattern>();

  const add = (text: string, derived: boolean) => {
    const value = text.trim();
    if (compactLen(value) < 2) return;
    if (derived && DERIVED_STOP.has(value)) return;
    const key = latinOnly(value) ? value.toLowerCase() : value.replace(/\s+/g, '');
    if (patterns.has(key) && (patterns.get(key)?.text.length ?? 0) >= value.length) return;
    patterns.set(key, {
      text: value,
      latin: latinOnly(value),
      flexHangul: hangulOnly(value),
    });
  };

  for (const part of study3SkimPieces) {
    for (const group of part.groups) {
      for (const chunk of group.chunks) {
        for (const line of chunk.lines) {
          heads.add(line.head);
          add(line.head, false);
          for (const alias of topicAliases(line.topic)) add(alias, true);
          for (const alias of headAliases(line.head)) add(alias, true);
        }
      }
    }
  }

  return [...patterns.values()].sort((a, b) => b.text.length - a.text.length || a.text.localeCompare(b.text));
}

const PATTERNS = buildPatterns();

function matchAt(text: string, start: number, pattern: Pattern) {
  let ti = start;
  let pi = 0;
  let seen = false;
  while (pi < pattern.text.length) {
    if (pattern.flexHangul) {
      while (pattern.text[pi] === ' ') pi += 1;
      if (seen) while (ti < text.length && text[ti] === ' ') ti += 1;
    }
    if (pi >= pattern.text.length) break;
    if (ti >= text.length) return -1;
    const expected = pattern.text[pi];
    const actual = text[ti];
    if (pattern.latin || /[A-Za-z0-9]/.test(expected)) {
      if (actual.toLowerCase() !== expected.toLowerCase()) return -1;
    } else if (actual !== expected) {
      return -1;
    }
    ti += 1;
    pi += 1;
    seen = true;
  }
  return ti;
}

function startOk(text: string, start: number) {
  if (start === 0) return true;
  const prev = text[start - 1];
  return !isHangul(prev) && !isLatinWord(prev);
}

function tailOk(text: string, end: number) {
  if (end >= text.length) return true;
  if (isLatinWord(text[end])) return false;
  if (!isHangul(text[end])) return true;
  let index = end;
  while (index < text.length && isHangul(text[index])) {
    const particle = PARTICLES.find((item) => text.startsWith(item, index));
    if (!particle) return false;
    index += particle.length;
  }
  return true;
}

export function splitExplainKeywords(text: string): ExplainPart[] {
  const parts: ExplainPart[] = [];
  let index = 0;
  let plain = '';

  const flush = () => {
    if (!plain) return;
    parts.push({ text: plain, keyword: false });
    plain = '';
  };

  while (index < text.length) {
    let matched = '';
    if (startOk(text, index)) {
      for (const pattern of PATTERNS) {
        const end = matchAt(text, index, pattern);
        if (end < 0 || !tailOk(text, end)) continue;
        matched = text.slice(index, end);
        break;
      }
    }
    if (matched) {
      flush();
      parts.push({ text: matched, keyword: true });
      index += matched.length;
    } else {
      plain += text[index];
      index += 1;
    }
  }
  flush();
  return parts;
}
