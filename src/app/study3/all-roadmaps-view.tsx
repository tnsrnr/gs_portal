'use client';

import { studyToc } from '../study2/toc';
import { ChapterRoadmap } from './chapter-roadmap';

export function AllRoadmapsView() {
  return (
    <section className="break-keep">
      <div className="flex flex-col gap-8">
        {studyToc.map((item) => (
          <div key={item.slug}>
            <ChapterRoadmap slug={item.slug} />
          </div>
        ))}
      </div>
    </section>
  );
}
