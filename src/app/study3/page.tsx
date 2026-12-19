'use client';

import { useRouter } from 'next/navigation';
import { ArrowLeft, Folder } from 'lucide-react';
import { studyToc } from '../study2/toc';
import { study3Keywords } from './keywords';
import { study3SkimPieceCount } from './skim-pieces';
import { chapterRoadmaps } from './chapter-roadmaps';
import { isRoadmapsSlug, piecesVariant, study3Toc } from './toc';

export default function Study3IndexPage() {
  const router = useRouter();

  return (
    <div className="h-full overflow-y-auto" style={{ background: 'var(--bg-primary)' }}>
      <div className="mx-auto flex min-h-full w-full max-w-xl flex-col px-4 py-8">
        <button
          type="button"
          onClick={() => router.push('/')}
          className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border px-3 py-2 text-sm"
          style={{
            background: 'var(--bg-tertiary)',
            borderColor: 'var(--border-color)',
            color: 'var(--text-secondary)',
          }}
        >
          <ArrowLeft className="h-4 w-4" />
          홈
        </button>

        <div
          className="overflow-hidden rounded-2xl border shadow-sm"
          style={{ background: 'var(--bg-card)', borderColor: 'var(--border-color)' }}
        >
          <div className="border-b px-5 py-4" style={{ borderColor: 'var(--border-color)' }}>
            <h1 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
              학습 목차
            </h1>
            <p className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>
              목차를 누르면 해당 화면이 열립니다. 로드맵은 전 과목 모음, 학습은 키워드 조각 모음입니다.
            </p>
          </div>
          <ul>
            {study3Toc.map((item) => {
              const count = piecesVariant(item.slug)
                ? study3SkimPieceCount
                : isRoadmapsSlug(item.slug)
                  ? studyToc.length
                  : study3Keywords[item.slug]?.length ?? 0;
              return (
                <li key={item.slug}>
                  <button
                    type="button"
                    onClick={() => router.push(`/study3/${item.slug}`)}
                    className="flex w-full items-center gap-3 border-b px-5 py-3 text-left transition-colors last:border-b-0 hover:bg-black/5"
                    style={{ borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
                  >
                    <Folder className="h-5 w-5 shrink-0 text-cyan-600" fill="currentColor" />
                    <span className="min-w-0 flex-1">
                      <span className="text-[15px]">{item.label}</span>
                      {chapterRoadmaps[item.slug]?.lead && (
                        <span className="mt-0.5 block text-[12px] font-normal leading-5" style={{ color: 'var(--text-secondary)' }}>
                          {chapterRoadmaps[item.slug].lead}
                        </span>
                      )}
                    </span>
                    <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                      {`${count}개`}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
