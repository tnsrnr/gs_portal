'use client';

import type { ReactNode } from 'react';
import { ArrowDown, B, Bullets, Divider, Figure, GtpDialog, P, Table, Title } from './gtp-datastructure';

const IMG = '/images/gpt-algo';

function FlowStep({ bg, color, title, detail, question }: { bg: string; color: string; title: string; detail: string; question: string }) {
  return (
    <div className="flex flex-col items-center gap-1 rounded-lg p-3 text-center" style={{ background: bg }}>
      <p className="text-[16px] font-semibold leading-7 text-[#0d0d0d]">{title}</p>
      <p className="text-[14px] leading-6" style={{ color }}>
        {detail}
      </p>
      <p className="text-[12px] leading-5" style={{ color }}>
        {question}
      </p>
    </div>
  );
}

function MathBlock({ children }: { children: ReactNode }) {
  return <div className="py-1 text-center font-serif text-[18px] italic leading-8 text-[#0d0d0d]">{children}</div>;
}

function MathInline({ children }: { children: ReactNode }) {
  return <span className="font-serif italic">{children}</span>;
}

const FLOW = [
  ['문제 해결 전략', '분할정복 → 그리디 → 동적계획법 → 백트래킹', '문제를 어떤 방식으로 풀 것인가?'],
  ['효율성 분석', 'Big-O → 시간복잡도 → 공간복잡도', '얼마나 빠르고 적은 자원으로 해결하는가?'],
  ['데이터 정렬', 'Bubble → Selection → Insertion → Shell → Quick', '데이터를 어떻게 정렬할 것인가?'],
  ['관계 탐색', 'DFS → BFS → Dijkstra → Bellman-Ford → A* → Floyd-Warshall', '관계와 최적 경로를 어떻게 찾을 것인가?'],
  ['네트워크 최적화', 'MST → Prim → Kruskal', '전체 연결 비용을 어떻게 최소화할 것인가?'],
  ['데이터 효율화', 'Huffman → RLE → LZW → MPEG 계열', '저장 공간과 전송량을 어떻게 줄일 것인가?'],
  ['검색 효율화', 'Hash Function → Hash Table → Collision Resolution', '데이터를 어떻게 빠르게 검색할 것인가?'],
];

