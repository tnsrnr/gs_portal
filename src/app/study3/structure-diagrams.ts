import { structureExplanations } from './structure-explanations';
import { aiDiagrams } from './structure-diagrams-ai';
import { appDiagrams } from './structure-diagrams-app';
import { coreDiagrams } from './structure-diagrams-core';
import { dataDiagrams } from './structure-diagrams-data';
import { netDiagrams } from './structure-diagrams-net';
import { secDiagrams } from './structure-diagrams-sec';
import {
  assertDiagrams,
  diagramKeywordIds,
  diagramsForKeyword,
  keywordCatalog,
  uncoveredKeywords,
  type StructureDiagram,
} from './structure-model';

export const structureDiagrams: StructureDiagram[] = [
  ...appDiagrams,
  ...netDiagrams,
  ...secDiagrams,
  ...dataDiagrams,
  ...aiDiagrams,
  ...coreDiagrams,
].map((diagram) => {
  const extra = structureExplanations[diagram.id];
  if (!extra || diagram.explain) return diagram;
  return { ...diagram, explain: extra.explain, beginner: extra.beginner };
});

assertDiagrams(structureDiagrams);

export const structureDiagramById = new Map(structureDiagrams.map((diagram) => [diagram.id, diagram]));

export const structureCoveredCount = new Set(structureDiagrams.flatMap((diagram) => diagramKeywordIds(diagram))).size;

export const structureUncovered = uncoveredKeywords(structureDiagrams);

export function structureDiagramsOf(head: string) {
  return diagramsForKeyword(structureDiagrams, head);
}

export { keywordCatalog };
