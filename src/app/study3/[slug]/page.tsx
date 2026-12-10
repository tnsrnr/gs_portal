'use client';

import { useParams } from 'next/navigation';
import { ChapterRoadmap } from '../chapter-roadmap';
import { Study3ChapterHeader } from '../chapter-header';
import { SkimPiecesView } from '../skim-pieces-view';
import { SkimView } from '../skim-view';
import { getStudy3TocItem, isSkimSlug } from '../toc';

export default function Study3ChapterPage() {
  const params = useParams<{ slug: string }>();
  const item = getStudy3TocItem(params.slug);
  const skim = isSkimSlug(params.slug);

  return (
    <div className="h-full overflow-y-auto" style={{ background: 'var(--bg-primary)' }}>
      <div className={`mx-auto w-full max-w-7xl px-3 ${skim ? 'py-5' : 'py-8'}`}>
        <Study3ChapterHeader slug={params.slug} mode="roadmap" />
        {!item ? (
          <p style={{ color: 'var(--text-secondary)' }}>없는 목차입니다.</p>
        ) : params.slug === 'story' ? (
          <SkimView />
        ) : params.slug === 'pieces' ? (
          <SkimPiecesView />
        ) : (
          <ChapterRoadmap slug={params.slug} />
        )}
      </div>
    </div>
  );
}
