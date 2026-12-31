import { level3Definition } from './definitions';
import { study3SkimPieces } from './skim-pieces';

/** 학습 목록의 키워드 이름. 공백을 뺀 소문자가 이 앱의 키워드 ID다. */
export function keywordId(head: string) {
  return head.toLowerCase().replace(/\s+/g, '');
}

export type ArrowLabel = string | { down?: string; up?: string };

export type StructureNode =
  | { type: 'keyword'; head: string; children?: StructureNode[] }
  | { type: 'group'; title: string; note?: string; children: StructureNode[] }
  | { type: 'flow'; children: StructureNode[]; labels?: ArrowLabel[] }
  | { type: 'row'; children: StructureNode[] }
  | { type: 'down'; children: StructureNode[]; labels?: ArrowLabel[] }
  | { type: 'both'; children: StructureNode[]; labels?: ArrowLabel[] }
  | {
      type: 'around';
      left?: StructureNode;
      center: StructureNode;
      right?: StructureNode;
      bottom?: StructureNode;
      leftLabel?: string;
      rightLabel?: string;
      bottomDown?: string;
      bottomUp?: string;
    };

export type StructureRef = { head: string; diagramId: string; note: string };

export type StructureDiagram = {
  id: string;
  part: string;
  title: string;
  lead: string;
  tree: StructureNode;
  refs?: StructureRef[];
  explain?: string;
  beginner?: string;
};

export type KeywordRecord = {
  id: string;
  head: string;
  part: string;
  group: string;
  chunk: string;
  note: string;
};

export const kw = (head: string, ...children: StructureNode[]): StructureNode =>
  children.length ? { type: 'keyword', head, children } : { type: 'keyword', head };

export const box = (
  title: string,
  noteOrChild: string | StructureNode,
  ...children: StructureNode[]
): StructureNode => {
  if (typeof noteOrChild === 'string') {
    return { type: 'group', title, note: noteOrChild, children };
  }
  return { type: 'group', title, children: [noteOrChild, ...children] };
};

export const row = (...children: StructureNode[]): StructureNode => ({ type: 'row', children });

type StepItem = StructureNode | ArrowLabel;

function stepsOf(type: 'flow' | 'down' | 'both', items: StepItem[]): StructureNode {
  const children: StructureNode[] = [];
  const labels: ArrowLabel[] = [];
  for (const item of items) {
    if (typeof item === 'string' || !('type' in item)) {
      labels[children.length] = item;
    } else {
      children.push(item);
    }
  }
  return labels.length ? { type, children, labels } : { type, children };
}

export const flow = (...items: StepItem[]): StructureNode => stepsOf('flow', items);

export const down = (...items: StepItem[]): StructureNode => stepsOf('down', items);

export const both = (...items: StepItem[]): StructureNode => stepsOf('both', items);

export const around = (parts: {
  left?: StructureNode;
  center: StructureNode;
  right?: StructureNode;
  bottom?: StructureNode;
  leftLabel?: string;
  rightLabel?: string;
  bottomDown?: string;
  bottomUp?: string;
}): StructureNode => ({ type: 'around', ...parts });

function shortNote(text: string) {
  const clean = text.replace(/\s+/g, ' ').trim();
  return clean.length > 48 ? `${clean.slice(0, 47)}…` : clean;
}

function childNodes(node: StructureNode): StructureNode[] {
  if (node.type === 'keyword') return node.children ?? [];
  if (node.type === 'around') return [node.left, node.center, node.right, node.bottom].filter((child): child is StructureNode => !!child);
  return node.children;
}

function walk(node: StructureNode, visit: (node: StructureNode) => void) {
  visit(node);
  childNodes(node).forEach((child) => walk(child, visit));
}

export function keywordHeads(node: StructureNode): string[] {
  const heads: string[] = [];
  walk(node, (item) => {
    if (item.type === 'keyword') heads.push(item.head);
  });
  return heads;
}

export function buildKeywordCatalog(): Map<string, KeywordRecord> {
  const catalog = new Map<string, KeywordRecord>();
  for (const part of study3SkimPieces) {
    for (const group of part.groups) {
      for (const chunk of group.chunks) {
        for (const line of chunk.lines) {
          const id = keywordId(line.head);
          catalog.set(id, {
            id,
            head: line.head,
            part: part.title,
            group: group.title,
            chunk: chunk.title,
            note: shortNote(level3Definition(line)),
          });
        }
      }
    }
  }
  return catalog;
}

export const keywordCatalog = buildKeywordCatalog();

export function diagramKeywordIds(diagram: StructureDiagram): string[] {
  const ids = new Set<string>();
  for (const head of keywordHeads(diagram.tree)) ids.add(keywordId(head));
  for (const ref of diagram.refs ?? []) ids.add(keywordId(ref.head));
  return Array.from(ids);
}

export function assertDiagrams(diagrams: StructureDiagram[]) {
  const ids = new Set<string>();
  for (const diagram of diagrams) {
    if (ids.has(diagram.id)) throw new Error(`구조도 ID가 겹칩니다: ${diagram.id}`);
    ids.add(diagram.id);
    if (!keywordHeads(diagram.tree).length) throw new Error(`구조도에 키워드가 없습니다: ${diagram.id}`);
    for (const head of keywordHeads(diagram.tree)) {
      if (!keywordCatalog.has(keywordId(head))) throw new Error(`${diagram.id}에 없는 키워드: ${head}`);
    }
    for (const ref of diagram.refs ?? []) {
      if (!keywordCatalog.has(keywordId(ref.head))) throw new Error(`${diagram.id} 교차 참조 키워드 없음: ${ref.head}`);
    }
  }
  for (const diagram of diagrams) {
    for (const ref of diagram.refs ?? []) {
      if (!ids.has(ref.diagramId)) throw new Error(`${diagram.id} 교차 참조 구조도 없음: ${ref.diagramId}`);
    }
  }
}

export function uncoveredKeywords(diagrams: StructureDiagram[]): KeywordRecord[] {
  const used = new Set(diagrams.flatMap((diagram) => diagramKeywordIds(diagram)));
  return Array.from(keywordCatalog.values()).filter((item) => !used.has(item.id));
}

export function diagramsForKeyword(diagrams: StructureDiagram[], head: string): StructureDiagram[] {
  const id = keywordId(head);
  return diagrams.filter((diagram) => diagramKeywordIds(diagram).includes(id));
}
