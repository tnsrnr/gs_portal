'use client';

import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { splitExplainKeywords } from './explain-keywords';
import { type ArrowLabel, type StructureDiagram, type StructureNode } from './structure-model';
import {
  structureDiagramById,
  structureDiagrams,
  structureUncovered,
} from './structure-diagrams';

const DIAGRAM_KEY = 'study3.pieces.level4.diagram';

const PART_ORDER = [
  '방향을 정한다',
  '일을 끝낸다',
  '서비스로 닿는다',
  '망으로 잇는다',
  '지킨다',
  '데이터로 본다',
  '인공지능',
  '기계가 계산한다',
  '풀이 방법',
  '운영체제가 돌린다',
  '자료에 담는다',
];

const PART_LABEL: Record<string, string> = {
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

type LevelTone = {
  bg: string;
  border: string;
  title: string;
  titleSize: number;
  titleWeight: number;
  note: string;
};
type LeafTone = { bg: string; border: string; color: string; size: number; weight: number };

type DiagramTheme = {
  sample: string;
  canvas: string;
  arrow: string;
  levels: LevelTone[];
  leaves: LeafTone[];
};

/** 표준 회색. 바깥 제목은 크고 진하게, 안쪽 제목과 키워드는 한 단계씩 옅고 가늘게 둔다. */
const DIAGRAM_THEME: DiagramTheme = {
  sample: '',
  canvas: '#fafafa',
  arrow: '#525252',
  levels: [
    { bg: '#ffffff', border: '#d4d4d4', title: '#0a0a0a', titleSize: 15.5, titleWeight: 800, note: '#737373' },
    { bg: '#f5f5f5', border: '#a3a3a3', title: '#171717', titleSize: 14, titleWeight: 700, note: '#737373' },
    { bg: '#e5e5e5', border: '#737373', title: '#171717', titleSize: 13, titleWeight: 700, note: '#737373' },
    { bg: '#d4d4d4', border: '#525252', title: '#262626', titleSize: 12.5, titleWeight: 700, note: '#737373' },
  ],
  leaves: [
    { bg: '#ffffff', border: '#a3a3a3', color: '#525252', size: 12, weight: 400 },
    { bg: '#f5f5f5', border: '#737373', color: '#525252', size: 12, weight: 400 },
    { bg: '#e5e5e5', border: '#525252', color: '#525252', size: 12, weight: 400 },
  ],
};

const ThemeContext = createContext<DiagramTheme>(DIAGRAM_THEME);

function toneAt<T>(tones: T[], depth: number) {
  return tones[Math.min(depth, tones.length - 1)];
}

function childNodes(node: StructureNode): StructureNode[] {
  if (node.type === 'keyword') return node.children ?? [];
  if (node.type === 'around') return [node.left, node.center, node.right, node.bottom].filter((child): child is StructureNode => !!child);
  return node.children;
}

function nodeVisible(node: StructureNode, allow?: (head: string) => boolean): boolean {
  if (!allow) return true;
  if (node.type === 'keyword') {
    if (allow(node.head)) return true;
    return childNodes(node).some((child) => nodeVisible(child, allow));
  }
  return childNodes(node).some((child) => nodeVisible(child, allow));
}

function isLeaf(node: StructureNode) {
  return node.type === 'keyword' && !(node.children && node.children.length);
}

function LeafBox({ head, textScale, depth }: { head: string; textScale: number; depth: number }) {
  const theme = useContext(ThemeContext);
  const tone = toneAt(theme.leaves, depth);
  return (
    <div
      className="mx-auto w-fit max-w-full rounded-md border px-2.5 py-1.5 text-center"
      style={{
        fontSize: tone.size * textScale,
        fontWeight: tone.weight,
        lineHeight: 1.3,
        background: tone.bg,
        borderColor: tone.border,
        color: tone.color,
      }}
    >
      {head}
    </div>
  );
}

function Arrow({ dir, label, textScale = 1 }: { dir: 'right' | 'down' | 'up'; label?: string; textScale?: number }) {
  const theme = useContext(ThemeContext);
  const shaft = dir === 'right' ? 'h-2.5 w-8' : 'h-8 w-2.5';
  const head =
    dir === 'right'
      ? 'border-y-[10px] border-l-[14px] border-y-transparent'
      : dir === 'down'
        ? 'border-x-[10px] border-t-[14px] border-x-transparent'
        : 'border-x-[10px] border-b-[14px] border-x-transparent';
  const headColor =
    dir === 'right'
      ? { borderLeftColor: theme.arrow }
      : dir === 'down'
        ? { borderTopColor: theme.arrow }
        : { borderBottomColor: theme.arrow };
  const glyph = (
    <span className={`inline-flex shrink-0 items-center justify-center ${dir === 'right' ? 'flex-row' : 'flex-col'}`} aria-hidden>
      {dir === 'up' && <span className={head} style={headColor} />}
      <span className={shaft} style={{ background: theme.arrow }} />
      {dir !== 'up' && <span className={head} style={headColor} />}
    </span>
  );
  if (!label) return glyph;
  return (
    <span className={`inline-flex max-w-[7.5rem] items-center gap-1 ${dir === 'right' ? 'flex-col' : 'flex-row'}`}>
      {dir === 'right' && (
        <span className="text-center font-medium leading-tight text-slate-600" style={{ fontSize: 11 * textScale }}>
          {label}
        </span>
      )}
      {glyph}
      {dir !== 'right' && (
        <span className="max-w-[6.5rem] font-medium leading-tight text-slate-600" style={{ fontSize: 11 * textScale }}>
          {label}
        </span>
      )}
    </span>
  );
}

function BothArrow({ down, up, textScale = 1 }: { down?: string; up?: string; textScale?: number }) {
  return (
    <span className="inline-flex items-start gap-3 py-1">
      <Arrow dir="down" label={down} textScale={textScale} />
      <Arrow dir="up" label={up} textScale={textScale} />
    </span>
  );
}

function labelText(label: ArrowLabel | undefined) {
  return typeof label === 'string' ? label : undefined;
}

function bothLabels(label: ArrowLabel | undefined) {
  if (!label || typeof label === 'string') return { down: typeof label === 'string' ? label : undefined, up: undefined };
  return { down: label.down, up: label.up };
}

function NodeView({
  node,
  textScale,
  allow,
  depth = 0,
}: {
  node: StructureNode;
  textScale: number;
  allow?: (head: string) => boolean;
  depth?: number;
}) {
  const theme = useContext(ThemeContext);
  if (!nodeVisible(node, allow)) return null;

  if (node.type === 'keyword' && isLeaf(node)) {
    return <LeafBox head={node.head} textScale={textScale} depth={depth} />;
  }

  if (node.type === 'keyword' || node.type === 'group') {
    const title = node.type === 'keyword' ? node.head : node.title;
    const children = childNodes(node).filter((child) => nodeVisible(child, allow));
    const tone = toneAt(theme.levels, depth);
    return (
      <section className="mx-auto w-max max-w-full min-w-0 rounded-lg border px-2 py-1.5" style={{ background: tone.bg, borderColor: tone.border }}>
        <p
          className="mb-1.5 text-center leading-snug tracking-tight"
          style={{ fontSize: tone.titleSize * textScale, fontWeight: tone.titleWeight, color: tone.title }}
        >
          {title}
          {node.type === 'group' && node.note && (
            <span className="tracking-normal" style={{ fontSize: 11 * textScale, fontWeight: 400, color: tone.note }}>
              {` (${node.note})`}
            </span>
          )}
        </p>
        <ChildStack nodes={children} textScale={textScale} allow={allow} depth={depth + 1} />
      </section>
    );
  }

  if (node.type === 'flow') {
    const steps = node.children
      .map((child, index) => ({ child, index }))
      .filter(({ child }) => nodeVisible(child, allow));
    return (
      <div className="flex min-w-0 flex-wrap items-center justify-center gap-2">
        {steps.map(({ child, index }, visibleIndex) => {
          const prev = visibleIndex > 0 ? steps[visibleIndex - 1] : undefined;
          const label = prev && prev.index === index - 1 ? labelText(node.labels?.[index]) : undefined;
          return (
            <div key={index} className="flex min-w-0 items-center gap-2">
              {prev && <Arrow dir="right" label={label} textScale={textScale} />}
              <NodeView node={child} textScale={textScale} allow={allow} depth={depth} />
            </div>
          );
        })}
      </div>
    );
  }

  if (node.type === 'down' || node.type === 'both') {
    const steps = node.children
      .map((child, index) => ({ child, index }))
      .filter(({ child }) => nodeVisible(child, allow));
    return (
      <div className="flex min-w-0 flex-col items-center gap-1.5">
        {steps.map(({ child, index }, visibleIndex) => {
          const prev = visibleIndex > 0 ? steps[visibleIndex - 1] : undefined;
          const adjacent = !!prev && prev.index === index - 1;
          const pair = adjacent ? bothLabels(node.labels?.[index]) : { down: undefined, up: undefined };
          return (
            <div key={index} className="flex max-w-full flex-col items-center gap-1.5">
              {prev && (node.type === 'both'
                ? <BothArrow down={pair.down} up={pair.up} textScale={textScale} />
                : <Arrow dir="down" label={adjacent ? labelText(node.labels?.[index]) : undefined} textScale={textScale} />)}
              <div className="flex max-w-full justify-center">
                <div className="max-w-full">
                  <NodeView node={child} textScale={textScale} allow={allow} depth={depth} />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  if (node.type === 'around') {
    const left = node.left && nodeVisible(node.left, allow) ? node.left : undefined;
    const right = node.right && nodeVisible(node.right, allow) ? node.right : undefined;
    const bottom = node.bottom && nodeVisible(node.bottom, allow) ? node.bottom : undefined;
    const center = nodeVisible(node.center, allow) ? node.center : undefined;
    return (
      <div className="flex min-w-0 max-w-full flex-col items-center gap-2">
        <div className="flex min-w-0 max-w-full flex-col items-center gap-2 lg:flex-row lg:items-center lg:justify-center">
          {left && (
            <>
              <div className="min-w-0 max-w-full lg:w-[9.5rem] lg:shrink-0">
                <NodeView node={left} textScale={textScale} allow={allow} depth={depth} />
              </div>
              <div className="flex justify-center lg:hidden"><Arrow dir="down" label={node.leftLabel} textScale={textScale} /></div>
              <div className="hidden justify-center lg:flex"><Arrow dir="right" label={node.leftLabel} textScale={textScale} /></div>
            </>
          )}
          {center && (
            <div className="min-w-0 max-w-full">
              <NodeView node={center} textScale={textScale} allow={allow} depth={depth} />
            </div>
          )}
          {right && (
            <>
              <div className="flex justify-center lg:hidden"><Arrow dir="down" label={node.rightLabel} textScale={textScale} /></div>
              <div className="hidden justify-center lg:flex"><Arrow dir="right" label={node.rightLabel} textScale={textScale} /></div>
              <div className="min-w-0 max-w-full lg:w-[9.5rem] lg:shrink-0">
                <NodeView node={right} textScale={textScale} allow={allow} depth={depth} />
              </div>
            </>
          )}
        </div>
        {bottom && center && (
          <div className="flex max-w-full flex-col items-center gap-1">
            <BothArrow down={node.bottomDown} up={node.bottomUp} textScale={textScale} />
            <div className="max-w-full">
              <NodeView node={bottom} textScale={textScale} allow={allow} depth={depth} />
            </div>
          </div>
        )}
      </div>
    );
  }

  const items = node.children.filter((child) => nodeVisible(child, allow));
  return (
    <div className="flex min-w-0 max-w-full flex-wrap items-start justify-center gap-1.5">
      {items.map((child, index) => (
        <div key={index} className="max-w-full">
          <NodeView node={child} textScale={textScale} allow={allow} depth={depth} />
        </div>
      ))}
    </div>
  );
}

function ChildStack({
  nodes,
  textScale,
  allow,
  depth,
}: {
  nodes: StructureNode[];
  textScale: number;
  allow?: (head: string) => boolean;
  depth: number;
}) {
  const blocks: StructureNode[][] = [];
  for (const node of nodes) {
    const last = blocks[blocks.length - 1];
    if (isLeaf(node) && last && last.every(isLeaf)) last.push(node);
    else blocks.push([node]);
  }
  return (
    <div className="flex max-w-full flex-col items-center gap-1.5">
      {blocks.map((block, index) =>
        block.every(isLeaf) ? (
          <div key={index} className="flex max-w-full flex-wrap items-center justify-center gap-1.5">
            {block.map((child, childIndex) => (
              <NodeView key={childIndex} node={child} textScale={textScale} allow={allow} depth={depth} />
            ))}
          </div>
        ) : (
          <NodeView key={index} node={block[0]} textScale={textScale} allow={allow} depth={depth} />
        ),
      )}
    </div>
  );
}

function MarkedExplain({ text }: { text: string }) {
  return splitExplainKeywords(text).map((part, index) =>
    part.keyword ? (
      <strong key={index} className="font-bold text-slate-900">{part.text}</strong>
    ) : (
      <span key={index}>{part.text}</span>
    ),
  );
}

function diagramVisible(diagram: StructureDiagram, allow?: (head: string) => boolean) {
  return nodeVisible(diagram.tree, allow);
}

export function StructureDiagramView({
  textScale,
  allow,
}: {
  textScale: number;
  allow?: (head: string) => boolean;
}) {
  const visible = useMemo(
    () => structureDiagrams.filter((diagram) => diagramVisible(diagram, allow)),
    [allow],
  );
  const [part, setPart] = useState(visible[0]?.part ?? PART_ORDER[0]);
  const [diagramId, setDiagramId] = useState(visible[0]?.id ?? '');
  const [showOutside, setShowOutside] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(DIAGRAM_KEY);
      const found = saved ? structureDiagramById.get(saved) : undefined;
      if (found && diagramVisible(found, allow)) {
        setDiagramId(found.id);
        setPart(found.part);
      }
    } catch {
      /* 저장소를 쓸 수 없으면 첫 구조도를 연다. */
    }
  }, [allow]);

  useEffect(() => {
    if (visible.some((diagram) => diagram.id === diagramId)) return;
    const next = visible.find((diagram) => diagram.part === part) ?? visible[0];
    if (!next) return;
    setDiagramId(next.id);
    setPart(next.part);
  }, [visible, diagramId, part]);

  const openDiagram = (id: string) => {
    const diagram = structureDiagramById.get(id);
    if (!diagram) return;
    setDiagramId(diagram.id);
    setPart(diagram.part);
    try {
      localStorage.setItem(DIAGRAM_KEY, diagram.id);
    } catch {
      /* 저장하지 못해도 현재 화면에는 연다. */
    }
  };

  const partDiagrams = visible.filter((diagram) => diagram.part === part);
  const current = structureDiagramById.get(diagramId);
  const parts = PART_ORDER.filter((title) => visible.some((diagram) => diagram.part === title));
  const outside = allow ? structureUncovered.filter((item) => allow(item.head)) : structureUncovered;

  if (!current || visible.length === 0) {
    return <p className="rounded border border-slate-300 bg-white px-3 py-2 text-[13px] text-slate-600">이 중요도에서 보여 줄 구조도가 없습니다.</p>;
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap gap-1">
        {parts.map((title) => {
          const active = title === part;
          return (
            <button
              key={title}
              type="button"
              onClick={() => {
                const first = visible.find((diagram) => diagram.part === title);
                if (first) openDiagram(first.id);
              }}
              className="rounded border px-1.5 py-0.5 font-semibold"
              style={{
                fontSize: 12 * textScale,
                borderColor: active ? '#0e7490' : '#cbd5e1',
                background: active ? '#0e7490' : '#ffffff',
                color: active ? '#ffffff' : '#475569',
              }}
            >
              {PART_LABEL[title] ?? title}
            </button>
          );
        })}
      </div>

      <div className="flex flex-col gap-2 lg:flex-row lg:items-start">
        <nav aria-label="구조도 목록" className="rounded border border-slate-300 bg-white p-1.5 lg:w-56 lg:shrink-0">
          <ul className="flex flex-col gap-0.5">
            {partDiagrams.map((diagram) => {
              const active = diagram.id === current.id;
              return (
                <li key={diagram.id}>
                  <button
                    type="button"
                    onClick={() => openDiagram(diagram.id)}
                    className="w-full rounded px-1.5 py-1 text-left"
                    style={{
                      fontSize: 12.5 * textScale,
                      background: active ? '#ecfeff' : 'transparent',
                      color: active ? '#155e75' : '#334155',
                      fontWeight: active ? 700 : 500,
                    }}
                  >
                    {diagram.title}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <article className="min-w-0 w-full max-w-[46rem] rounded border border-slate-300 bg-white px-2.5 py-2">
          <h2 className="mb-2 text-center font-bold text-slate-900" style={{ fontSize: 16 * textScale }}>
            {current.title}
          </h2>
          <ThemeContext.Provider value={DIAGRAM_THEME}>
            <div className="flex justify-center overflow-x-auto">
              <div className="w-max max-w-full rounded border border-slate-200 px-2 py-3" style={{ background: DIAGRAM_THEME.canvas }}>
                <NodeView node={current.tree} textScale={textScale} allow={allow} />
              </div>
            </div>
          </ThemeContext.Provider>
          {current.refs && current.refs.length > 0 && (
            <div className="mt-2 flex flex-wrap justify-center gap-1">
              {current.refs.map((ref) => {
                const target = structureDiagramById.get(ref.diagramId);
                if (!target) return null;
                return (
                  <button
                    key={`${ref.head}:${ref.diagramId}`}
                    type="button"
                    onClick={() => openDiagram(ref.diagramId)}
                    className="rounded border border-slate-300 bg-white px-1.5 py-0.5 text-slate-700 hover:bg-slate-50"
                    style={{ fontSize: 11.5 * textScale }}
                  >
                    {ref.head} → {target.title}
                  </button>
                );
              })}
            </div>
          )}
          {current.beginner && (
            <section className="mt-3 rounded border border-cyan-200 bg-cyan-50 px-2.5 py-2">
              <h3 className="font-bold text-cyan-900" style={{ fontSize: 13 * textScale }}>초보자 설명</h3>
              <p className="mt-1 text-slate-700" style={{ fontSize: 13 * textScale, lineHeight: 1.55 }}><MarkedExplain text={current.beginner} /></p>
            </section>
          )}
          {current.explain && (
            <section className="mt-2 rounded border border-slate-200 bg-slate-50 px-2.5 py-2">
              <h3 className="font-bold text-slate-800" style={{ fontSize: 13 * textScale }}>구조 설명</h3>
              <div className="mt-1 flex flex-col gap-2 text-slate-700" style={{ fontSize: 13 * textScale, lineHeight: 1.55 }}>
                {current.explain.split('\n\n').map((paragraph) => (
                  <p key={paragraph}><MarkedExplain text={paragraph} /></p>
                ))}
              </div>
            </section>
          )}
        </article>
      </div>

      <div className="rounded border border-slate-200 bg-white px-2 py-1.5">
        <button
          type="button"
          onClick={() => setShowOutside((open) => !open)}
          className="font-medium text-slate-600 hover:text-slate-900"
          style={{ fontSize: 12 * textScale }}
        >
          구조도에 넣지 않은 키워드 {outside.length}개
        </button>
        {showOutside && (
          <p className="mt-1 text-slate-600" style={{ fontSize: 12 * textScale, lineHeight: 1.5 }}>
            {outside.map((item) => item.head).join(' · ')}
          </p>
        )}
      </div>
    </div>
  );
}
