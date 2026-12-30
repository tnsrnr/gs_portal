import type { SkimLine } from '../skim';
import strategy from './strategy.json';
import software from './software.json';
import service from './service.json';
import network from './network.json';
import security from './security.json';
import data from './data.json';
import ai from './ai.json';
import system from './system.json';
import algorithm from './algorithm.json';
import os from './os.json';
import structure from './structure.json';

// 학습 목록에서 중복을 제거한 키워드 이름을 기준으로 2레벨 풀이를 연결한다.
const definitions: Record<string, string> = {
  ...strategy, ...software, ...service, ...network, ...security, ...data,
  ...ai, ...system, ...algorithm, ...os, ...structure,
};

export function level3Definition(line: Pick<SkimLine, 'head' | 'definition'>): string {
  return definitions[line.head] ?? line.definition;
}
