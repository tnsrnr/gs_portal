export type Tone = 'amber' | 'blue' | 'green' | 'slate' | 'rose';

export type RoadBox = {
  title: string;
  lead?: string;
  tone: Tone;
  items: string[];
};

export type RoadStage = {
  step: string;
  title: string;
  items: string[];
};

/** 읽는 순서처럼 긴 설명을 담는 블록. */
export type RoadBlock =
  | { type: 'p'; text: string }
  | { type: 'h'; text: string }
  | { type: 'flow'; items: { num: string; title: string; terms: string; body: string }[] }
  | {
      type: 'area';
      title: string;
      lead: string;
      rows: { term: string; meaning: string }[];
      question: string;
      example: string;
    }
  | { type: 'compare'; rows: { pair: string; diff: string; note?: string }[] }
  | { type: 'questions'; items: { num: string; title: string; q: string }[] }
  | { type: 'ol'; items: string[] };

export type RoadSheet = {
  title: string;
  summary?: string;
  banner?: string;
  stages?: RoadStage[];
  groups?: RoadBox[];
  blocks?: RoadBlock[];
  callout?: string;
  bar?: string[];
  barLabel?: string;
  footer?: string;
};

export type ChapterRoadmapData = {
  title: string;
  lead: string;
  sheets: RoadSheet[];
};

export { study3Roadmaps as chapterRoadmaps } from './study3-roadmaps';
