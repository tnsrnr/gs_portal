'use client';

import { useRouter } from 'next/navigation';
import { ArrowLeft, Folder } from 'lucide-react';
import { study3Keywords } from './keywords';
import { study3SkimCount } from './skim';
import { study3SkimPieceCount } from './skim-pieces';
import { study3Toc } from './toc';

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
              목차를 누르면 로드맵이 열립니다. 13은 스키밍, 14는 칸 안을 조각으로 나눕니다.
            </p>
          </div>
          <ul>
            {study3Toc.map((item) => {
              const count =
                item.slug === 'story' ? study3SkimCount : item.slug === 'pieces' ? study3SkimPieceCount : study3Keywords[item.slug]?.length ?? 0;
              return (
                <li key={item.slug}>
                  <button
                    type="button"
                    onClick={() => router.push(`/study3/${item.slug}`)}
                    className="flex w-full items-center gap-3 border-b px-5 py-3 text-left transition-colors last:border-b-0 hover:bg-black/5"
                    style={{ borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
                  >
                    <Folder className="h-5 w-5 shrink-0 text-cyan-600" fill="currentColor" />
                    <span className="min-w-0 flex-1 text-[15px]">{item.label}</span>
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
