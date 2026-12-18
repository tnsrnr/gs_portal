import { study3OnlyToc, studyToc, type TocItem } from '../study2/toc';
import type { PiecesVariant } from './skim-pieces-view';

/** 학습 3 목차: 로드맵·학습 모음을 붙인다. */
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

export function isRoadmapsSlug(slug: string) {
  return slug === 'roadmaps';
}

export function isSkimSlug(slug: string) {
  return piecesVariant(slug) !== null;
}

/** 키워드 탭이 없는 모음 목차(로드맵·학습). */
export function isCollectionSlug(slug: string) {
  return isSkimSlug(slug) || isRoadmapsSlug(slug);
}
