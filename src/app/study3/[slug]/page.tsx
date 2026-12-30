'use client';

import { redirect, useParams } from 'next/navigation';
import { Study3ChapterHeader } from '../chapter-header';
import { SkimPiecesView } from '../skim-pieces-view';
import { getStudy3TocItem, piecesVariant } from '../toc';
import { getTocItem } from '../../study2/toc';

export default function Study3ChapterPage() {
  const params = useParams<{ slug: string }>();
  if (params.slug === 'roadmaps') redirect('/study3/pieces');
  if (getTocItem(params.slug)) redirect(`/study3/${params.slug}/keywords`);
  const item = getStudy3TocItem(params.slug);
  const variant = piecesVariant(params.slug);

  return (
    <div className="h-full overflow-y-auto" style={{ background: 'var(--bg-primary)' }}>
      <div className={`mx-auto w-full px-3 ${variant ? 'max-w-none py-5' : 'max-w-7xl py-8'}`}>
        <Study3ChapterHeader slug={params.slug} />
        {!item ? (
          <p style={{ color: 'var(--text-secondary)' }}>없는 목차입니다.</p>
        ) : variant ? (
          <SkimPiecesView variant={variant} />
        ) : (
          <p style={{ color: 'var(--text-secondary)' }}>없는 목차입니다.</p>
        )}
      </div>
    </div>
  );
}
