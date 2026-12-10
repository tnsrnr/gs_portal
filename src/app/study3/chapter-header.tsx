'use client';

import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { getStudy3TocItem, isSkimSlug } from './toc';

export function Study3ChapterHeader({ slug, mode }: { slug: string; mode: 'keywords' | 'roadmap' }) {
  const router = useRouter();
  const item = getStudy3TocItem(slug);
  const skim = isSkimSlug(slug);

  return (
    <div className={skim ? 'mb-3' : 'mb-6'}>
      <button
        type="button"
        onClick={() => router.push('/study3')}
        className="inline-flex w-fit items-center gap-2 rounded-full border px-3 py-2 text-sm"
        style={{
          background: 'var(--bg-tertiary)',
          borderColor: 'var(--border-color)',
          color: 'var(--text-secondary)',
        }}
      >
        <ArrowLeft className="h-4 w-4" />
        학습 목차
      </button>
      {item && (
        <div className={`flex flex-wrap items-center gap-3 ${skim ? 'mt-2' : 'mt-4'}`}>
          <h1 className={`font-bold ${skim ? 'text-xl' : 'text-2xl'}`} style={{ color: 'var(--text-primary)' }}>
            {item.label}
          </h1>
          {!skim && (
            <div className="flex rounded-full border p-1" style={{ borderColor: 'var(--border-color)' }}>
              <button
                type="button"
                onClick={() => router.push(`/study3/${slug}`)}
                className="rounded-full px-3 py-1.5 text-sm font-medium"
                style={{
                  background: mode === 'roadmap' ? '#0891b2' : 'transparent',
                  color: mode === 'roadmap' ? '#ffffff' : 'var(--text-secondary)',
                }}
              >
                로드맵
              </button>
              <button
                type="button"
                onClick={() => router.push(`/study3/${slug}/keywords`)}
                className="rounded-full px-3 py-1.5 text-sm font-medium"
                style={{
                  background: mode === 'keywords' ? '#0891b2' : 'transparent',
                  color: mode === 'keywords' ? '#ffffff' : 'var(--text-secondary)',
                }}
              >
                키워드
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
