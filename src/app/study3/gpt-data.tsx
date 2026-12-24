'use client';

import type { ReactNode } from 'react';
import { ArrowDown, B, Bullets, Divider, Figure, GtpDialog, P, Table, Title } from './gtp-datastructure';

const IMG = '/images/gpt-data';

const SRC = {
  1: 'https://medium.com/@ayoadeakin234/database-management-week-2-6119e11ed904',
  2: 'https://assignmentgpt.ai/blog/er-diagram-symbols-and-notation',
  3: 'https://adevguide.com/database-normalization-explained-1nf-2nf-3nf',
  4: 'https://www.relationaldbdesign.com/basic-sql/module4/intro-sql-foundations.php',
  5: 'https://se4cps.github.io/lab/comp-163/',
  6: 'https://pranaybathini.com/learn/system-design-fundamentals/10-data-partitioning-replication',
  7: 'https://www.wasilzafar.com/pages/series/api-development/api-dev-data-persistence.html',
  8: 'https://medium.com/@sasanginissanka/5-reasons-for-using-big-data-ada955494f28',
  9: 'https://medium.com/snowflake/the-snowflake-lakehouse-b583746d686b',
  10: 'https://medium.com/@swabhab.panigrahi/the-complete-guide-to-apache-hadoop-in-2025-mastering-big-datas-most-powerful-framework-b8d7dc122723',
  11: 'https://medium.com/@rachit1arora/why-run-spark-on-kubernetes-51c0ccb39c9b',
  12: 'https://medium.com/@jsl.jaisingh/configuring-executors-cores-and-memory-for-spark-a-practical-visualisation-guide-be0d8235c31f',
  13: 'https://www.softwebsolutions.com/resources/benefits-of-modern-data-warehouse/',
  14: 'https://www.infodiagram.com/diagrams/olap-data-cube-operations-graphics-ppt-template.html',
  15: 'https://airbyte.com/data-engineering-resources/database-schema-examples',
  16: 'https://www.slideserve.com/jessie/chapter-11-dimensional-modeling-advanced-topics',
  17: 'https://www.linkedin.com/pulse/crisp-dm-tried-true-framework-data-science-projects-shalinda-silva-hyidc',
  18: 'https://itpe.jackerlab.com/entry/%EC%A7%80%EC%A7%80%EB%8F%84Support-%EC%8B%A0%EB%A2%B0%EB%8F%84Confidence-%ED%96%A5%EC%83%81%EB%8F%84Lift',
  19: 'https://www.pwc.in/consulting/technology/data-and-analytics/govern-your-data/insights/demystifying-data-governance.html',
} as const;

function FlowStep({
  bg,
  color,
  title,
  detail,
  question,
}: {
  bg: string;
  color: string;
  title: string;
  detail: string;
  question?: string;
}) {
  return (
    <div className="flex flex-col items-center gap-1 rounded-lg p-3 text-center" style={{ background: bg }}>
      <p className="text-[16px] font-semibold leading-7 text-[#0d0d0d]">{title}</p>
      {question && <p className="text-[14px] leading-6 text-[#0d0d0d]">{question}</p>}
      <p className="text-[13px] leading-5" style={{ color }}>
        {detail}
      </p>
    </div>
  );
}

function Badge({ tone, children }: { tone: 'info' | 'success'; children: ReactNode }) {
  const cls = tone === 'success' ? 'bg-[#dcfce7] text-[#166534]' : 'bg-[#dbeafe] text-[#1e40af]';
  return <span className={`w-fit rounded-full px-2 py-0.5 text-[12px] font-medium ${cls}`}>{children}</span>;
}

function PipeStep({ bg, title, detail }: { bg?: string; title: string; detail?: string }) {
  return (
    <div className="flex w-full flex-col items-center gap-1 rounded-lg border border-[#e5e5e5] p-3 text-center" style={bg ? { background: bg, borderColor: 'transparent' } : undefined}>
      <p className="text-[16px] font-semibold leading-7 text-[#0d0d0d]">{title}</p>
      {detail && <p className="text-[13px] leading-5 text-[#5d5d5d]">{detail}</p>}
    </div>
  );
}

