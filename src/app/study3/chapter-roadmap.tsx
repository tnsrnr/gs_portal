import type { ChapterRoadmapData, RoadBlock, RoadBox, RoadSheet, Tone } from './chapter-roadmaps';
import { chapterRoadmaps } from './chapter-roadmaps';
import { roadmapMeanings } from './roadmap-meanings';

const toneStyle: Record<Tone, { background: string; borderColor: string; color: string }> = {
  amber: { background: '#fff7ed', borderColor: '#fdba74', color: '#9a3412' },
  blue: { background: '#eff6ff', borderColor: '#93c5fd', color: '#1e40af' },
  green: { background: '#f0fdf4', borderColor: '#86efac', color: '#166534' },
  slate: { background: '#f8fafc', borderColor: '#cbd5e1', color: '#334155' },
  rose: { background: '#fff1f2', borderColor: '#fda4af', color: '#9f1239' },
};

function TopicLine({ name }: { name: string }) {
  const meaning = roadmapMeanings[name];
  return (
    <li className="text-[12px] leading-5">
      <span className="font-bold text-slate-900">{name}</span>
      {meaning && <span className="font-normal text-slate-500"> {meaning}</span>}
    </li>
  );
}

function Box({ box }: { box: RoadBox }) {
  const tone = toneStyle[box.tone];
  return (
    <article className="overflow-hidden rounded-lg border bg-white" style={{ borderColor: tone.borderColor }}>
      <h4
        className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 px-2.5 py-1.5 leading-5"
        style={{ background: tone.background, color: tone.color }}
      >
        <span className="text-[13px] font-bold">{box.title}</span>
        {box.lead && <span className="text-[11px] font-normal opacity-80">{box.lead}</span>}
      </h4>
      <ul className="space-y-1 px-2.5 py-2">
        {box.items.map((item) => (
          <TopicLine key={item} name={item} />
        ))}
      </ul>
    </article>
  );
}

const sectionTone = [
  { bar: '#0891b2', soft: '#ecfeff', ink: '#155e75', chip: '#cffafe' },
  { bar: '#2563eb', soft: '#eff6ff', ink: '#1e40af', chip: '#dbeafe' },
  { bar: '#7c3aed', soft: '#f5f3ff', ink: '#5b21b6', chip: '#ede9fe' },
  { bar: '#059669', soft: '#ecfdf5', ink: '#065f46', chip: '#d1fae5' },
  { bar: '#d97706', soft: '#fffbeb', ink: '#92400e', chip: '#fde68a' },
] as const;

function sectionIndexFromHeading(text: string) {
  const match = text.match(/^(\d+)\./);
  if (match) return (Number(match[1]) - 1) % sectionTone.length;
  return 4;
}

type BlockSection = { heading: string | null; toneIndex: number; items: { block: RoadBlock; key: number }[] };

function groupBlocks(blocks: RoadBlock[]): BlockSection[] {
  const sections: BlockSection[] = [];
  let current: BlockSection = { heading: null, toneIndex: 0, items: [] };

  blocks.forEach((block, key) => {
    if (block.type === 'h') {
      if (current.heading || current.items.length) sections.push(current);
      current = { heading: block.text, toneIndex: sectionIndexFromHeading(block.text), items: [] };
      return;
    }
    current.items.push({ block, key });
  });

  if (current.heading || current.items.length) sections.push(current);
  return sections;
}

