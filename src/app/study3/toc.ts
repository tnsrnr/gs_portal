import { study3OnlyToc, studyToc, type TocItem } from '../study2/toc';

export const study3Toc: TocItem[] = [...studyToc, ...study3OnlyToc];

export function getStudy3TocItem(slug: string) {
  return study3Toc.find((item) => item.slug === slug);
}

export function isSkimSlug(slug: string) {
  return slug === 'story' || slug === 'pieces';
}