export function GptAlgoDialog({ onClose }: { onClose: () => void }) {
  return (
    <GtpDialog label="gpt 알고리즘 흐름 설명" onClose={onClose}>
      <Title size="xl">10. 알고리즘 (Algorithm)</Title>
      <P>
        <B>핵심 개념: 문제를 어떻게 효율적으로 해결할 것인가?</B>
      </P>
      <P>알고리즘은 주어진 문제를 해결하기 위한 명확하고 유한한 절차다. 입력을 받아 정해진 규칙에 따라 처리하고 원하는 결과를 출력한다.</P>
      <P>정보관리기술사 관점에서는 알고리즘을 단순히 정렬이나 탐색 방법으로 암기하면 안 된다.</P>
      <P>
        <B>문제 정의 → 해결 전략 선택 → 알고리즘 설계 → 복잡도 분석 → 성능 개선</B>
      </P>
      <P>이 흐름으로 이해해야 한다.</P>

      <Title size="lg">1. 전체 학습 흐름</Title>
      <P>현재 41개 항목은 크게 세 영역으로 나뉜다.</P>
      <div className="flex flex-col gap-3 rounded-xl border border-[#e5e5e5] p-3">
        <FlowStep bg="#DCEAFE" color="#243B53" title="① 문제를 푸는 틀" detail="복잡도 → 분할정복 → 그리디 → 동적계획법 → 백트래킹" question="어떤 전략으로 문제를 해결할 것인가?" />
        <ArrowDown />
        <FlowStep bg="#DDF3E5" color="#243B53" title="② 정렬과 그래프" detail="정렬 → 그래프 탐색 → 최단경로 → 최소신장트리" question="데이터를 정렬하고 관계와 경로를 어떻게 찾을 것인가?" />
        <ArrowDown />
        <FlowStep bg="#EEE5FA" color="#49356A" title="③ 압축과 해시" detail="데이터 압축 → 부호화 → 해시 함수 → 충돌 해결" question="데이터 크기를 줄이고 빠르게 검색하려면?" />
      </div>
      <P>
        전체적인 발전 방향은 <B>문제 해결 전략 → 데이터 처리 → 데이터 저장 및 검색 효율화</B>다.
      </P>
      <Divider />

      <Title size="lg">2. 문제를 푸는 틀 (Algorithm Design &amp; Complexity)</Title>
      <P>알고리즘을 공부할 때 가장 먼저 이해해야 하는 영역이다.</P>
      <Title size="md">2-1. 알고리즘과 평가 방법</Title>
      <P>알고리즘은 문제를 해결하는 절차이며, 좋은 알고리즘은 정확하면서도 효율적이어야 한다.</P>
      <Table
        head={['평가 기준', '의미']}
        rows={[
          ['정확성', '원하는 결과를 올바르게 산출하는가?'],
          ['시간 복잡도', '실행 시간이 얼마나 증가하는가?'],
          ['공간 복잡도', '추가 메모리를 얼마나 사용하는가?'],
          ['단순성', '이해하고 구현하기 쉬운가?'],
        ]}
      />
      <Title size="md">2-2. 시간 복잡도와 Big-O</Title>
      <P>입력 데이터의 크기가 증가할 때 연산량이 얼마나 증가하는지를 나타낸다.</P>
      <Figure src={`${IMG}/1.jpg`} ratio="16 / 9" alt="Big-O 시간 복잡도" source="https://medium.com/%40Rare_Breed/big-o-notation-for-tech-babies-ice-cream-analogy-f16a762a9ee5" />
      <Table
        head={['복잡도', '명칭', '예시']}
        rows={[
          ['O(1)', '상수 시간', '배열 인덱스 접근'],
          ['O(log n)', '로그 시간', '이진 탐색'],
          ['O(n)', '선형 시간', '순차 탐색'],
          ['O(n log n)', '선형 로그 시간', '병합 정렬'],
          ['O(n²)', '제곱 시간', '버블 정렬'],
          ['O(2ⁿ)', '지수 시간', '단순 재귀 피보나치'],
        ]}
      />
      <P>Big-O는 입력 크기가 커질 때의 점근적 증가율을 나타내는 상한 표기다. 일반적으로 최악의 경우 성능을 비교할 때 많이 사용한다.</P>
      <P>함께 알아둘 표기법:</P>
      <Bullets items={['O(Big-O): 점근적 상한', 'Ω(Omega): 점근적 하한', 'Θ(Theta): 점근적 타이트 바운드']} />
      <P>
        <B>기술사 핵심:</B> 입력 크기가 커질수록 알고리즘의 복잡도 차이가 시스템 성능과 비용에 큰 영향을 미친다.
      </P>
      <Title size="md">2-3. 알고리즘 설계 기법</Title>
      <P>여기서부터 알고리즘의 핵심이다. 문제의 특성에 따라 해결 전략을 선택한다.</P>
      <Figure src={`${IMG}/2.jpg`} ratio="16 / 9" alt="알고리즘 설계 기법" source="https://www.linkedin.com/pulse/algorithm-design-building-smart-software-vikrant-naik-a8bqf" />
      <Table
        head={['기법', '해결 원리', '대표 사례']}
        rows={[
          ['분할정복', '문제를 나누어 해결하고 합침', '병합 정렬'],
          ['탐욕법', '매 순간 최선의 선택', '크루스칼'],
          ['동적계획법', '중복 계산 결과를 저장', '피보나치'],
          ['재귀', '작은 문제로 자신을 호출', '하노이의 탑'],
          ['백트래킹', '조건에 맞지 않으면 되돌아감', 'N-Queen'],
        ]}
      />
      <P>
        <B>① 분할정복 (Divide and Conquer)</B>
      </P>
      <P>큰 문제를 작은 하위 문제로 나누어 해결하고 결과를 결합한다.</P>
      <Figure src={`${IMG}/3.jpg`} ratio="16 / 9" alt="분할정복" source="https://www.enjoyalgorithms.com/blog/merge-sort-algorithm/" />
      <P>진행 순서:</P>
      <Bullets ordered items={['Divide: 문제 분할', 'Conquer: 하위 문제 해결', 'Combine: 결과 결합']} />
      <P>대표 알고리즘: 병합 정렬, 퀵 정렬, 이진 탐색.</P>
      <P>
        <B>② 탐욕법 (Greedy)</B>
      </P>
      <P>매 단계에서 현재 가장 좋아 보이는 선택을 한다.</P>
      <Figure src={`${IMG}/4.jpg`} ratio="16 / 9" alt="탐욕법" source="https://commons.wikimedia.org/wiki/File%3AGreedy_algorithm_36_cents.svg" />
      <P>예를 들어 최소 비용의 간선을 하나씩 선택해 네트워크를 구성하는 크루스칼 알고리즘이 있다.</P>
      <P>주의할 점은 현재의 최선이 항상 전체 문제의 최적해를 보장하지는 않는다는 것이다. 탐욕 선택 속성과 최적 부분 구조 등의 조건을 확인해야 한다.</P>
      <P>
        <B>③ 동적계획법 (Dynamic Programming)</B>
      </P>
      <P>동일한 하위 문제가 반복될 때 이전에 계산한 결과를 저장하고 재사용한다.</P>
      <Figure src={`${IMG}/5.jpg`} ratio="16 / 9" alt="동적계획법" source="https://sethuram52001.medium.com/dp-introduction-to-dynamic-programming-part-1-90a5e8819879" />
      <P>대표 사례: 피보나치 수열.</P>
      <MathBlock>F(n) = F(n − 1) + F(n − 2)</MathBlock>
      <P>단순 재귀는 동일한 값을 반복 계산하지만, 동적계획법은 계산 결과를 저장한다.</P>
      <Bullets items={['Top-down: 메모이제이션(Memoization)', 'Bottom-up: 타뷸레이션(Tabulation)']} />
      <P>
        <B>④ 재귀 알고리즘 (Recursion)</B>
      </P>
      <P>함수가 자기 자신을 호출하여 작은 문제를 해결하는 방식이다.</P>
      <P>반드시 기저 조건(Base Case)이 있어야 무한 호출을 방지할 수 있다.</P>
      <P>
        <B>⑤ 백트래킹 (Backtracking)</B>
      </P>
      <P>가능한 후보를 탐색하다가 조건을 만족하지 못하면 이전 단계로 되돌아간다.</P>
      <Figure src={`${IMG}/6.jpg`} ratio="16 / 9" alt="백트래킹" source="https://zenn.dev/tmfjw/articles/2029dd5511a3ce" />
      <P>대표 사례:</P>
      <Bullets items={['N-Queen', '미로 찾기', '스도쿠', '조합 및 순열 탐색']} />
      <Title size="md">2-4. 설계 기법의 차이</Title>
      <Table
        head={['구분', '핵심 질문']}
        rows={[
          ['분할정복', '문제를 나누어 독립적으로 풀 수 있는가?'],
          ['그리디', '지금 가장 좋은 선택이 전체 최적해로 이어지는가?'],
          ['동적계획법', '같은 하위 문제가 반복되는가?'],
          ['재귀', '작은 동일 유형의 문제로 표현 가능한가?'],
          ['백트래킹', '여러 후보를 탐색하면서 잘못된 경로를 제거할 수 있는가?'],
        ]}
      />
      <P>기술사에서는 이 다섯 가지의 개념과 적용 조건을 비교하는 것이 중요하다.</P>
      <Title size="md">2-5. 피보나치 수열</Title>
      <P>피보나치는 알고리즘 설계 기법을 설명할 때 사용하는 대표적인 예시다.</P>
      <Bullets items={['재귀: 이전 두 항을 반복 호출', '메모이제이션: 이미 계산한 값 저장', '반복문: 앞에서부터 순서대로 계산']} />
      <P>단순 재귀는 시간복잡도가 지수적으로 증가하지만, 메모이제이션이나 반복문을 사용하면 O(n)으로 개선할 수 있다.</P>
      <Title size="md">2-6. 대기행렬 이론과 Little&apos;s Law</Title>
      <P>알고리즘 영역에 포함되어 있지만 실제로는 시스템 성능과 운영 효율을 분석하는 대기행렬 이론이다.</P>
      <Figure src={`${IMG}/7.jpg`} ratio="16 / 9" alt="대기행렬 이론" source="https://present5.com/queuing-models-waiting-lines-service-configuration/" />
      <P>Little&apos;s Law:</P>
      <MathBlock>L = λW</MathBlock>
      <Table
        head={['기호', '의미']}
        rows={[
          ['L', '시스템 내 평균 작업 수'],
          ['λ', '단위 시간당 평균 도착률'],
          ['W', '시스템 내 평균 체류시간'],
        ]}
      />
      <P>예를 들어 초당 10건의 요청이 들어오고 평균 처리시간이 2초라면:</P>
      <MathBlock>L = 10 × 2 = 20</MathBlock>
      <P>평균적으로 시스템 안에 20건의 요청이 존재한다.</P>
      <P>
        <B>실무 연결:</B> ERP 서버, API 서버, 물류 시스템, 데이터베이스 처리량 및 대기시간 분석.
      </P>
      <Divider />

      <Title size="lg">3. 정렬과 그래프 (Sorting &amp; Graph)</Title>
      <P>이 영역은 데이터를 일정한 순서로 정렬하고, 데이터 사이의 관계를 탐색하며, 최적 경로를 찾는 방법을 학습한다.</P>
      <Title size="md">3-1. 정렬 알고리즘</Title>
      <P>정렬은 주어진 데이터를 특정 기준에 따라 순서대로 재배치하는 것이다.</P>
      <Figure src={`${IMG}/8.jpg`} ratio="16 / 9" alt="정렬 알고리즘" source="https://viblo.asia/p/so-sanh-cac-thuat-toan-sap-xep-YWOZrAyyKQ0" />
      <Table
        head={['정렬', '핵심 원리', '평균 시간복잡도']}
        endAlign={[2]}
        rows={[
          ['Bubble Sort', '인접한 두 원소 비교 및 교환', 'O(n²)'],
          ['Selection Sort', '최솟값을 선택해 앞으로 이동', 'O(n²)'],
          ['Insertion Sort', '정렬된 구간에 새 원소 삽입', 'O(n²)'],
          ['Shell Sort', '간격을 줄이며 부분 정렬', '간격에 따라 다름'],
          ['Quick Sort', '기준값으로 분할 후 재귀 정렬', 'O(n log n)'],
        ]}
      />
      <P>각 정렬의 특징을 구분해 보자.</P>
      <P>
        <B>① Bubble Sort</B>
      </P>
      <P>이웃한 두 원소를 비교해 큰 값을 뒤로 이동한다.</P>
      <Bullets items={['구현이 단순하다.', '평균 및 최악 시간복잡도는 O(n²)이다.', '최선은 조기 종료를 적용하면 O(n)이 가능하다.']} />
      <P>
        <B>② Selection Sort</B>
      </P>
      <P>남은 데이터 중 최솟값을 찾아 맨 앞에 배치한다.</P>
      <Bullets items={['교환 횟수가 적다.', '평균 및 최악 O(n²)이다.']} />
      <P>
        <B>③ Insertion Sort</B>
      </P>
      <P>앞부분은 정렬되어 있다고 보고 새로운 원소를 적절한 위치에 삽입한다.</P>
      <Bullets items={['데이터가 거의 정렬되어 있으면 효율적이다.', '최선 O(n), 평균 및 최악 O(n²)이다.']} />
      <P>
        <B>④ Shell Sort</B>
      </P>
      <P>일정한 간격(Gap)을 두고 삽입 정렬을 수행한 후 간격을 줄여 정렬한다.</P>
      <Bullets items={['삽입 정렬의 단점을 개선한다.', '시간복잡도는 간격을 정하는 방법에 따라 달라진다.']} />
      <P>
        <B>⑤ Quick Sort</B>
      </P>
      <P>기준 원소(Pivot)를 선택해 작은 값과 큰 값으로 분할하고 각각 정렬한다.</P>
      <Bullets items={['평균 O(n log n)', '최악 O(n²)', '일반적으로 제자리 정렬이 가능하다.']} />
      <Title size="md">3-2. 정렬 알고리즘 비교</Title>
      <Table
        head={['알고리즘', '안정성', '제자리 정렬']}
        rows={[
          ['Bubble', '안정', '가능'],
          ['Selection', '일반적으로 불안정', '가능'],
          ['Insertion', '안정', '가능'],
          ['Shell', '일반적으로 불안정', '가능'],
          ['Quick', '일반적으로 불안정', '가능'],
        ]}
      />
      <P>기술사에서는 시간복잡도뿐 아니라 안정성(Stable), 제자리 정렬(In-place), 추가 메모리 사용량까지 비교하면 좋다.</P>
      <Title size="md">3-3. 그래프(Graph)</Title>
      <P>그래프는 객체 사이의 관계를 정점(Vertex)과 간선(Edge)으로 표현하는 자료구조다.</P>
      <Figure src={`${IMG}/9.jpg`} ratio="16 / 9" alt="그래프" source="https://blogs.mathworks.com/deep-learning/2025/02/04/graph-neural-networks-in-matlab/" />
      <Table
        head={['구성 요소', '의미']}
        rows={[
          ['Vertex', '정점, 데이터 객체'],
          ['Edge', '간선, 객체 사이의 연결'],
          ['Directed Graph', '방향이 있는 그래프'],
          ['Undirected Graph', '방향이 없는 그래프'],
          ['Weighted Graph', '간선에 비용이나 가중치 존재'],
        ]}
      />
      <P>실무에서는 네트워크 연결, 물류 운송 경로, 통신망, 업무 프로세스 관계 등을 표현할 수 있다.</P>
      <Title size="md">3-4. 그래프 탐색: DFS와 BFS</Title>
      <P>그래프에서 원하는 정점을 찾거나 모든 정점을 방문하는 방법이다.</P>
      <Figure src={`${IMG}/10.jpg`} ratio="16 / 9" alt="DFS와 BFS" source="https://learngraphtheory.org/articles/graph-algorithms-complexity.html" />
      <Table
        head={['구분', 'DFS', 'BFS']}
        rows={[
          ['정식 명칭', 'Depth First Search', 'Breadth First Search'],
          ['탐색 방식', '깊이 우선', '너비 우선'],
          ['자료구조', '스택 또는 재귀', '큐'],
          ['특징', '한 경로를 끝까지 탐색', '가까운 정점부터 탐색'],
          ['활용', '경로 탐색, 사이클 검사', '무가중치 최단 경로'],
        ]}
      />
      <P>
        <B>DFS:</B> 한 방향으로 계속 내려가다가 더 이상 갈 곳이 없으면 이전 위치로 돌아간다.
      </P>
      <P>
        <B>BFS:</B> 시작 정점에서 가까운 정점부터 층별로 방문한다.
      </P>
      <Title size="md">3-5. 최단 경로 알고리즘</Title>
      <P>그래프에서 출발점부터 목적지까지 이동 비용의 합이 최소가 되는 경로를 찾는다.</P>
      <Figure src={`${IMG}/11.jpg`} ratio="16 / 9" alt="최단 경로 알고리즘" source="https://livephysics.com/cheat-sheets/computer-science-graph-algorithms-bfs-dfs-dijkstra/" />
      <Table
        head={['알고리즘', '핵심 원리', '특징']}
        rows={[
          ['Dijkstra', '가장 가까운 미확정 정점부터 확정', '음수 간선 불가'],
          ['Bellman-Ford', '모든 간선 반복 완화', '음수 간선 가능, 음수 사이클 탐지'],
          ['A*', '실제 비용 + 추정 비용', '휴리스틱 기반 탐색'],
          ['Floyd-Warshall', '모든 정점 쌍의 경로 계산', 'O(n³)'],
        ]}
      />
      <P>
        <B>① Dijkstra</B>
      </P>
      <P>현재까지 확인된 거리 중 가장 짧은 정점을 선택하고 인접 정점의 거리를 갱신한다.</P>
      <Bullets items={['음수 가중치가 없는 그래프에서 사용한다.', '최단 경로 문제의 대표 알고리즘이다.']} />
      <P>
        <B>② Bellman-Ford</B>
      </P>
      <P>모든 간선을 반복해서 확인하면서 최단 거리를 갱신한다.</P>
      <Bullets items={['음수 가중치를 처리할 수 있다.', '음수 사이클 존재 여부도 확인할 수 있다.']} />
      <P>
        <B>③ A*</B>
      </P>
      <P>현재까지 이동한 실제 비용과 목적지까지의 예상 비용을 합산해 탐색한다.</P>
      <MathBlock>f(n) = g(n) + h(n)</MathBlock>
      <Bullets
        items={[
          <><MathInline>g(n)</MathInline>: 시작점부터 현재 노드까지 실제 비용</>,
          <><MathInline>h(n)</MathInline>: 현재 노드부터 목표까지의 추정 비용</>,
          <><MathInline>f(n)</MathInline>: 전체 예상 비용</>,
        ]}
      />
      <P>휴리스틱이 적절하면 목표에 더 효율적으로 접근할 수 있다.</P>
      <P>
        <B>④ Floyd-Warshall</B>
      </P>
      <P>모든 정점 사이의 최단 거리를 구하는 알고리즘이다.</P>
      <P>중간 경유 정점을 하나씩 허용하면서 최단 거리를 갱신한다.</P>
      <Bullets items={['시간복잡도 O(n³)', '모든 정점 쌍의 최단 경로 계산', '음수 간선도 처리 가능하지만 음수 사이클이 없어야 최단 경로가 정의된다.']} />
      <Title size="md">3-6. 최소 신장 트리(MST)</Title>
      <P>최소 신장 트리는 모든 정점을 연결하면서 간선의 가중치 합을 최소화하는 트리다.</P>
      <Figure
        src={`${IMG}/12.jpg`}
        ratio="16 / 9"
        alt="최소 신장 트리"
        source="https://bokji-dream.kr/entry/%ED%81%AC%EB%A3%A8%EC%8A%A4%EC%B9%BCKruskal-vs-%ED%94%84%EB%A6%BCPrim-%EC%95%8C%EA%B3%A0%EB%A6%AC%EC%A6%98-%EC%B5%9C%EC%86%8C-%EC%8B%A0%EC%9E%A5-%ED%8A%B8%EB%A6%AC-%EB%B9%84%EA%B5%90"
      />
      <P>핵심 조건:</P>
      <Bullets items={['모든 정점을 연결한다.', '사이클이 없어야 한다.', '정점이 V개라면 간선은 V-1개다.', '간선 가중치의 합이 최소여야 한다.']} />
      <P>
        <B>① Prim 알고리즘</B>
      </P>
      <P>이미 구성된 트리에서 가장 비용이 적은 간선을 선택해 새로운 정점을 추가한다.</P>
      <P>
        <B>② Kruskal 알고리즘</B>
      </P>
      <P>전체 간선을 비용이 낮은 순서로 정렬하고, 사이클을 만들지 않는 간선만 선택한다.</P>
      <Table
        head={['구분', 'Prim', 'Kruskal']}
        rows={[
          ['시작', '임의의 정점', '전체 간선'],
          ['선택', '현재 트리에 연결되는 최소 간선', '전체에서 최소 간선'],
          ['핵심', '정점 확장', '간선 선택'],
          ['주요 자료구조', '우선순위 큐', 'Union-Find'],
        ]}
      />
      <Title size="md">3-7. 최단 경로와 최소 신장 트리 차이</Title>
      <P>이 부분은 반드시 구분해야 한다.</P>
      <Table
        head={['구분', '최단 경로', '최소 신장 트리']}
        rows={[
          ['목적', '출발점과 목적지 사이 최소 비용', '모든 정점 연결 비용 최소'],
          ['기준', '경로 비용', '전체 간선 비용'],
          ['대표 알고리즘', 'Dijkstra, Bellman-Ford', 'Prim, Kruskal'],
          ['결과', '최적 이동 경로', '최소 비용 연결망'],
        ]}
      />
      <P>예를 들어 물류 배송 차량의 이동 경로를 최적화하는 것은 최단 경로 문제이고, 여러 물류 거점을 최소 비용으로 연결하는 것은 최소 신장 트리 문제다.</P>
      <Divider />

      <Title size="lg">4. 압축과 해시 (Compression &amp; Hash)</Title>
      <P>마지막 영역은 데이터를 효율적으로 저장하고 검색하기 위한 기술이다.</P>
      <P>
        앞의 정렬과 그래프가 데이터를 처리하고 탐색하는 방법이었다면, 이 영역은 <B>저장 공간을 줄이고 데이터 접근 속도를 높이는 방법</B>이다.
      </P>
      <Title size="md">4-1. 데이터 압축 기술</Title>
      <P>압축은 데이터에 존재하는 중복이나 불필요한 정보를 줄여 저장 공간과 전송량을 감소시키는 기술이다.</P>
      <Figure
        src={`${IMG}/13.jpg`}
        ratio="16 / 9"
        alt="데이터 압축"
        source="https://www.revisiondojo.com/ib/ib-computer-science/ib-computer-science-319-data-compression-in-transmission/notes"
      />
      <Table
        head={['구분', '무손실 압축', '손실 압축']}
        rows={[
          ['데이터 복원', '원본 그대로 복원', '원본과 완전히 동일하지 않음'],
          ['특징', '정보 손실 없음', '일부 정보 제거'],
          ['활용', '문서, 프로그램, 데이터', '이미지, 음성, 동영상'],
          ['대표 기술', 'Huffman, LZW, RLE', 'JPEG, MP3, 손실 동영상 압축'],
        ]}
      />
      <Title size="md">4-2. 무손실 압축 알고리즘</Title>
      <P>
        <B>① Huffman Coding</B>
      </P>
      <P>문자나 기호의 출현 빈도에 따라 비트 길이를 다르게 부여하는 압축 기법이다.</P>
      <Figure
        src={`${IMG}/14.jpg`}
        ratio="16 / 9"
        alt="허프만 코딩"
        source="https://maximiliandu.com/course_notes/Algorithms/Algorithms/Notes/Greedy%20Algorithms%20b98fea4fe794465086aa5aadf6ccca89.html"
      />
      <Bullets items={['빈도가 높은 기호에는 짧은 코드 부여', '빈도가 낮은 기호에는 긴 코드 부여', '접두어 코드(Prefix Code)를 사용해 모호성 방지']} />
      <P>
        <B>② RLE (Run Length Encoding)</B>
      </P>
      <P>동일한 데이터가 연속적으로 반복되는 횟수를 저장하는 압축 방식이다.</P>
      <P>예시:</P>
      <div className="overflow-hidden rounded-xl bg-[#f4f4f4]">
        <div className="px-4 pt-2 text-[12px] text-[#8f8f8f]">text</div>
        <pre className="overflow-x-auto px-4 pb-3 pt-1 font-mono text-[14px] leading-6 text-[#0d0d0d]">{'원본: AAAAABBBCCDDDD\n\n압축: A5B3C2D4'}</pre>
      </div>
      <P>동일한 값이 연속되는 데이터에서 효과적이다.</P>
      <P>
        <B>③ LZW</B>
      </P>
      <P>반복되는 문자열을 사전(Dictionary)에 등록하고 사전의 코드로 대체하는 사전 기반 무손실 압축이다.</P>
      <Title size="md">4-3. 이미지 및 동영상 압축</Title>
      <P>이미지는 공간적 중복성을 줄이고, 동영상은 여기에 시간적 중복성까지 줄여 압축한다.</P>
      <Figure src={`${IMG}/15.jpg`} ratio="16 / 9" alt="이미지 및 동영상 압축" source="https://www.slideshare.net/slideshow/how-ai-research-is-enabling-nextgen-codecs/249738109" />
      <Table
        head={['기술', '설명']}
        rows={[
          ['정지 화상', '한 장의 이미지 압축'],
          ['MPEG', '동영상·오디오 압축 표준 및 관련 표준군'],
          ['H.264', '널리 사용되는 동영상 압축 표준'],
          ['HEVC', 'H.265, 고효율 동영상 압축 표준'],
          ['MPEG-H', '차세대 미디어 관련 MPEG 표준군'],
          ['ITU-T', '영상 부호화 등 통신 관련 국제 표준 권고'],
        ]}
      />
      <P>여기서 구분할 점은 MPEG는 표준화 그룹과 표준군을 가리키는 명칭이고, H.264와 HEVC는 구체적인 영상 부호화 표준이라는 것이다.</P>
      <Divider />
      <Title size="md">4-4. 해시(Hash)</Title>
      <P>해시는 데이터를 빠르게 검색하기 위해 입력 키를 일정한 주소 또는 인덱스로 변환하는 기법이다.</P>
      <Figure src={`${IMG}/16.jpg`} ratio="16 / 9" alt="해시 테이블" source="https://www.bosscoderacademy.com/blog/beginners-guide-to-data-structures-and-algorithms" />
      <P>일반적인 동작:</P>
      <Bullets ordered items={['검색할 키 입력', '해시 함수 실행', '해시 주소 계산', '해당 위치에서 데이터 검색']} />
      <P>예를 들어 해시 테이블 크기가 10이고 나머지 연산을 사용한다면:</P>
      <MathBlock>h(k) = k mod 10</MathBlock>
      <P>키가 123이면 해시 주소는 3이다.</P>
      <Title size="md">4-5. 해시 함수 종류</Title>
      <P>목차에 있는 해시 함수는 키를 주소로 변환하는 계산 방법이다.</P>
      <Table
        head={['종류', '핵심 원리']}
        rows={[
          ['나눗셈법', '키를 테이블 크기로 나눈 나머지'],
          ['폴딩법', '키를 여러 부분으로 나누어 합산'],
          ['중간제곱법', '키를 제곱한 뒤 중간 부분 추출'],
          ['기수 변환법', '특정 진법으로 변환해 주소 계산'],
        ]}
      />
      <P>해시 함수의 목적은 키를 해시 테이블의 위치에 균등하게 분산시키는 것이다.</P>
      <Title size="md">4-6. 해시 충돌(Hash Collision)</Title>
      <P>서로 다른 키가 동일한 해시 주소로 변환되는 현상이다.</P>
      <P>예를 들어:</P>
      <MathBlock>h(123) = 3, &emsp;h(153) = 3</MathBlock>
      <P>서로 다른 데이터가 같은 위치를 가리키므로 충돌 해결 방법이 필요하다.</P>
      <Figure src={`${IMG}/17.jpg`} ratio="16 / 9" alt="해시 충돌 해결" source="https://wisit.github.io/wisit-docs/docs/01-programming/dsa-series/hash-collisions/" />
      <P>대표적인 해결 방법은 두 가지다.</P>
      <P>
        <B>① 체이닝(Separate Chaining)</B>
      </P>
      <P>같은 주소에 해당하는 데이터를 연결리스트 등의 자료구조로 연결한다.</P>
      <P>
        <B>② 개방 주소법(Open Addressing)</B>
      </P>
      <P>충돌이 발생하면 테이블 안에서 다른 빈 공간을 찾아 저장한다.</P>
      <P>대표 방식:</P>
      <Bullets items={['선형 조사법(Linear Probing)', '이차 조사법(Quadratic Probing)', '이중 해싱(Double Hashing)']} />
      <Title size="md">4-7. 해시의 특징과 활용</Title>
      <Table
        head={['장점', '단점']}
        rows={[
          ['평균적으로 빠른 검색', '충돌 발생 가능'],
          ['빠른 데이터 삽입·삭제', '해시 함수 품질에 영향'],
          ['키 기반 접근에 유리', '순서 검색에 부적합'],
        ]}
      />
      <P>대표 활용:</P>
      <Bullets items={['데이터베이스 해시 인덱스', '캐시 검색', '사용자 인증 관련 데이터 처리', '중복 데이터 검사', '해시 기반 자료구조']} />
      <P>참고로 암호학적 해시(SHA-256 등)는 일반적인 해시 테이블의 주소 계산용 해시와 목적이 다르다.</P>
      <Divider />

      <Title size="lg">5. 기술사 관점의 핵심 연결 구조</Title>
      <P>알고리즘 41개를 하나의 흐름으로 정리하면 다음과 같다.</P>
      <div className="flex flex-col gap-3 rounded-xl border border-[#e5e5e5] p-3">
        <h3 className="text-[20px] font-semibold leading-7 text-[#0d0d0d]">알고리즘 전체 발전 흐름</h3>
        <ol className="flex flex-col">
          {FLOW.map(([title, detail, question], index) => (
            <li key={title} className="relative flex gap-3 pb-3 last:pb-0">
              {index < FLOW.length - 1 && <span className="absolute bottom-0 left-[11px] top-6 w-px bg-[#d9d9d9]" aria-hidden="true" />}
              <span className="relative z-[1] mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#d9d9d9] bg-white text-[12px] font-semibold text-[#0d0d0d]">
                {index + 1}
              </span>
              <span className="min-w-0">
                <span className="block text-[16px] font-semibold leading-7 text-[#0d0d0d]">{title}</span>
                <span className="block text-[16px] leading-7 text-[#0d0d0d]">{detail}</span>
                <span className="block text-[12px] leading-5 text-[#8f8f8f]">{question}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>

      <Title size="lg">6. 학습 우선순위</Title>
      <Table
        head={['우선순위', '핵심 주제', '반드시 이해할 내용']}
        rows={[
          ['1순위', '알고리즘 복잡도', 'Big-O, Ω, Θ'],
          ['1순위', '알고리즘 설계', '분할정복, 그리디, DP, 백트래킹'],
          ['1순위', '정렬', 'Quick Sort 및 정렬 비교'],
          ['1순위', '그래프 탐색', 'DFS, BFS'],
          ['1순위', '최단 경로', 'Dijkstra, Bellman-Ford'],
          ['1순위', '최소 신장 트리', 'Prim, Kruskal'],
          ['2순위', '압축', 'Huffman, RLE, LZW'],
          ['2순위', '해시', '함수, 충돌 해결'],
          ['2순위', '대기행렬', "Little's Law"],
          ['3순위', '영상 압축', 'MPEG, H.264, HEVC, MPEG-H'],
        ]}
      />

      <Title size="lg">7. 기술사 답안 작성 시 핵심 비교 주제</Title>
      <P>다음 비교는 별도의 비교형 답안으로 작성할 수 있도록 준비하는 것이 좋다.</P>
      <Table
        head={['비교 주제', '핵심 비교']}
        rows={[
          ['분할정복 vs 동적계획법', '하위 문제 중복 여부'],
          ['그리디 vs 동적계획법', '국소 최적 선택 vs 전체 최적해'],
          ['재귀 vs 반복', '호출 구조 vs 반복 실행'],
          ['DFS vs BFS', '깊이 우선 vs 너비 우선'],
          ['Dijkstra vs Bellman-Ford', '음수 간선 처리'],
          ['최단 경로 vs MST', '두 정점 간 최적 경로 vs 전체 연결 비용'],
          ['Prim vs Kruskal', '정점 확장 vs 간선 선택'],
          ['무손실 vs 손실 압축', '원본 복원 가능 여부'],
          ['Huffman vs RLE', '빈도 기반 부호화 vs 연속 반복 압축'],
          ['체이닝 vs 개방 주소법', '별도 연결 공간 vs 테이블 내부 탐색'],
        ]}
      />
      <Divider />

      <Title size="lg">8. 최종적으로 이해해야 할 알고리즘의 본질</Title>
      <P>
        알고리즘은 단순히 문제를 푸는 절차가 아니라 <B>한정된 컴퓨팅 자원으로 문제를 얼마나 정확하고 효율적으로 해결할 것인가</B>에 관한 학문이다.
      </P>
      <Table
        head={['관점', '핵심 질문', '관련 기술']}
        rows={[
          ['정확성', '올바른 결과를 만드는가?', '알고리즘 검증'],
          ['효율성', '얼마나 빠른가?', '시간복잡도'],
          ['자원', '메모리를 얼마나 사용하는가?', '공간복잡도'],
          ['설계', '어떤 방법으로 해결하는가?', 'DP, Greedy, Divide & Conquer'],
          ['탐색', '어떻게 데이터를 찾는가?', 'DFS, BFS, Hash'],
          ['최적화', '최적의 경로와 연결은 무엇인가?', 'Dijkstra, MST'],
          ['압축', '데이터 크기를 어떻게 줄이는가?', 'Huffman, MPEG'],
        ]}
      />
      <P>
        <B>기술사 답안용 핵심 정의</B>
      </P>
      <blockquote className="border-l-4 border-[#d9d9d9] pl-4 text-[16px] leading-7 text-[#0d0d0d]">
        알고리즘은 주어진 문제를 해결하기 위한 유한하고 명확한 절차로, 정확성·시간복잡도·공간복잡도 등을 기준으로 평가하며 분할정복, 탐욕법, 동적계획법 등의 설계 기법을 통해 효율적인 문제 해결을 수행한다.
      </blockquote>
      <P>
        <B>마지막으로 기억할 연결 관계</B>
      </P>
      <Bullets
        items={[
          '자료구조(12번): 데이터를 어떻게 담을 것인가?',
          '알고리즘(10번): 데이터를 어떻게 처리할 것인가?',
          '운영체제(11번): 프로그램과 자원을 어떻게 실행·관리할 것인가?',
        ]}
      />
      <P>
        이 세 영역은 서로 밀접하게 연결된다. 기술사 공부에서는 각각의 정의를 외우는 것보다{' '}
        <B>자료구조가 알고리즘의 성능에 어떤 영향을 주고, 운영체제가 이를 어떻게 실행하는지</B>까지 연결해서 이해하는 것이 중요하다.
      </P>
    </GtpDialog>
  );
}