function BlockBody({ block, toneIndex }: { block: RoadBlock; toneIndex: number }) {
  const tone = sectionTone[toneIndex];

  if (block.type === 'p') {
    return <p className="text-[12px] font-normal leading-5 text-slate-500">{block.text}</p>;
  }

  if (block.type === 'flow') {
    return (
      <ol className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
        {block.items.map((item, step) => (
          <li key={item.num} className="flex gap-2.5 rounded-md border bg-white px-2.5 py-2.5" style={{ borderColor: tone.chip }}>
            <span
              className="mt-0.5 flex h-7 min-w-7 shrink-0 items-center justify-center rounded px-1 text-[13px] font-black text-white"
              style={{ background: tone.bar }}
            >
              {item.num || String(step + 1)}
            </span>
            <div className="min-w-0">
              <p className="text-[14px] font-black leading-5 tracking-tight" style={{ color: tone.ink }}>
                {item.title}
              </p>
              <p className="mt-1 text-[12px] font-bold leading-4 text-slate-800">{item.terms}</p>
              <p className="mt-0.5 text-[11px] font-normal leading-4 text-slate-500">{item.body}</p>
            </div>
          </li>
        ))}
      </ol>
    );
  }

  if (block.type === 'area') {
    return (
      <article className="overflow-hidden rounded-md border bg-white" style={{ borderColor: tone.chip }}>
        <div className="px-3 py-2.5" style={{ background: tone.soft, borderBottom: `1px solid ${tone.chip}` }}>
          <h5 className="text-[14px] font-black leading-5 tracking-tight" style={{ color: tone.ink }}>
            {block.title}
          </h5>
          <p className="mt-1 text-[11px] font-normal leading-4 text-slate-500">{block.lead}</p>
        </div>
        <ul className="divide-y divide-slate-100">
          {block.rows.map((row) => (
            <li key={row.term} className="grid grid-cols-[8rem_1fr] items-start gap-2 px-3 py-2">
              <span className="text-[12px] font-extrabold leading-4 text-slate-900">{row.term}</span>
              <span className="text-[11px] font-normal leading-4 text-slate-500">{row.meaning}</span>
            </li>
          ))}
        </ul>
        <div className="space-y-1 border-t px-3 py-2.5" style={{ background: tone.soft, borderColor: tone.chip }}>
          <p className="text-[12px] leading-5">
            <span className="text-[13px] font-black" style={{ color: tone.ink }}>
              Q.{' '}
            </span>
            <span className="font-bold text-slate-800">{block.question}</span>
          </p>
          <p className="text-[11px] font-normal leading-4 text-slate-500">{block.example}</p>
        </div>
      </article>
    );
  }

  if (block.type === 'compare') {
    return (
      <ul className="space-y-1.5">
        {block.rows.map((row) => {
          const terms = row.pair
            .split(/\s*vs\s*/i)
            .map((part) => part.trim())
            .filter(Boolean);
          const hints = row.diff
            .split(/\s*vs\s*/i)
            .map((part) => part.trim())
            .filter(Boolean);
          const note = row.note?.trim() || (hints.length > 1 ? hints.join(' ↔ ') : row.diff.trim());
          return (
            <li
              key={row.pair}
              className="flex flex-col overflow-hidden rounded-md border sm:flex-row sm:items-stretch"
              style={{ borderColor: tone.chip }}
            >
              <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1 bg-white px-2.5 py-2 sm:max-w-[55%] sm:shrink-0">
                {terms.map((term, index) => (
                  <span key={`${term}-${index}`} className="inline-flex items-center gap-1.5">
                    {index > 0 && (
                      <span
                        className="rounded px-1.5 py-0.5 text-[10px] font-black uppercase tracking-wide"
                        style={{ background: tone.soft, color: tone.ink }}
                      >
                        vs
                      </span>
                    )}
                    <span className="text-[13px] font-extrabold leading-5 text-slate-900">{term}</span>
                  </span>
                ))}
              </div>
              <div
                className="flex min-w-0 flex-1 items-center gap-1.5 border-t px-2.5 py-2 sm:border-l sm:border-t-0"
                style={{ background: tone.soft, borderColor: tone.chip }}
              >
                <span className="shrink-0 text-[10px] font-black" style={{ color: tone.ink }}>
                  포인트
                </span>
                <p className="min-w-0 text-[11px] font-semibold leading-4 text-slate-700">{note}</p>
              </div>
            </li>
          );
        })}
      </ul>
    );
  }

  if (block.type === 'questions') {
    return (
      <ol className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
        {block.items.map((item) => (
          <li key={item.num} className="flex gap-2.5 rounded-md border bg-white px-2.5 py-2.5" style={{ borderColor: tone.chip }}>
            <span
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded text-[13px] font-black text-white"
              style={{ background: tone.bar }}
            >
              {item.num}
            </span>
            <div className="min-w-0">
              <p className="text-[14px] font-black leading-5 tracking-tight" style={{ color: tone.ink }}>
                {item.title}
              </p>
              <p className="mt-1 text-[11px] font-normal leading-4 text-slate-500">{item.q}</p>
            </div>
          </li>
        ))}
      </ol>
    );
  }

  if (block.type === 'ol') {
    return (
      <ol className="space-y-2">
        {block.items.map((item, step) => (
          <li key={item} className="flex gap-2.5">
            <span
              className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[12px] font-black text-white"
              style={{ background: tone.bar }}
            >
              {step + 1}
            </span>
            <span className="text-[13px] font-bold leading-5 text-slate-800">{item}</span>
          </li>
        ))}
      </ol>
    );
  }

  return null;
}

