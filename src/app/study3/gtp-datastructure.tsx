'use client';

import { useEffect, type ReactNode } from 'react';

const IMG = '/images/gtp-datastructure';

export function Title({ size, children }: { size: 'xl' | 'lg' | 'md'; children: ReactNode }) {
  if (size === 'xl') return <h1 className="text-[24px] font-semibold leading-8 text-[#0d0d0d]">{children}</h1>;
  if (size === 'lg') return <h2 className="pt-2 text-[20px] font-semibold leading-7 text-[#0d0d0d]">{children}</h2>;
  return <h3 className="pt-1 text-[18px] font-semibold leading-7 text-[#0d0d0d]">{children}</h3>;
}

export function P({ children }: { children: ReactNode }) {
  return <p className="text-[16px] leading-7 text-[#0d0d0d]">{children}</p>;
}

export function B({ children }: { children: ReactNode }) {
  return <strong className="font-semibold">{children}</strong>;
}

export function Divider({ subtle }: { subtle?: boolean }) {
  return <hr className={subtle ? 'border-0 border-t border-[#ececec]' : 'my-2 border-0 border-t border-[#e5e5e5]'} />;
}

export function Bullets({ items, ordered }: { items: ReactNode[]; ordered?: boolean }) {
  const Tag = ordered ? 'ol' : 'ul';
  return (
    <Tag className={`${ordered ? 'list-decimal' : 'list-disc'} space-y-2 pl-6 text-[16px] leading-7 text-[#0d0d0d]`}>
      {items.map((item, index) => (
        <li key={index} className="pl-1">
          {item}
        </li>
      ))}
    </Tag>
  );
}

