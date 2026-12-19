'use client';

import { useParams } from 'next/navigation';
import { AllRoadmapsView } from '../all-roadmaps-view';
import { ChapterRoadmap } from '../chapter-roadmap';
import { Study3ChapterHeader } from '../chapter-header';
import { SkimPiecesView } from '../skim-pieces-view';
import { getStudy3TocItem, isRoadmapsSlug, piecesVariant } from '../toc';

export default function Study3ChapterPage() {
  const params = useParams<{ slug: string }>();
  const item = getStudy3TocItem(params.slug);
  const variant = piecesVariant(params.slug);
  const roadmaps = isRoadmapsSlug(params.slug);
  const wide = Boolean(variant || roadmaps);

  return (
    <div className="h-full overflow-y-auto" style={{ background: 'var(--bg-primary)' }}>
      <div className={`mx-auto w-full px-3 ${wide ? 'max-w-none py-5' : 'max-w-7xl py-8'}`}>
        <Study3ChapterHeader slug={params.slug} mode="roadmap" />
        {!item ? (
          <p style={{ color: 'var(--text-secondary)' }}>없는 목차입니다.</p>
        ) : variant ? (
          <SkimPiecesView variant={variant} />
        ) : roadmaps ? (
          <AllRoadmapsView />
        ) : (
          <ChapterRoadmap slug={params.slug} showHeading={false} />
        )}
      </div>
    </div>
  );
}
