import { study3OnlyToc, studyToc, type TocItem } from '../study2/toc';
import type { PiecesVariant } from './skim-pieces-view';

/** 학습 3 목차: 13.한 이야기로는 빼고, 13~14.조각으로를 붙인다. */
export const study3Toc: TocItem[] = [...studyToc.filter((item) => item.slug !== 'story'), ...study3OnlyToc];

export function getStudy3TocItem(slug: string) {
  return study3Toc.find((item) => item.slug === slug);
}

const PIECES_VARIANT: Record<string, PiecesVariant> = {
  pieces: 'base',
  'pieces-notes': 'notes',
};

export function piecesVariant(slug: string): PiecesVariant | null {
  return PIECES_VARIANT[slug] ?? null;
}

export function isSkimSlug(slug: string) {
  return piecesVariant(slug) !== null;
}
