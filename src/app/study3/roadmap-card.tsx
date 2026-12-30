import type { ReactNode } from 'react';
import type { Tone } from './chapter-roadmaps';

const tones = {
  amber: { background: '#fff7ed', borderColor: '#fdba74', color: '#9a3412' },
  blue: { background: '#eff6ff', borderColor: '#93c5fd', color: '#1e40af' },
  green: { background: '#f0fdf4', borderColor: '#86efac', color: '#166534' },
  slate: { background: '#f8fafc', borderColor: '#cbd5e1', color: '#334155' },
  rose: { background: '#fff1f2', borderColor: '#fda4af', color: '#9f1239' },
} satisfies Record<Tone, React.CSSProperties>;

export const roadmapTones = Object.keys(tones) as Tone[];
export const roadmapGrid = 'grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3';

export function RoadmapHeading({ title, lead }: { title: string; lead: string }) {
  return (
    <h2 className="flex flex-wrap items-baseline gap-x-2 gap-y-1" style={{ color: 'var(--text-primary)' }}>
      <span className="text-2xl font-bold">{title}</span>
      <span className="text-sm font-normal leading-6" style={{ color: 'var(--text-secondary)' }}>
        {lead}
      </span>
    </h2>
  );
}

export function RoadmapCard({
  tone, title, lead, children, heading: Heading = 'h4',
}: {
  tone: Tone;
  title: string;
  lead?: string;
  children: ReactNode;
  heading?: 'h3' | 'h4';
}) {
  const { background, color, borderColor } = tones[tone];
  return (
    <article className="min-w-0 overflow-hidden rounded-lg border bg-white" style={{ borderColor }}>
      <Heading
        className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 px-2.5 py-1.5 leading-5"
        style={{ background, color }}
      >
        <span className="text-[13px] font-bold">{title}</span>
        {lead && <span className="text-[11px] font-normal opacity-80">{lead}</span>}
      </Heading>
      {children}
    </article>
  );
}
