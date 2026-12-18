'use client';

import { studyToc } from '../study2/toc';
import { ChapterRoadmap } from './chapter-roadmap';

export function AllRoadmapsView() {
  return (
    <section className="break-keep">
      <p className="text-sm font-semibold text-cyan-700">로드맵 모음</p>
      <h2 className="mt-1 text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>
        전 과목 로드맵
      </h2>
      <p className="mt-1 text-sm leading-6" style={{ color: 'var(--text-secondary)' }}>
        1~12 대분류 로드맵을 한곳에서 이어서 봅니다. 위 바로가기로 원하는 과목으로 이동합니다.
      </p>

      <nav className="sticky top-0 z-10 mt-3 -mx-1 overflow-x-auto bg-[var(--bg-primary)]/95 px-1 py-2 backdrop-blur">
        <ul className="flex w-max gap-1.5">
          {studyToc.map((item) => (
            <li key={item.slug}>
              <a
                href={`#roadmap-${item.slug}`}
                className="inline-flex rounded-full border px-2.5 py-1 text-[12px] font-semibold text-slate-700 hover:border-cyan-500 hover:bg-cyan-50 hover:text-cyan-800"
                style={{ borderColor: 'var(--border-color)', background: 'var(--bg-card)' }}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mt-2 flex flex-col gap-8">
        {studyToc.map((item) => (
          <div key={item.slug} className="scroll-mt-14">
            <ChapterRoadmap slug={item.slug} />
          </div>
        ))}
      </div>
    </section>
  );
}