function Blocks({ blocks }: { blocks: RoadBlock[] }) {
  const sections = groupBlocks(blocks);

  return (
    <div className="mt-3 space-y-3">
      {sections.map((section, sectionKey) => {
        if (!section.heading) {
          return (
            <div key={`lead-${sectionKey}`} className="rounded-md border-l-4 border-cyan-500 bg-cyan-50/70 px-3 py-2.5">
              <div className="space-y-1.5">
                {section.items.map(({ block, key }) => (
                  <BlockBody key={key} block={block} toneIndex={0} />
                ))}
              </div>
            </div>
          );
        }

        const tone = sectionTone[section.toneIndex];
        return (
          <section
            key={`sec-${sectionKey}`}
            className="overflow-hidden rounded-lg border"
            style={{ borderColor: tone.chip, background: '#fff' }}
          >
            <header className="px-3 py-2.5" style={{ background: tone.soft, borderBottom: `1px solid ${tone.chip}` }}>
              <h4 className="text-[16px] font-black tracking-tight" style={{ color: tone.ink }}>
                {section.heading}
              </h4>
            </header>
            <div className="space-y-2.5 px-2.5 py-3">
              {section.items.map(({ block, key }) => (
                <BlockBody key={key} block={block} toneIndex={section.toneIndex} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}

function Sheet({ sheet }: { sheet: RoadSheet }) {
  const stageCols = 'sm:grid-cols-2 lg:grid-cols-3';
  const groupCols = 'sm:grid-cols-2 lg:grid-cols-3';
  const cardsOnly = Boolean(sheet.groups?.length) && !sheet.stages && !sheet.blocks;

  return (
    <section className="rounded-lg border px-3 py-3 shadow-sm" style={{ background: '#ffffff', borderColor: '#e5e7eb', color: '#1e293b' }}>
      {!cardsOnly && (
        <>
          <h3 className="text-[15px] font-bold leading-6">{sheet.title}</h3>
          <p className="mt-1 text-[13px] leading-6 text-slate-600">{sheet.summary}</p>
        </>
      )}
      {sheet.banner && (
        <p className="mt-3 rounded-md border px-3 py-1.5 text-center text-[13px] font-semibold leading-6" style={{ borderColor: '#cbd5e1', background: '#f8fafc' }}>
          {sheet.banner}
        </p>
      )}
      {sheet.callout && (
        <p className="mt-3 rounded-md px-3 py-2 text-[12px] leading-5" style={{ background: '#ecfeff', color: '#155e75' }}>
          {sheet.callout}
        </p>
      )}
      {sheet.bar && (
        <div className="mt-3">
          {sheet.barLabel && <p className="mb-1 text-[11px] font-semibold text-slate-500">{sheet.barLabel}</p>}
          <div className="flex flex-wrap items-center gap-1.5">
            {sheet.bar.map((item, index) => (
              <span key={item} className="inline-flex items-center gap-1.5">
                <span className="rounded-md px-2.5 py-1 text-[12px]" style={{ background: '#fde68a', color: '#78350f' }}>
                  <span className="font-semibold">{item}</span>
                  {roadmapMeanings[item] && <span className="font-normal"> {roadmapMeanings[item]}</span>}
                </span>
                {index < sheet.bar!.length - 1 && <span className="text-slate-400">→</span>}
              </span>
            ))}
          </div>
        </div>
      )}
      {sheet.stages && (
        <div className={`mt-3 grid grid-cols-1 gap-2 ${stageCols}`}>
          {sheet.stages.map((stage) => (
            <article key={stage.step} className="rounded-lg border px-2.5 py-2" style={{ borderColor: '#e5e7eb' }}>
              <p className="text-[12px] font-bold text-cyan-700">
                {stage.step}단계 · {stage.title}
              </p>
              <ul className="mt-1 space-y-1">
                {stage.items.map((item) => (
                  <TopicLine key={item} name={item} />
                ))}
              </ul>
            </article>
          ))}
        </div>
      )}
      {sheet.groups && (
        <div className={`grid grid-cols-1 gap-2 ${cardsOnly ? '' : 'mt-3'} ${groupCols}`}>
          {sheet.groups.map((box) => (
            <Box key={box.title} box={box} />
          ))}
        </div>
      )}
      {sheet.blocks && <Blocks blocks={sheet.blocks} />}
      {sheet.footer && <p className="mt-3 text-[12px] leading-5 text-slate-500">{sheet.footer}</p>}
    </section>
  );
}

export function ChapterRoadmap({
  slug,
  data,
  showHeading = true,
}: {
  slug: string;
  data?: ChapterRoadmapData;
  showHeading?: boolean;
}) {
  const roadmap = data ?? chapterRoadmaps[slug];
  if (!roadmap) return null;

  return (
    <section id={`roadmap-${slug}`}>
      {showHeading && (
        <h2 className="flex flex-wrap items-baseline gap-x-2 gap-y-1" style={{ color: 'var(--text-primary)' }}>
          <span className="text-2xl font-bold">{roadmap.title}</span>
          <span className="text-sm font-normal leading-6" style={{ color: 'var(--text-secondary)' }}>
            {roadmap.lead}
          </span>
        </h2>
      )}
      <div className={`flex flex-col gap-3 ${showHeading ? 'mt-3' : ''}`}>
        {roadmap.sheets.map((sheet) => (
          <Sheet key={sheet.title} sheet={sheet} />
        ))}
      </div>
    </section>
  );
}