export function GptDataDialog({ onClose }: { onClose: () => void }) {
  return (
    <GtpDialog label="gpt 데이터분석 흐름 설명" onClose={onClose}>
      <Title size="xl">7. 데이터분석</Title>
      <P>정보관리기술사 관점에서 데이터분석은 단순히 통계나 SQL을 공부하는 영역이 아닙니다.</P>
      <P>
        <B>데이터를 설계하고 → 저장하고 → 안전하게 처리하고 → 분석하여 → 의사결정에 활용하고 → 품질과 거버넌스를 통해 관리하는 전체 과정</B>입니다.
      </P>
      <P>앞서 공부한 인공지능과도 연결됩니다.</P>
      <Bullets
        items={[
          '데이터분석: 데이터를 통해 현황과 패턴을 발견하고 지식을 도출.',
          '인공지능: 데이터를 학습하여 예측하고 판단하는 모델을 구현.',
        ]}
      />
      <P>즉, 데이터분석은 AI의 기반이 되는 데이터 처리와 분석 기술을 포함하는 영역입니다.</P>

      <Title size="lg">1. 전체 학습 흐름</Title>
      <P>현재 6개 중분류를 기술 발전과 업무 처리 순서로 연결하면 다음과 같습니다.</P>
      <div className="flex flex-col gap-3 rounded-xl border border-[#e5e5e5] p-3">
        <p className="text-center text-[16px] font-semibold leading-7 text-[#0d0d0d]">데이터의 생명주기</p>
        <FlowStep bg="#DCEAFE" color="#243B53" title="① 데이터 모델링" question="어떤 데이터를 어떤 구조로 관리할 것인가?" detail="ERD · 정규화 · 관계형 모델 · 무결성" />
        <ArrowDown />
        <FlowStep bg="#DDF3E5" color="#243B53" title="② 데이터베이스 운영" question="데이터를 어떻게 저장하고 빠르게 조회할 것인가?" detail="SQL · 인덱스 · 옵티마이저 · RDBMS · NoSQL" />
        <ArrowDown />
        <FlowStep bg="#FCE8D5" color="#49351F" title="③ 트랜잭션과 데이터 회복" question="여러 사용자가 동시에 사용해도 데이터가 안전한가?" detail="ACID · Lock · MVCC · 2PC · ARIES" />
        <ArrowDown />
        <FlowStep bg="#EEE5FA" color="#49356A" title="④ 빅데이터 수집 및 처리" question="대규모 데이터를 어떻게 수집하고 분산 처리할 것인가?" detail="Hadoop · Spark · Kafka · Lambda · Kappa" />
        <ArrowDown />
        <FlowStep bg="#E7F6F2" color="#1F4D45" title="⑤ BI와 데이터 마이닝" question="저장된 데이터에서 어떻게 정보와 지식을 도출할 것인가?" detail="DW · OLAP · Data Mining · 연관규칙 · 군집화" />
        <ArrowDown />
        <FlowStep bg="#F8E8EE" color="#5A3040" title="⑥ 데이터 거버넌스" question="데이터의 품질, 표준, 보안과 책임을 어떻게 관리할 것인가?" detail="표준화 · MDM · 메타데이터 · 품질 · 보안 · 법제" />
      </div>
      <P>이 순서는 학습을 위한 권장 흐름입니다. 실제 데이터 거버넌스는 데이터 모델링부터 운영·분석까지 전 단계에 걸쳐 적용됩니다.</P>
      <Divider />

      <Title size="lg">2. ① 데이터 모델링 — 데이터의 구조를 설계한다</Title>
      <Badge tone="info">설계 단계</Badge>
      <P>
        <B>핵심 질문: 업무에서 사용하는 데이터를 어떤 구조로 표현하고 관리할 것인가?</B>
      </P>
      <P>데이터베이스를 만들기 전에 먼저 업무 데이터를 분석하고 구조화해야 합니다.</P>
      <P>예를 들어 물류 ERP에서 고객, 계약, 운송, 청구 데이터를 관리한다고 가정하겠습니다.</P>

      <Title size="md">2.1 데이터 모델링의 발전 및 설계 순서</Title>
      <Figure src={`${IMG}/1.jpg`} ratio="16 / 9" alt="개념, 논리, 물리 데이터 모델링 단계" source={SRC[1]} />
      <P>데이터 모델링은 크게 3단계로 진행합니다.</P>
      <Table
        head={['단계', '주요 작업', '결과물']}
        rows={[
          ['개념 모델링', '업무 대상과 관계 파악', '개념 ERD'],
          ['논리 모델링', '속성, 키, 관계, 정규화', '논리 데이터 모델'],
          ['물리 모델링', 'DBMS에 맞게 테이블 및 인덱스 설계', '물리 데이터 모델'],
        ]}
      />
      <P>여기서 외개내 3계층과 개논물 3단계는 구분해야 합니다.</P>
      <Bullets items={['외개내: 데이터베이스의 3단계 스키마 구조.', '개논물: 데이터 모델링의 설계 진행 단계.']} />
      <P>데이터 독립성은 외부·개념·내부 스키마 간 변경 영향을 최소화하는 개념입니다.</P>

      <Title size="md">2.2 ER 모델과 관계 설계</Title>
      <Figure src={`${IMG}/2.jpg`} ratio="16 / 9" alt="ER 다이어그램의 엔티티, 속성, 관계 표기" source={SRC[2]} />
      <P>ER 모델은 업무 데이터를 엔티티, 속성, 관계로 표현합니다.</P>
      <Table
        head={['구성요소', '의미', '물류 ERP 예시']}
        rows={[
          ['Entity', '관리 대상', '고객, 계약, 운송'],
          ['Attribute', '대상의 속성', '고객코드, 고객명'],
          ['Relationship', '대상 간 관계', '고객과 계약'],
        ]}
      />
      <P>ERD 표기법도 이해해야 합니다.</P>
      <Bullets
        items={[
          'Chen Notation: 엔티티는 사각형, 관계는 마름모.',
          'IE Notation: 까마귀발로 관계의 대응 수 표현.',
          'Baker Notation: 관계와 선택성 등을 표현하는 표기법.',
        ]}
      />
      <P>관계 설계에서는 다음 개념이 중요합니다.</P>
      <Bullets
        items={[
          '식별관계: 부모의 키가 자식의 기본키에 포함.',
          '비식별관계: 부모의 키가 자식의 기본키에 포함되지 않음.',
          '카디널리티: 1:1, 1:N, M:N 등 관계의 대응 수.',
          'CRUD Matrix: 업무 프로세스와 데이터 엔티티의 생성·조회·수정·삭제 관계 분석.',
        ]}
      />

      <Title size="md">2.3 정규화와 반정규화</Title>
      <P>데이터 모델링에서 가장 중요한 부분입니다.</P>
      <P>정규화는 데이터 중복을 줄이고 삽입·삭제·갱신 이상을 방지하기 위한 과정입니다.</P>
      <Figure src={`${IMG}/3.jpg`} ratio="16 / 9" alt="1NF, 2NF, 3NF, BCNF 정규화 전후" source={SRC[3]} />
      <Table
        head={['단계', '핵심 내용']}
        rows={[
          ['1NF', '속성의 원자성 확보'],
          ['2NF', '부분 함수 종속 제거'],
          ['3NF', '이행 함수 종속 제거'],
          ['BCNF', '모든 결정자가 후보키'],
          ['4NF', '불필요한 다치 종속 제거'],
          ['5NF', '불필요한 조인 종속 제거'],
        ]}
      />
      <P>정규화 과정을 이해하기 위해 다음 개념을 먼저 알아야 합니다.</P>
      <P>
        <B>함수 종속 → 암스트롱 공리 → 정규화 → 이상 현상 제거</B>
      </P>
      <P>예를 들어 고객코드가 고객명을 결정한다면 다음과 같습니다.</P>
      <P>
        <B>고객코드 → 고객명</B>
      </P>
      <P>이를 함수 종속이라고 합니다.</P>
      <P>정규화하지 않은 테이블에서 고객 정보가 여러 운송 건에 반복되면 고객명 변경 시 여러 행을 수정해야 합니다. 이때 갱신 이상이 발생할 수 있습니다.</P>
      <P>정규화를 통해 고객과 운송 정보를 분리하면 이러한 문제를 줄일 수 있습니다.</P>

      <Title size="md">2.4 정규화와 반정규화의 균형</Title>
      <P>정규화만 하면 항상 좋은 것은 아닙니다.</P>
      <Table
        head={['구분', '정규화', '반정규화']}
        rows={[
          ['목적', '데이터 중복 최소화', '조회 성능 향상'],
          ['장점', '무결성 및 유지보수', '조인 감소'],
          ['단점', '조인 증가', '중복 및 갱신 부담'],
          ['적용', 'OLTP', '조회 중심 시스템'],
        ]}
      />
      <P>실무에서는 정규화된 데이터를 기본으로 설계하고 성능 문제가 확인되면 반정규화를 검토합니다.</P>

      <Title size="md">2.5 데이터 무결성</Title>
      <P>데이터의 정확성과 일관성을 보장하는 제약입니다.</P>
      <Bullets
        items={[
          '개체 무결성: 기본키는 유일하고 NULL이 아니어야 함.',
          '참조 무결성: 외래키는 참조 대상과 일치해야 함.',
          '도메인 무결성: 속성은 정해진 데이터 범위와 형식을 준수.',
          '사용자 정의 무결성: 업무 규칙을 준수.',
        ]}
      />
      <P>
        <B>기술사 핵심 연결:</B> 데이터 모델링 → 함수 종속 → 정규화 → 이상 현상 → 무결성.
      </P>
      <Divider />

      <Title size="lg">3. ② DB 운영·확장 — 데이터를 저장하고 조회한다</Title>
      <Badge tone="info">DB 구축 및 운영</Badge>
      <P>
        <B>핵심 질문: 설계한 데이터를 실제 데이터베이스에 어떻게 저장하고 효율적으로 조회할 것인가?</B>
      </P>
      <P>앞에서 설계한 데이터 모델을 실제 DBMS에 구현하고 SQL을 통해 데이터를 관리하는 단계입니다.</P>

      <Title size="md">3.1 데이터베이스 기본 구조</Title>
      <Figure src={`${IMG}/4.jpg`} ratio="16 / 9" alt="관계형 데이터베이스의 테이블, 행, 열과 SQL 구조" source={SRC[4]} />
      <P>데이터베이스는 여러 사용자가 데이터를 공유하고 관리할 수 있도록 하는 시스템입니다.</P>
      <Table
        head={['개념', '역할']}
        rows={[
          ['DB', '데이터 저장소'],
          ['DBMS', '데이터 관리 소프트웨어'],
          ['RDBMS', '관계형 데이터베이스 관리 시스템'],
          ['ORDBMS', '객체 관계형 데이터베이스'],
          ['NewSQL', 'SQL과 관계형 특성을 유지하면서 확장성 개선'],
        ]}
      />
      <P>DBMS가 제공하는 대표 기능은 다음과 같습니다.</P>
      <Bullets items={['데이터 정의 및 조작', '트랜잭션 처리', '동시성 제어', '무결성 관리', '보안 및 접근 제어', '백업 및 회복']} />

      <Title size="md">3.2 SQL과 SQL 처리 과정</Title>
      <P>SQL은 DBMS와 데이터를 주고받는 핵심 언어입니다.</P>
      <Table
        head={['구분', '역할', '명령어']}
        rows={[
          ['DDL', '데이터 구조 정의', 'CREATE, ALTER, DROP'],
          ['DML', '데이터 조작', 'SELECT, INSERT, UPDATE, DELETE'],
          ['DCL', '권한 제어', 'GRANT, REVOKE'],
          ['TCL', '트랜잭션 제어', 'COMMIT, ROLLBACK'],
        ]}
      />
      <P>SQL 처리 흐름은 다음과 같습니다.</P>
      <div className="flex flex-col items-center gap-2 rounded-xl border border-[#e5e5e5] p-3">
        <PipeStep bg="rgba(59,130,246,0.10)" title="SQL 입력" />
        <ArrowDown />
        <PipeStep title="Parser" detail="구문 및 의미 분석" />
        <ArrowDown />
        <PipeStep title="Optimizer" detail="실행 계획 수립 및 비용 비교" />
        <ArrowDown />
        <PipeStep title="Execution Engine" detail="실행 계획 수행" />
        <ArrowDown />
        <PipeStep bg="rgba(16,185,129,0.12)" title="결과 반환" />
      </div>
      <P>여기서 핵심은 옵티마이저입니다.</P>
      <P>옵티마이저는 테이블 통계정보, 인덱스, 데이터 분포 등을 활용해 실행 계획을 선택합니다.</P>

      <Title size="md">3.3 인덱스와 SQL 튜닝</Title>
      <P>인덱스는 데이터 검색 속도를 높이는 자료구조입니다.</P>
      <Figure src={`${IMG}/5.jpg`} ratio="16 / 9" alt="B-Tree 인덱스 조회와 전체 테이블 스캔" source={SRC[5]} />
      <Table
        head={['구분', '특징']}
        rows={[
          ['B-Tree Index', '일반적인 범위 및 동등 검색'],
          ['Bitmap Index', '값의 종류가 적은 컬럼에 유리'],
          ['Clustered Index', '데이터 저장 순서와 인덱스 구조가 밀접'],
          ['Non-Clustered Index', '별도 인덱스 구조로 데이터 위치 참조'],
        ]}
      />
      <P>실제 Oracle에서는 B-Tree 인덱스가 대표적이며, Bitmap Index는 데이터 특성과 갱신 패턴을 고려해 사용합니다.</P>
      <P>SQL 튜닝의 핵심은 다음과 같습니다.</P>
      <Bullets
        ordered
        items={[
          '실행 계획 확인.',
          'Full Table Scan과 Index Scan 비교.',
          '조인 순서와 조인 방식 확인.',
          '인덱스 구성 검토.',
          '통계정보 최신화.',
          '불필요한 데이터 접근 최소화.',
        ]}
      />

      <Title size="md">3.4 데이터베이스 분할과 복제</Title>
      <P>데이터가 커지거나 사용자가 많아지면 단일 DB로 처리하기 어려워집니다.</P>
      <P>이때 분할과 복제를 활용합니다.</P>
      <Figure src={`${IMG}/6.jpg`} ratio="16 / 9" alt="데이터베이스 분할, 샤딩, 복제 구조" source={SRC[6]} />
      <Table
        head={['기술', '의미', '목적']}
        rows={[
          ['Partitioning', '테이블을 논리적·물리적으로 분할', '대용량 관리'],
          ['Sharding', '데이터를 여러 DB 노드에 분산', '수평 확장'],
          ['Replication', '데이터를 다른 노드에 복제', '가용성 및 읽기 분산'],
          ['Query Offloading', '조회를 복제본으로 분산', '원본 부하 감소'],
          ['HA', '장애 발생 시 서비스 전환', '서비스 연속성'],
        ]}
      />
      <P>여기서 Partitioning과 Sharding을 구분해야 합니다.</P>
      <Bullets items={['Partitioning: 하나의 DB 안에서 테이블을 나누는 방식도 포함.', 'Sharding: 여러 DB 서버에 데이터를 분산하는 방식.']} />

      <Title size="md">3.5 RDBMS에서 분산 DB와 NoSQL로</Title>
      <P>데이터 규모와 서비스 요구가 커지면서 데이터베이스 구조도 발전했습니다.</P>
      <div className="flex flex-col gap-2 rounded-xl border border-[#e5e5e5] p-3">
        <FlowStep bg="#DCEAFE" color="#243B53" title="관계형 DB" detail="정형 데이터 · SQL · ACID · 조인" />
        <ArrowDown />
        <FlowStep bg="#DDF3E5" color="#243B53" title="분산 데이터베이스" detail="데이터 분산 · 복제 · 수평 확장" />
        <ArrowDown />
        <FlowStep bg="#EEE5FA" color="#49356A" title="NoSQL / NewSQL" detail="유연한 데이터 구조 · 대규모 분산 처리 · 확장성" />
      </div>
      <P>NoSQL의 대표 유형은 다음과 같습니다.</P>
      <Table
        head={['유형', '데이터 구조', '대표 활용']}
        rows={[
          ['Key-Value', '키와 값', '캐시'],
          ['Document', 'JSON 형태 문서', '유연한 업무 데이터'],
          ['Column Family', '넓은 열 구조', '대규모 분산 데이터'],
          ['Graph', '노드와 관계', '관계 분석'],
        ]}
      />
      <P>분산 데이터베이스에서는 CAP와 PACELC를 이해해야 합니다.</P>
      <Bullets
        items={[
          'CAP: 네트워크 분할 상황에서 일관성과 가용성 사이의 선택.',
          'PACELC: 분할 상황에서는 일관성과 가용성, 정상 상황에서는 지연과 일관성의 선택.',
        ]}
      />
      <P>다만 CAP는 단순히 세 가지 중 두 가지만 선택한다는 의미가 아니라, 네트워크 분할이 발생한 상황에서의 이론적 제약입니다.</P>
      <Divider />

      <Title size="lg">4. ③ 거래와 회복 — 데이터의 일관성과 안정성을 보장한다</Title>
      <Badge tone="info">트랜잭션 관리</Badge>
      <P>
        <B>핵심 질문: 여러 사용자가 동시에 데이터를 변경해도 정확한 결과를 보장할 수 있는가?</B>
      </P>
      <P>데이터베이스는 동시에 여러 사용자가 접근합니다.</P>
      <P>예를 들어 두 사용자가 같은 고객의 미수금을 동시에 수정한다면 데이터가 유실되거나 잘못된 값이 저장될 수 있습니다.</P>
      <P>이를 방지하는 기술이 트랜잭션과 동시성 제어입니다.</P>

      <Title size="md">4.1 트랜잭션과 ACID</Title>
      <P>트랜잭션은 하나의 논리적인 업무 처리 단위입니다.</P>
      <Figure src={`${IMG}/7.jpg`} ratio="16 / 9" alt="트랜잭션 ACID 특성" source={SRC[7]} />
      <Table
        head={['특성', '의미', '설명']}
        rows={[
          ['Atomicity', '원자성', '모두 반영하거나 모두 취소'],
          ['Consistency', '일관성', '제약조건 유지'],
          ['Isolation', '고립성', '동시 실행 간 간섭 제어'],
          ['Durability', '지속성', '커밋 결과 보존'],
        ]}
      />
      <P>예를 들어 ERP에서 전표를 생성한다면 차변과 대변이 함께 반영되어야 합니다.</P>
      <P>중간에 오류가 발생하면 전체 작업을 롤백해야 합니다.</P>

      <Title size="md">4.2 동시성 제어</Title>
      <P>동시성 제어는 여러 트랜잭션이 실행되더라도 직렬 실행과 동일한 결과를 보장하기 위한 기술입니다.</P>
      <P>주요 문제는 다음과 같습니다.</P>
      <Bullets
        items={[
          '갱신 손실: 다른 트랜잭션의 수정 내용을 덮어씀.',
          '현황 파악 오류: 미완료 변경 데이터를 읽음.',
          '모순성: 일부 데이터만 반영된 상태를 읽음.',
          '연쇄 복귀: 다른 트랜잭션이 참조한 작업이 롤백됨.',
          '팬텀 현상: 동일 조건의 재조회에서 새로운 행이 나타남.',
        ]}
      />
      <P>대표적인 제어 기법은 다음과 같습니다.</P>
      <Table
        head={['기법', '핵심 원리']}
        rows={[
          ['Lock', '데이터 접근을 잠금으로 제어'],
          ['2PL', '확장 단계와 축소 단계로 잠금 관리'],
          ['MVCC', '데이터 버전을 유지하여 읽기·쓰기 충돌 완화'],
          ['Timestamp', '트랜잭션 시간 순서로 충돌 제어'],
          ['Validation', '실행 후 검증하여 충돌 여부 확인'],
        ]}
      />

      <Title size="md">4.3 분산 트랜잭션과 장애 회복</Title>
      <P>하나의 트랜잭션이 여러 데이터베이스에 걸쳐 실행되면 분산 트랜잭션이 필요합니다.</P>
      <Bullets items={['2PC: Prepare → Commit/Abort.', 'ARIES: 로그 기반 장애 회복 알고리즘.', 'Checkpoint: 장애 회복 시 로그 재처리 범위를 줄이는 기법.']} />
      <P>ARIES의 핵심은 다음 3단계입니다.</P>
      <Bullets ordered items={['Analysis: 장애 발생 당시 상태 분석.', 'Redo: 필요한 작업 재수행.', 'Undo: 미완료 트랜잭션 취소.']} />
      <P>
        <B>핵심 연결:</B> ACID → 동시성 문제 → Lock/MVCC → 분산 트랜잭션 → 로그 기반 회복.
      </P>
      <Divider />

      <Title size="lg">5. ④ 빅데이터 처리 — 대량의 데이터를 수집하고 처리한다</Title>
      <Badge tone="info">대규모 데이터 처리</Badge>
      <P>
        <B>핵심 질문: 기존 데이터베이스로 처리하기 어려운 대규모 데이터를 어떻게 수집하고 저장하며 분석할 것인가?</B>
      </P>
      <P>기존 RDBMS는 정형 데이터를 안정적으로 처리하는 데 강점이 있습니다.</P>
      <P>하지만 인터넷, IoT, 모바일, 물류 시스템 등에서 발생하는 대량의 데이터는 크기뿐 아니라 생성 속도와 데이터 유형도 다양합니다.</P>
      <P>이러한 문제를 해결하기 위해 빅데이터 기술이 발전했습니다.</P>

      <Title size="md">5.1 빅데이터의 등장과 특징</Title>
      <Figure src={`${IMG}/8.jpg`} ratio="16 / 9" alt="빅데이터 3V 규모, 속도, 다양성" source={SRC[8]} />
      <Table
        head={['특성', '의미', '사례']}
        rows={[
          ['Volume', '데이터 규모', '대량의 운송 이력'],
          ['Velocity', '데이터 생성 속도', '실시간 GPS'],
          ['Variety', '데이터 다양성', 'JSON, 이미지, 로그'],
          ['Veracity', '데이터 신뢰성', '부정확한 센서 데이터'],
          ['Value', '데이터 가치', '운송 최적화'],
        ]}
      />
      <P>3V에서 4V, 5V 등으로 확장되며 빅데이터의 특성을 설명합니다. 다만 V의 개수와 구성은 문헌에 따라 다릅니다.</P>

      <Title size="md">5.2 빅데이터 저장 구조</Title>
      <P>기존 RDBMS는 정해진 스키마를 기반으로 데이터를 저장하지만, 빅데이터 환경에서는 다양한 데이터를 먼저 수집하고 나중에 분석 목적에 맞게 활용하는 방식도 필요합니다.</P>
      <P>여기서 Data Lake가 등장합니다.</P>
      <Figure src={`${IMG}/9.jpg`} ratio="16 / 9" alt="데이터 웨어하우스와 데이터 레이크 비교" source={SRC[9]} />
      <Table
        head={['구분', 'DW', 'Data Lake']}
        rows={[
          ['저장 데이터', '정제된 데이터 중심', '원시 데이터 포함'],
          ['데이터 구조', '정해진 스키마', '유연한 스키마'],
          ['활용 목적', '정형 분석 및 보고', '다양한 분석 및 AI'],
          ['처리 방식', 'Schema-on-Write', 'Schema-on-Read 중심'],
        ]}
      />
      <Bullets
        items={[
          'DW: 분석에 적합하도록 가공한 데이터를 저장.',
          'Data Lake: 원천 데이터를 다양한 형식으로 저장.',
          '스마트 데이터: 단순 데이터에 맥락과 분석을 더해 의사결정에 활용할 수 있도록 한 데이터 개념.',
        ]}
      />

      <Title size="md">5.3 Hadoop과 분산 데이터 처리</Title>
      <Figure src={`${IMG}/10.jpg`} ratio="16 / 9" alt="Hadoop HDFS, YARN, MapReduce 구조" source={SRC[10]} />
      <P>대량의 데이터를 여러 서버에 분산하여 저장하고 처리하기 위해 Hadoop이 발전했습니다.</P>
      <Table
        head={['구성', '역할']}
        rows={[
          ['HDFS', '대용량 파일 분산 저장'],
          ['MapReduce', '데이터를 분산 처리'],
          ['YARN', '클러스터 자원 관리'],
        ]}
      />
      <P>Hadoop 발전 흐름은 다음과 같습니다.</P>
      <Bullets
        items={[
          'Hadoop 1.0: HDFS와 MapReduce 중심.',
          'Hadoop 2.0: YARN을 도입하여 자원 관리와 처리 프레임워크 분리.',
          'Hadoop 3.0: Erasure Coding 등을 활용하여 저장 효율 개선.',
        ]}
      />

      <Title size="md">5.4 Spark와 실시간 스트림 처리</Title>
      <Figure src={`${IMG}/11.jpg`} ratio="16 / 9" alt="Spark 분산 배치와 스트림 처리" source={SRC[11]} />
      <P>Hadoop MapReduce가 디스크 기반의 반복 처리에 부담이 있는 반면, Spark는 메모리 활용을 통해 반복 분석과 대규모 처리를 효율화했습니다.</P>
      <Table
        head={['기술', '역할']}
        rows={[
          ['Hadoop', '분산 저장 및 처리 생태계'],
          ['Spark', '대규모 분산 데이터 처리'],
          ['Storm', '실시간 스트림 처리'],
          ['Kafka', '이벤트 수집 및 전달'],
        ]}
      />
      <P>Kafka는 데이터 처리 엔진이라기보다는 이벤트 스트리밍 플랫폼입니다.</P>
      <P>예를 들어 물류 시스템에서는 다음과 같이 활용할 수 있습니다.</P>
      <Bullets
        items={[
          '운송 차량 GPS 데이터 발생.',
          'Kafka가 GPS 이벤트 수집.',
          'Spark가 운송 현황 및 이동 패턴 분석.',
          '분석 결과를 대시보드와 업무 시스템에 전달.',
        ]}
      />

      <Title size="md">5.5 Lambda와 Kappa 아키텍처</Title>
      <P>실시간 분석을 위한 대표적인 데이터 처리 아키텍처입니다.</P>
      <Figure src={`${IMG}/12.jpg`} ratio="16 / 9" alt="Lambda 아키텍처와 Kappa 아키텍처 비교" source={SRC[12]} />
      <Table
        head={['구분', 'Lambda', 'Kappa']}
        rows={[
          ['처리 구조', '배치 + 실시간', '스트림 중심'],
          ['데이터 경로', '2개', '1개'],
          ['장점', '대규모 과거 데이터와 실시간 처리 결합', '구조 단순화'],
          ['단점', '두 경로의 관리 복잡성', '스트림 재처리 부담'],
        ]}
      />
      <P>핵심은 배치 처리와 스트림 처리의 차이입니다.</P>
      <Bullets items={['배치: 일정량의 데이터를 모아서 처리.', '스트림: 데이터가 발생하는 대로 연속 처리.']} />
      <P>
        <B>핵심 연결:</B> 3V → Data Lake → Hadoop → Spark/Kafka → Lambda/Kappa.
      </P>
      <Divider />

      <Title size="lg">6. ⑤ BI·데이터 마이닝 — 데이터에서 지식을 발견한다</Title>
      <Badge tone="success">데이터 분석 및 활용</Badge>
      <P>
        <B>핵심 질문: 저장된 데이터를 어떻게 분석하여 의미 있는 정보와 지식을 도출할 것인가?</B>
      </P>
      <P>앞의 단계에서 데이터를 설계하고 저장하고 처리했다면, 이제 그 데이터를 분석하여 의사결정에 활용해야 합니다.</P>
      <P>이 영역은 기술사에서 데이터웨어하우스, OLAP, 데이터 마이닝, 분석 알고리즘을 연결해서 공부해야 합니다.</P>

      <Title size="md">6.1 BI와 데이터웨어하우스</Title>
      <P>BI(Business Intelligence)는 기업 데이터를 수집하고 분석하여 의사결정을 지원하는 체계입니다.</P>
      <Figure src={`${IMG}/13.jpg`} ratio="16 / 9" alt="BI, 데이터웨어하우스, ETL, 데이터마트, 대시보드" source={SRC[13]} />
      <P>BI의 대표적인 구성은 다음과 같습니다.</P>
      <Bullets
        ordered
        items={['운영 데이터 수집.', 'ETL을 통한 데이터 추출·변환·적재.', 'DW에 통합 데이터 저장.', '데이터마트 구성.', 'OLAP 및 분석.', '보고서와 대시보드 제공.']}
      />
      <Table
        head={['구성', '역할']}
        rows={[
          ['DW', '기업 통합 분석 데이터 저장'],
          ['Data Mart', '특정 부서나 업무 중심 데이터 저장'],
          ['ETL', '데이터 추출·변환·적재'],
          ['OLAP', '다차원 분석'],
          ['Visualization', '분석 결과 시각화'],
        ]}
      />

      <Title size="md">6.2 다차원 모델링과 OLAP</Title>
      <Figure src={`${IMG}/14.jpg`} ratio="16 / 9" alt="OLAP 큐브의 slice, dice, drill-down, roll-up" source={SRC[14]} />
      <P>OLAP는 데이터를 여러 차원으로 분석하는 기술입니다.</P>
      <P>예를 들어 물류기업의 매출을 다음 기준으로 분석할 수 있습니다.</P>
      <Bullets items={['시간: 연도, 월, 일', '지역: 국가, 지점', '고객: 고객사, 업종', '서비스: 항공, 해상, 육상']} />
      <P>OLAP의 대표 연산은 다음과 같습니다.</P>
      <Table
        head={['연산', '의미']}
        rows={[
          ['Roll-up', '상세 데이터를 상위 수준으로 집계'],
          ['Drill-down', '집계 데이터를 상세 수준으로 분석'],
          ['Slice', '특정 차원 값 선택'],
          ['Dice', '여러 차원 조건으로 데이터 선택'],
          ['Pivot', '분석 관점 변경'],
        ]}
      />
      <Title size="md">Star Schema와 Snowflake Schema</Title>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Figure src={`${IMG}/15.jpg`} ratio="5 / 4" alt="Star Schema의 Fact와 Dimension" source={SRC[15]} />
          <p className="text-center text-[16px] font-semibold leading-7 text-[#0d0d0d]">Star Schema</p>
          <p className="text-center text-[13px] leading-5 text-[#5d5d5d]">중앙 Fact Table과 비정규화된 Dimension Table</p>
        </div>
        <div className="flex flex-col gap-2">
          <Figure src={`${IMG}/16.jpg`} ratio="5 / 4" alt="Snowflake Schema의 정규화된 Dimension" source={SRC[16]} />
          <p className="text-center text-[16px] font-semibold leading-7 text-[#0d0d0d]">Snowflake Schema</p>
          <p className="text-center text-[13px] leading-5 text-[#5d5d5d]">Dimension Table을 정규화한 구조</p>
        </div>
      </div>
      <Bullets items={['Fact Table: 매출액, 운송 건수 등 측정 대상.', 'Dimension Table: 시간, 고객, 지역 등 분석 기준.']} />
      <P>Star Schema는 구조가 단순하고 조회가 편리하며, Snowflake Schema는 차원 데이터의 중복을 줄이는 데 유리합니다.</P>

      <Title size="md">6.3 데이터 마이닝</Title>
      <P>데이터 마이닝은 대량의 데이터에서 유용한 패턴과 규칙을 발견하는 기술입니다.</P>
      <P>대표적인 분석 유형은 다음과 같습니다.</P>
      <Table
        head={['분석 유형', '목적', '대표 알고리즘']}
        rows={[
          ['분류', '정해진 범주 예측', 'Decision Tree'],
          ['군집', '유사 데이터 그룹화', 'K-means'],
          ['연관', '함께 발생하는 관계 발견', 'Apriori'],
          ['회귀', '연속적인 값 예측', 'Linear Regression'],
          ['이상 탐지', '비정상 패턴 탐색', 'Isolation Forest'],
        ]}
      />
      <P>여기서 CRISP-DM과 SEMMA는 데이터 마이닝 수행 절차입니다.</P>
      <Figure src={`${IMG}/17.jpg`} ratio="16 / 9" alt="CRISP-DM 6단계" source={SRC[17]} />
      <P>CRISP-DM은 다음 6단계입니다.</P>
      <Bullets
        ordered
        items={[
          'Business Understanding: 업무 이해.',
          'Data Understanding: 데이터 이해.',
          'Data Preparation: 데이터 준비.',
          'Modeling: 모델링.',
          'Evaluation: 평가.',
          'Deployment: 배포.',
        ]}
      />
      <P>SEMMA는 다음 5단계입니다.</P>
      <Bullets items={['Sample', 'Explore', 'Modify', 'Model', 'Assess']} />
      <P>CRISP-DM은 업무 문제에서 출발해 배포까지 연결하는 절차라는 점을 기억하면 됩니다.</P>

      <Title size="md">6.4 연관규칙 분석과 Apriori</Title>
      <Figure src={`${IMG}/18.jpg`} ratio="16 / 9" alt="연관규칙의 지지도, 신뢰도, 향상도" source={SRC[18]} />
      <P>연관규칙은 특정 항목이 발생할 때 다른 항목도 함께 발생하는 패턴을 찾습니다.</P>
      <P>예를 들어 물류 거래에서 항공 운송을 이용하는 고객이 특정 통관 서비스를 함께 이용하는 패턴을 찾는 것입니다.</P>
      <P>대표적인 평가 지표는 다음과 같습니다.</P>
      <Table
        head={['지표', '의미']}
        rows={[
          ['Support', '항목들이 함께 발생하는 비율'],
          ['Confidence', 'A가 발생했을 때 B도 발생하는 비율'],
          ['Lift', 'A와 B의 발생이 독립적일 때보다 얼마나 더 연관되는지'],
        ]}
      />
      <P>수식으로 이해하면 다음과 같습니다.</P>
      <Bullets
        items={[
          'Support(A ⇒ B) = P(A ∩ B)',
          'Confidence(A ⇒ B) = P(A ∩ B) / P(A)',
          'Lift(A ⇒ B) = P(B|A) / P(B)',
        ]}
      />
      <P>Lift가 1보다 크면 양의 연관성을 의미합니다.</P>
      <P>Apriori는 빈발 항목 집합을 찾고 이를 바탕으로 연관규칙을 생성하는 알고리즘입니다.</P>

      <Title size="md">6.5 군집화와 앙상블</Title>
      <P>군집화는 비슷한 특성을 가진 데이터를 그룹화합니다.</P>
      <P>대표적으로 K-means가 있습니다.</P>
      <P>앙상블은 여러 모델을 결합하여 예측 성능을 개선하는 방법입니다.</P>
      <Table
        head={['구분', '원리', '대표 기술']}
        rows={[
          ['Bagging', '여러 모델을 병렬 학습 후 결합', 'Random Forest'],
          ['Boosting', '이전 모델의 오류를 보완하며 순차 학습', 'AdaBoost, XGBoost'],
        ]}
      />
      <P>여기서 주의할 점은 Random Forest는 Bagging 기반의 앙상블이라는 것입니다.</P>
      <P>
        <B>핵심 연결:</B> BI → DW → OLAP → 다차원 모델 → Data Mining → 분류·군집·연관·예측.
      </P>
      <Divider />

      <Title size="lg">7. ⑥ 데이터 거버넌스 — 데이터의 품질과 신뢰를 관리한다</Title>
      <Badge tone="info">관리 및 통제</Badge>
      <P>
        <B>핵심 질문: 기업 전체에서 데이터를 일관되고 정확하게 관리하고 안전하게 활용할 수 있는가?</B>
      </P>
      <P>데이터가 많아지고 여러 시스템에서 공유되면 데이터의 중복, 불일치, 품질 저하, 보안 문제가 발생합니다.</P>
      <P>이를 해결하기 위해 데이터 거버넌스가 필요합니다.</P>

      <Title size="md">7.1 데이터 거버넌스의 개념</Title>
      <P>데이터 거버넌스는 조직 내 데이터의 소유권, 표준, 품질, 보안 및 관리 책임을 정하는 체계입니다.</P>
      <Figure src={`${IMG}/19.jpg`} ratio="16 / 9" alt="데이터 거버넌스의 품질, 메타데이터, 마스터 데이터, 보안" source={SRC[19]} />
      <P>주요 구성요소는 다음과 같습니다.</P>
      <Table
        head={['구성', '역할']}
        rows={[
          ['데이터 표준', '용어, 코드, 도메인 통일'],
          ['데이터 품질', '정확성, 완전성, 일관성 확보'],
          ['메타데이터', '데이터의 의미와 구조 관리'],
          ['MDM', '기준정보 통합 관리'],
          ['데이터 계보', '데이터 생성 및 변경 이력 추적'],
          ['보안', '접근권한, 암호화, 감사'],
          ['조직 및 정책', '소유자와 관리 책임 정의'],
        ]}
      />

      <Title size="md">7.2 데이터 표준화와 품질관리</Title>
      <P>데이터 표준화는 서로 다른 시스템이 동일한 의미의 데이터를 동일한 기준으로 사용하도록 만드는 것입니다.</P>
      <P>예를 들어 ERP와 WMS에서 고객코드, 국가코드, 통화코드가 서로 다르면 데이터 통합에 문제가 생깁니다.</P>
      <P>이를 해결하기 위해 다음을 관리합니다.</P>
      <Bullets items={['표준 용어', '표준 도메인', '표준 코드', '명명 규칙', '데이터 타입 및 길이']} />
      <P>데이터 품질은 다음 기준으로 관리합니다.</P>
      <Table
        head={['품질 요소', '의미']}
        rows={[
          ['정확성', '실제 사실과 일치'],
          ['완전성', '필요한 데이터 누락 없음'],
          ['일관성', '시스템 간 값의 모순 없음'],
          ['유효성', '정해진 규칙 준수'],
          ['유일성', '불필요한 중복 없음'],
          ['적시성', '필요한 시점에 데이터 제공'],
        ]}
      />
      <P>Data Profiling은 데이터의 분포, NULL, 중복, 이상값 등을 분석하여 품질 문제를 발견하는 기술입니다.</P>

      <Title size="md">7.3 MDM과 메타데이터</Title>
      <P>여기서는 MDM과 메타데이터를 구분해야 합니다.</P>
      <P>
        <B>MDM(Master Data Management)</B>
      </P>
      <P>기업의 여러 시스템에서 공통으로 사용하는 기준정보를 통합 관리합니다.</P>
      <P>예를 들어 다음과 같습니다.</P>
      <Bullets items={['고객 마스터', '거래처 마스터', '상품 마스터', '조직 마스터', '계정과목 마스터']} />
      <P>
        <B>메타데이터(Metadata)</B>
      </P>
      <P>데이터의 구조와 의미, 관리 정보를 설명하는 데이터입니다.</P>
      <P>예를 들어 DB 컬럼이 CUSTOMER_CODE라면 다음 정보가 메타데이터가 됩니다.</P>
      <Bullets items={['컬럼명', '데이터 타입', '길이', '설명', '소유 부서', '원천 시스템', '변경 이력']} />

      <Title size="md">7.4 데이터 계보와 디지털 큐레이션</Title>
      <P>데이터 계보(Data Lineage)는 데이터가 어디에서 생성되어 어떤 과정을 거쳐 최종 결과에 도달했는지 추적하는 기술입니다.</P>
      <P>예를 들어 ERP 매출 데이터가 DW로 전달되고 BI 보고서에 반영되는 과정을 추적할 수 있습니다.</P>
      <P>디지털 큐레이션은 디지털 자산을 선정하고 보존하며 설명하고 재사용할 수 있도록 관리하는 활동입니다.</P>

      <Title size="md">7.5 공공데이터와 데이터 개방</Title>
      <P>공공데이터는 정부와 공공기관이 보유한 데이터를 국민과 기업이 활용할 수 있도록 개방하는 영역입니다.</P>
      <Table
        head={['기술 및 제도', '의미']}
        rows={[
          ['공공데이터', '공공기관 보유 데이터 개방'],
          ['LOD', '데이터 간 의미적 연결을 통한 개방'],
          ['CKAN', '데이터셋 공개 및 관리 플랫폼'],
          ['공공데이터 품질인증', '공공데이터 품질 수준 평가'],
          ['데이터 산업법', '데이터 산업의 육성 및 기반 조성'],
        ]}
      />
      <P>LOD(Linked Open Data)는 URI와 표준 기술을 활용하여 데이터를 연결하고 기계가 이해할 수 있는 형태로 공개하는 방식입니다.</P>
      <P>CKAN은 데이터셋의 등록, 검색, 공개 등을 지원하는 오픈소스 데이터 포털 플랫폼입니다.</P>

      <Title size="md">7.6 데이터베이스 보안 및 감리</Title>
      <P>데이터 거버넌스의 마지막은 보안과 관리 수준 검증입니다.</P>
      <Bullets
        items={[
          '인증: 사용자 신원 확인.',
          '권한 관리: 최소 권한 부여.',
          '암호화: 저장 및 전송 데이터 보호.',
          '감사: 접근과 변경 이력 관리.',
          '백업: 장애 및 데이터 손실 대비.',
          '개인정보 보호: 수집·이용·보유·파기 관리.',
        ]}
      />
      <P>DB 감리와 빅데이터 감리는 데이터 구조, 품질, 보안, 성능 및 구축 과정이 적절한지 점검하는 활동입니다.</P>
      <P>
        <B>핵심 연결:</B> 데이터 거버넌스 → 표준화 → 품질 → 메타데이터 → MDM → 데이터 계보 → 보안 및 법제.
      </P>
      <Divider />

      <Title size="lg">8. 전체 영역을 연결하는 핵심 구조</Title>
      <P>지금까지 6개 영역을 살펴봤습니다. 기술사 시험에서는 각각을 따로 암기하기보다 다음과 같이 하나의 시스템으로 연결해서 이해하는 것이 중요합니다.</P>
      <div className="flex flex-col gap-3 rounded-xl border border-[#e5e5e5] p-3">
        <p className="text-center text-[16px] font-semibold leading-7 text-[#0d0d0d]">기업 데이터 플랫폼 전체 구조</p>
        <FlowStep bg="#DCEAFE" color="#243B53" title="① 데이터 모델링" detail="ERD · 정규화 · 무결성" />
        <ArrowDown />
        <FlowStep bg="#DCEAFE" color="#243B53" title="② 데이터베이스 구축 및 운영" detail="RDBMS · SQL · Index · NoSQL · 분산 DB" />
        <ArrowDown />
        <FlowStep bg="#DCEAFE" color="#243B53" title="③ 트랜잭션 및 회복" detail="ACID · Lock · MVCC · Recovery" />
        <ArrowDown />
        <FlowStep bg="#DCEAFE" color="#243B53" title="④ 빅데이터 수집 및 처리" detail="Data Lake · Hadoop · Spark · Kafka" />
        <ArrowDown />
        <FlowStep bg="#DDF3E5" color="#1F4D45" title="⑤ 데이터 분석 및 활용" detail="DW · BI · OLAP · Data Mining" />
        <ArrowDown />
        <FlowStep bg="#DDF3E5" color="#1F4D45" title="⑥ 데이터 거버넌스" detail="표준 · 품질 · MDM · 메타데이터 · 보안" />
        <Divider subtle />
        <p className="text-center text-[13px] leading-5 text-[#5d5d5d]">거버넌스는 마지막 단계에만 적용하는 것이 아니라 전체 과정에 걸쳐 적용됩니다.</p>
      </div>

      <Title size="lg">9. 현재 목차에서 보완하거나 위치를 조정할 항목</Title>
      <P>162개 키워드를 모두 동일한 중요도로 공부할 필요는 없습니다. 기술사 관점에서 다음과 같이 정리하는 것이 좋습니다.</P>
      <Table
        head={['현재 항목', '조정 방향']}
        rows={[
          ['카디넬러티', '관계의 대응 수와 데이터 값의 고유도(Cardinality)를 구분'],
          ['OLTP', 'DB 운영 및 트랜잭션 영역에 연결'],
          ['Star/Snowflake', 'BI·DW 영역에 배치'],
          ['Row/Column 기반 DB', 'DB 저장 구조에 배치'],
          ['Spatial DB', '특수 목적 데이터베이스로 구분'],
          ['R·Data Science', '분석 도구 및 분석 방법론에 연결'],
          ['TPC·SPEC', '성능 측정 및 벤치마크 영역으로 구분'],
          ['BI 2.0·BI 3.0', '발전 개념으로 참고하되 우선순위 낮춤'],
          ['데이터베이스 보안', '거버넌스와 DB 운영 양쪽에 연결'],
          ['데이터베이스 감리', '데이터 관리 및 정보시스템 감리와 연결'],
        ]}
      />
      <P>특히 다음 항목은 추가 학습을 권장합니다.</P>
      <Bullets
        items={[
          'SQL 실행계획과 비용 기반 옵티마이저(CBO)',
          'B-Tree 인덱스와 인덱스 튜닝',
          '데이터베이스 정규화와 함수 종속',
          '데이터웨어하우스 ETL/ELT',
          '데이터 레이크하우스(Data Lakehouse)',
          'CDC(Change Data Capture)',
          '데이터 품질 차원과 품질 측정',
          '데이터 계보(Data Lineage)',
          '데이터 카탈로그(Data Catalog)',
          '데이터 메시(Data Mesh)',
        ]}
      />

      <Title size="lg">10. 정보관리기술사 학습 우선순위</Title>
      <P>현재 목차를 기준으로 학습할 때는 다음 순서를 권장합니다.</P>
      <div className="flex flex-col gap-3 rounded-xl border border-[#e5e5e5] p-3">
        <p className="text-[16px] font-semibold leading-7 text-[#0d0d0d]">우선 학습할 핵심 주제</p>
        <div className="flex items-center justify-between gap-3">
          <p className="text-[16px] font-semibold leading-7 text-[#0d0d0d]">1순위: 데이터베이스 설계와 운영</p>
          <Badge tone="success">최우선</Badge>
        </div>
        <p className="text-[15px] leading-6 text-[#0d0d0d]">정규화, ERD, SQL, 인덱스, 옵티마이저, 트랜잭션, 동시성 제어</p>
        <p className="text-[13px] leading-5 text-[#5d5d5d]">기초가 되는 영역이며 다른 데이터 기술을 이해하는 기반</p>
        <Divider subtle />
        <p className="text-[16px] font-semibold leading-7 text-[#0d0d0d]">2순위: 데이터웨어하우스와 분석</p>
        <p className="text-[15px] leading-6 text-[#0d0d0d]">DW, OLAP, Data Mart, Data Mining, CRISP-DM, 연관규칙</p>
        <p className="text-[13px] leading-5 text-[#5d5d5d]">데이터를 정보와 지식으로 전환하는 핵심</p>
        <Divider subtle />
        <p className="text-[16px] font-semibold leading-7 text-[#0d0d0d]">3순위: 빅데이터 아키텍처</p>
        <p className="text-[15px] leading-6 text-[#0d0d0d]">Hadoop, Spark, Kafka, Data Lake, Lambda, Kappa, CAP</p>
        <p className="text-[13px] leading-5 text-[#5d5d5d]">대규모 분산 데이터 처리의 구조 이해</p>
        <Divider subtle />
        <p className="text-[16px] font-semibold leading-7 text-[#0d0d0d]">4순위: 데이터 거버넌스</p>
        <p className="text-[15px] leading-6 text-[#0d0d0d]">표준화, 품질, MDM, 메타데이터, 데이터 계보, 보안</p>
        <p className="text-[13px] leading-5 text-[#5d5d5d]">기업 데이터 관리와 통제 체계 이해</p>
      </div>

      <Title size="md">11. 인공지능과 데이터분석의 연결</Title>
      <P>앞서 공부한 8번 인공지능과 이번 7번 데이터분석은 서로 밀접하게 연결됩니다.</P>
      <Table
        head={['데이터분석(7번)', '인공지능(8번)', '연결 관계']}
        rows={[
          ['데이터 수집·정제', '학습 데이터 처리', '학습 데이터 준비'],
          ['데이터 마이닝', '머신러닝', '데이터 패턴 학습'],
          ['군집·분류', 'ML 알고리즘', '예측 및 분류'],
          ['DW·Data Lake', 'AI 데이터 플랫폼', '데이터 저장 기반'],
          ['데이터 품질', 'AI 학습 데이터 품질', '모델 성능에 영향'],
          ['메타데이터', 'Feature 관리', '데이터 의미 및 특성 관리'],
          ['데이터 거버넌스', 'AI Governance', '데이터와 AI 통합 관리'],
        ]}
      />
      <P>
        <B>가장 중요한 차이점은 다음과 같습니다.</B>
      </P>
      <Bullets
        items={[
          '데이터분석은 데이터에서 의미와 패턴을 찾아 의사결정에 활용하는 데 초점을 둡니다.',
          '인공지능은 데이터를 학습하여 예측·추론·생성 등의 지능적 기능을 구현하는 데 초점을 둡니다.',
        ]}
      />
      <P>따라서 7번 데이터분석을 먼저 이해하면 8번 인공지능의 머신러닝, 데이터 전처리, 학습 데이터 품질, 모델 운영을 훨씬 수월하게 이해할 수 있습니다.</P>
      <P>
        기술사 공부에서는 <B>데이터를 어떻게 관리하는가 → 어떻게 분석하는가 → 어떻게 지능적으로 활용하는가</B>라는 세 단계의 큰 흐름을 기억하는 것이 핵심입니다.
      </P>
    </GtpDialog>
  );
}