export function Table({ head, rows, endAlign }: { head: string[]; rows: string[][]; endAlign?: number[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-left text-[15px] leading-6 text-[#0d0d0d]">
        <thead>
          <tr>
            {head.map((cell, index) => (
              <th key={cell} className={`border-b border-[#d9d9d9] px-3 py-2 font-semibold ${endAlign?.includes(index) ? 'text-right' : ''}`}>
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.join('|')}>
              {row.map((cell, index) => (
                <td key={index} className={`border-b border-[#ececec] px-3 py-2 align-top ${endAlign?.includes(index) ? 'text-right' : ''}`}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Figure({ src, alt, ratio, source }: { src: string; alt: string; ratio: string; source: string }) {
  const host = new URL(source).hostname.replace(/^www\./, '');
  return (
    <figure className="overflow-hidden rounded-xl border border-[#e5e5e5] bg-white">
      <div className="flex w-full items-center justify-center bg-white" style={{ aspectRatio: ratio }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} className="h-full w-full object-contain" />
      </div>
      <figcaption className="border-t border-[#ececec] px-3 py-1.5 text-[12px] text-[#8f8f8f]">
        <a href={source} target="_blank" rel="noreferrer" className="hover:underline">
          {host}
        </a>
      </figcaption>
    </figure>
  );
}

export function ArrowDown() {
  return (
    <div className="flex justify-center text-[#8f8f8f]" aria-hidden="true">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 5v14" />
        <path d="m19 12-7 7-7-7" />
      </svg>
    </div>
  );
}

function FlowStep({ bg, color, title, detail }: { bg: string; color: string; title: string; detail: string }) {
  return (
    <div className="flex flex-col items-center gap-1 rounded-lg p-3 text-center" style={{ background: bg }}>
      <p className="text-[16px] font-semibold leading-7 text-[#0d0d0d]">{title}</p>
      <p className="text-[14px] leading-6" style={{ color }}>
        {detail}
      </p>
    </div>
  );
}

const BADGE = {
  success: 'bg-[#dcfce7] text-[#166534]',
  info: 'bg-[#dbeafe] text-[#1e40af]',
  secondary: 'bg-[#f4f4f4] text-[#5d5d5d]',
};

function Priority({ title, badge, tone, detail }: { title: string; badge: string; tone: keyof typeof BADGE; detail: string }) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between gap-3">
        <p className="text-[16px] font-semibold leading-7 text-[#0d0d0d]">{title}</p>
        <span className={`rounded-full px-2 py-0.5 text-[12px] font-medium ${BADGE[tone]}`}>{badge}</span>
      </div>
      <p className="text-[16px] leading-7 text-[#0d0d0d]">{detail}</p>
    </div>
  );
}

export function GtpDialog({ label, onClose, children }: { label: string; onClose: () => void; children: ReactNode }) {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-3 sm:p-6" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={label}
        className="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
        onClick={(event) => event.stopPropagation()}
        style={{ fontFamily: 'ui-sans-serif, -apple-system, system-ui, "Segoe UI", Helvetica, "Apple SD Gothic Neo", Arial, sans-serif' }}
      >
        <div className="flex items-center justify-between border-b border-[#ececec] px-5 py-3">
          <span className="text-[14px] font-semibold text-[#0d0d0d]">gtp</span>
          <button
            type="button"
            onClick={onClose}
            aria-label="닫기"
            className="rounded-full px-2.5 py-1 text-[18px] leading-none text-[#5d5d5d] hover:bg-[#f4f4f4]"
          >
            ×
          </button>
        </div>
        <div className="overflow-y-auto px-5 py-6 sm:px-8">
          <article className="mx-auto flex max-w-[48rem] flex-col gap-4 break-keep">{children}</article>
        </div>
      </div>
    </div>
  );
}

export function GtpDataStructureDialog({ onClose }: { onClose: () => void }) {
  return (
    <GtpDialog label="gtp 자료구조 흐름 설명" onClose={onClose}>
            <Title size="xl">12. 자료구조 (Data Structure)</Title>
            <P>
              <B>핵심 개념: 프로그램에서 데이터를 어떻게 담고, 찾고, 처리할 것인가?</B>
            </P>
            <P>자료구조는 프로그램에서 데이터를 효율적으로 저장·관리·검색하기 위한 논리적 구조와 연산 원리를 학습하는 영역이다.</P>
            <P>
              정보관리기술사 관점에서는 단순히 자료구조의 종류를 외우는 것이 아니라{' '}
              <B>데이터의 저장 방식 → 탐색 방식 → 처리 효율 → 적용 분야</B> 순서로 이해하면 된다.
            </P>

            <Title size="lg">1. 전체 학습 흐름</Title>
            <div className="flex flex-col gap-3 rounded-xl border border-[#e5e5e5] p-3">
              <FlowStep bg="#DCEAFE" color="#243B53" title="① 데이터를 선형으로 담는다" detail="배열 · 연결리스트 · 스택 · 큐 · 우선순위 큐" />
              <ArrowDown />
              <FlowStep bg="#DDF3E5" color="#243B53" title="② 데이터를 계층적으로 담고 찾는다" detail="이진트리 · BST · AVL · Heap · B-Tree · B+Tree" />
              <ArrowDown />
              <FlowStep bg="#FCE8D5" color="#243B53" title="③ 다차원 공간에서 데이터를 찾는다" detail="R-Tree · R+Tree · R*Tree · Hilbert R-Tree" />
              <ArrowDown />
              <FlowStep bg="#EEE5FA" color="#49356A" title="④ 데이터를 순회하고 연산한다" detail="중위 · 전위 · 후위 표기법 · 트리 순회" />
            </div>
            <P>
              이 흐름은 결국 <B>저장 → 검색 → 공간 검색 → 연산</B>으로 발전하는 과정이다.
            </P>
            <Divider />

            <Title size="lg">2. 선형으로 담는다 (Linear Data Structure)</Title>
            <P>데이터를 일렬로 배치하고 순서에 따라 관리하는 구조다.</P>
            <Figure src={`${IMG}/1.jpg`} ratio="16 / 9" alt="배열, 스택, 큐, 연결리스트" source="https://embetronicx.com/tutorials/p_language/c/data-structures-in-c/" />
            <Table
              head={['자료구조', '핵심 원리', '주요 특징']}
              rows={[
                ['배열(Array)', '연속된 메모리', '인덱스로 빠른 접근'],
                ['Linked List', '노드와 포인터', '삽입·삭제 유연'],
                ['Stack', 'LIFO', '후입선출'],
                ['Queue', 'FIFO', '선입선출'],
                ['Priority Queue', '우선순위', '높은 우선순위 먼저 처리'],
                ['MLL', '다중 연결', '여러 방향으로 링크'],
              ]}
            />
            <Title size="md">반드시 이해할 차이</Title>
            <Bullets
              items={[
                <><B>배열</B>: 원하는 위치에 바로 접근할 수 있지만 중간 삽입·삭제에 비용이 든다.</>,
                <><B>연결리스트</B>: 노드의 연결을 변경해 삽입·삭제하기 쉽지만 특정 위치 검색은 순차적이다.</>,
                <><B>스택</B>: 가장 나중에 들어온 데이터를 먼저 처리한다. 함수 호출, 되돌리기에 활용한다.</>,
                <><B>큐</B>: 먼저 들어온 데이터를 먼저 처리한다. 작업 대기열, 메시지 처리에 활용한다.</>,
                <><B>우선순위 큐</B>: 먼저 들어온 순서보다 중요도에 따라 처리한다. 작업 스케줄링에 활용한다.</>,
              ]}
            />
            <div className="flex flex-col gap-2 rounded-xl border border-[#e5e5e5] p-3">
              <P>
                <B>스택과 큐의 핵심 차이</B>
              </P>
              <div className="grid grid-cols-2 gap-2">
                <div className="flex flex-col gap-1">
                  <Figure
                    src={`${IMG}/2.jpg`}
                    ratio="5 / 4"
                    alt="스택 LIFO"
                    source="https://dev.to/alphaaman/java-collections-framework-a-quick-and-in-depth-look-part-1-2mi0"
                  />
                  <P>
                    <B>Stack</B>
                  </P>
                  <p className="text-[14px] leading-6 text-[#8f8f8f]">LIFO · 후입선출</p>
                </div>
                <div className="flex flex-col gap-1">
                  <Figure src={`${IMG}/3.jpg`} ratio="5 / 4" alt="큐 FIFO" source="https://wisit.github.io/wisit-docs/docs/01-programming/dsa-series/queue-fifo/" />
                  <P>
                    <B>Queue</B>
                  </P>
                  <p className="text-[14px] leading-6 text-[#8f8f8f]">FIFO · 선입선출</p>
                </div>
              </div>
            </div>
            <P>기술사 출제 연결:</P>
            <Bullets items={['시간복잡도(Big-O)', '배열과 연결리스트 성능 비교', '스택과 재귀 호출', '큐와 운영체제 스케줄링']} />
            <Divider />

            <Title size="lg">3. 트리로 찾는다 (Tree Data Structure)</Title>
            <P>선형 구조는 데이터를 순서대로 탐색하지만, 트리는 계층 구조와 정렬 원리를 활용해 검색 효율을 높인다.</P>
            <Figure
              src={`${IMG}/4.jpg`}
              ratio="16 / 9"
              alt="이진트리, BST, Heap, B-Tree"
              source="https://velog.io/tags/%ED%8A%B8%EB%A6%AC"
            />
            <Title size="md">3-1. 기본 트리</Title>
            <Table
              head={['종류', '핵심 원리']}
              rows={[
                ['Binary Tree', '자식 노드가 최대 2개'],
                ['Binary Search Tree', '왼쪽은 작은 값, 오른쪽은 큰 값'],
                ['AVL Tree', '좌우 서브트리 높이 차를 1 이하로 유지'],
                ['Heap', '부모와 자식 간 우선순위 관계 유지'],
                ['T-Tree', '메모리 데이터베이스에 적합한 균형 탐색 트리'],
              ]}
            />
            <P>
              <B>발전 흐름</B>
            </P>
            <P>일반 이진트리는 탐색 성능이 데이터 삽입 순서에 영향을 받는다. 예를 들어 한쪽으로 치우치면 연결리스트처럼 성능이 저하된다.</P>
            <P>이를 개선하기 위해 AVL Tree처럼 회전을 이용해 균형을 유지하는 구조가 등장한다.</P>
            <Title size="md">3-2. 다진 탐색 트리</Title>
            <Figure
              src={`${IMG}/5.jpg`}
              ratio="16 / 9"
              alt="B-Tree와 B+Tree"
              source="https://ddccffq.github.io/2025/12/01/%E6%95%B0%E6%8D%AE%E5%BA%93%E7%B3%BB%E7%BB%9F%E5%8E%9F%E7%90%86/Indexing/"
            />
            <Table
              head={['종류', '핵심 원리', '주요 활용']}
              rows={[
                ['10 Tree', '목차의 차수 표기 다진 트리', '원본 명칭 확인 필요'],
                ['B-Tree', '여러 키를 한 노드에 저장', 'DB 인덱스'],
                ['B+Tree', '데이터는 리프에 저장, 리프 연결', 'DB 인덱스'],
                ['B*Tree', '노드 공간 활용률을 높임', '인덱스 구조'],
              ]}
            />
            <P>
              <B>B-Tree에서 B+Tree로 발전한 이유</B>
            </P>
            <Bullets
              items={[
                'B-Tree: 내부 노드와 리프 노드 모두 데이터 검색이 가능하다.',
                'B+Tree: 내부 노드는 탐색 경로만 제공하고 실제 데이터는 리프에 저장한다.',
                '리프 노드끼리 연결되어 있어 범위 검색에 유리하다.',
              ]}
            />
            <div className="flex flex-col gap-1 rounded-xl bg-[#f4f4f4] p-3">
              <P>
                <B>실무 연결: Oracle DB 인덱스</B>
              </P>
              <P>Oracle의 일반적인 B-Tree 인덱스는 B+Tree와 유사한 구조적 특성을 가진다. 데이터베이스에서 특정 키 검색뿐 아니라 범위 검색을 효율적으로 처리하는 데 활용된다.</P>
            </div>
            <Title size="md">3-3. 다차원 색인구조</Title>
            <P>일반적인 B-Tree는 숫자나 문자열처럼 정렬 가능한 단일 키 검색에 적합하다.</P>
            <P>반면 공간 데이터는 위도·경도, X·Y 좌표처럼 여러 차원을 동시에 고려해야 한다.</P>
            <Figure src={`${IMG}/6.jpg`} ratio="16 / 9" alt="R-Tree 공간 색인" source="https://www.cockroachlabs.com/blog/how-we-built-spatial-indexing/" />
            <Table
              head={['종류', '핵심 원리']}
              rows={[
                ['R-Tree', '공간 객체를 최소 경계 사각형으로 묶음'],
                ['R+Tree', '경계 사각형의 중복을 줄이도록 객체 분할'],
                ['R*Tree', '겹침과 여백을 줄이도록 삽입 최적화'],
                ['Hilbert R-Tree', '힐베르트 곡선 순서로 공간 객체 정렬'],
              ]}
            />
            <P>
              <B>실무 연결</B>
            </P>
            <Bullets items={['GIS 지리정보시스템', '지도 검색', '물류 배송지 주변 검색', '위치 기반 서비스', '공간 데이터베이스']} />
            <Divider />

            <Title size="lg">4. 수식과 순회 (Expression &amp; Traversal)</Title>
            <P>트리는 데이터를 저장하는 것뿐 아니라 수식을 표현하고 계산하는 데도 사용된다.</P>
            <Title size="md">4-1. 수식 표기법</Title>
            <P>동일한 수식이라도 연산자의 위치에 따라 표기법이 달라진다.</P>
            <P>
              예시: <code className="rounded bg-[#f4f4f4] px-1.5 py-0.5 font-mono text-[14px]">A + B * C</code>
            </P>
            <Table
              head={['표기법', '표현', '특징']}
              rows={[
                ['중위(Infix)', 'A + B * C', '연산자가 피연산자 사이'],
                ['전위(Prefix)', '+ A * B C', '연산자가 앞'],
                ['후위(Postfix)', 'A B C * +', '연산자가 뒤'],
              ]}
            />
            <Figure src={`${IMG}/7.jpg`} ratio="16 / 9" alt="전위, 중위, 후위 표기법" source="https://devpro.kr/" />
            <P>핵심은 연산 우선순위와 괄호를 트리 구조로 표현할 수 있다는 것이다.</P>
            <Bullets
              items={[
                '중위: 사람이 일반적으로 사용하는 수식',
                '전위: 연산자가 먼저 나오므로 연산 구조를 앞에서 파악',
                '후위: 피연산자를 먼저 처리하고 연산자를 나중에 처리',
              ]}
            />
            <P>후위 표기법은 스택을 이용해 계산하기 쉽다.</P>
            <Title size="md">4-2. 트리 순회 방법</Title>
            <P>트리의 모든 노드를 일정한 규칙으로 방문하는 방법이다.</P>
            <Figure src={`${IMG}/8.jpg`} ratio="16 / 9" alt="트리 순회" source="https://unwiredlearning.com/blog/binary-tree-traversal" />
            <P>예시 트리:</P>
            <div className="overflow-hidden rounded-xl bg-[#f4f4f4]">
              <div className="px-4 pt-2 text-[12px] text-[#8f8f8f]">text</div>
              <pre className="overflow-x-auto px-4 pb-3 pt-1 font-mono text-[14px] leading-6 text-[#0d0d0d]">{' A\n / \\\n B C\n / \\\n D E'}</pre>
            </div>
            <Table
              head={['순회', '방문 순서', '원리']}
              rows={[
                ['전위', 'A → B → D → E → C', '부모 → 왼쪽 → 오른쪽'],
                ['중위', 'D → B → E → A → C', '왼쪽 → 부모 → 오른쪽'],
                ['후위', 'D → E → B → C → A', '왼쪽 → 오른쪽 → 부모'],
                ['레벨', 'A → B → C → D → E', '위에서 아래로'],
              ]}
            />
            <P>
              <B>기술사 핵심 연결</B>
            </P>
            <Bullets
              items={[
                '전위 순회: 트리 복사 및 구조 표현',
                '중위 순회: 이진탐색트리의 정렬된 값 출력',
                '후위 순회: 트리 삭제 및 수식 계산',
                '레벨 순회: 너비 우선 탐색(BFS), 큐 활용',
              ]}
            />
            <Divider />

            <Title size="lg">5. 기술사 시험 관점의 핵심 연결</Title>
            <P>자료구조는 독립적으로 출제되기도 하지만 알고리즘, 데이터베이스, 운영체제와 연결해서 출제되는 경우가 많다.</P>
            <Table
              head={['자료구조', '연결되는 기술 영역', '핵심 키워드']}
              rows={[
                ['배열·연결리스트', '알고리즘', '시간복잡도'],
                ['스택', '컴파일러', '함수 호출, 재귀'],
                ['큐', '운영체제', '스케줄링, 버퍼'],
                ['Heap', '알고리즘', '우선순위 큐, 힙 정렬'],
                ['AVL·BST', '알고리즘', '균형 탐색'],
                ['B-Tree·B+Tree', '데이터베이스', '인덱스, 범위 검색'],
                ['R-Tree', '공간정보', 'GIS, 공간 검색'],
                ['트리 순회', '알고리즘', 'DFS, BFS'],
                ['수식 표기법', '컴파일러', '구문 분석, 스택'],
              ]}
            />

            <Title size="lg">6. 학습 우선순위</Title>
            <P>현재 목차의 23개 항목을 모두 같은 비중으로 외우기보다는 다음 순서로 학습하는 것이 효율적이다.</P>
            <div className="flex flex-col gap-3 rounded-xl border border-[#e5e5e5] p-3">
              <Priority title="1순위: 반드시 이해" badge="핵심" tone="success" detail="배열, 연결리스트, 스택, 큐, 이진트리, BST, Heap, B-Tree, B+Tree, 트리 순회" />
              <Divider subtle />
              <Priority title="2순위: 차이점 비교" badge="중요" tone="info" detail="AVL, B*Tree, R-Tree, R+Tree, R*Tree, 중위·전위·후위 표기법" />
              <Divider subtle />
              <Priority title="3순위: 개념 파악" badge="확장" tone="secondary" detail="MLL, T-Tree, Hilbert R-Tree, 10 Tree" />
            </div>
            <P>
              <B>기술사 답안 작성 시 공통 구성</B>
            </P>
            <Bullets
              ordered
              items={[
                '정의: 자료구조의 개념',
                '특징: 데이터 저장 및 관리 원리',
                '구조: 구성 요소와 동작 방식',
                '비교: 유사 자료구조와 장단점',
                '활용: 실제 시스템 적용 사례',
              ]}
            />
            <P>특히 이 영역에서 가장 중요한 연결고리는 다음과 같다.</P>
            <P>
              <B>선형 자료구조 → 트리 → 균형 탐색 트리 → DB 인덱스 → 공간 인덱스 → 탐색 및 순회 알고리즘</B>
            </P>
            <P>이 흐름을 이해하면 개별 용어 암기보다 기술사 답안에서 자료구조 간 관계와 발전 이유를 설명하기 쉬워진다.</P>
    </GtpDialog>
  );
}
