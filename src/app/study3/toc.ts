import { study3OnlyToc, studyToc, type TocItem } from '../study2/toc';
import type { PiecesVariant } from './skim-pieces-view';

/** 과목별 목차 뒤에 전 과목 학습을 붙인다. */
export const study3Toc: TocItem[] = [...studyToc, ...study3OnlyToc];

export function getStudy3TocItem(slug: string) {
  return study3Toc.find((item) => item.slug === slug);
}

const PIECES_VARIANT: Record<string, PiecesVariant> = {
  pieces: 'notes',
};

export function piecesVariant(slug: string): PiecesVariant | null {
  return PIECES_VARIANT[slug] ?? null;
}

/** 과목별 탭이 없는 학습 모음. */
export function isCollectionSlug(slug: string) {
  return piecesVariant(slug) !== null;
}
