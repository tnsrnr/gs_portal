'use client';

import type { ReactNode } from 'react';
import { ArrowDown, B, Bullets, Divider, Figure, GtpDialog, P, Table, Title } from './gtp-datastructure';

const IMG = '/images/gpt-pm';

const SRC = {
  1: 'https://t2informatik.de/en/smartpedia/work-breakdown-structure/',
  2: 'https://www.toolshero.com/project-management/critical-path-method-cpm/',
  3: 'https://www.slideserve.com/lloyd/goldratt-s-critical-chain',
  4: 'https://binariks.com/blog/software-development-models/',
  5: 'https://viblo.asia/p/top-7-models-for-successful-software-development-projects-pgjLNmrjJ32',
  6: 'https://www.boardinfinity.com/blog/a-quick-guide-to-prototype-model-in-software-engineering/',
  7: 'https://www.slideserve.com/drew-clay/com822j1',
  8: 'https://womeninproduct.medium.com/ask-women-in-product-how-do-you-manage-scrum-for-multiple-teams-within-the-same-cycle-b59b57fb139b',
  9: 'https://www.linkedin.com/pulse/cicd-just-pipeline-hani-haham-hwjhf',
  10: 'https://www.drawio.com/docs/diagram-types/uml/sequence-diagrams/',
  11: 'https://dev.to/dinakajoy/microservices-vs-monolithic-vs-modular-architecture-choosing-the-right-approach-1jn7',
  12: 'https://last9.io/blog/monolithic-vs-microservices/',
  13: 'https://vfunction.com/blog/enterprise-software-architecture-patterns/',
  14: 'https://medium.com/@mahmoudsallam2111/%EF%B8%8Ffrom-sidecars-to-service-meshes-how-modern-systems-achieve-reliability-and-observability-d19dd3f5f795',
  15: 'https://storage.googleapis.com/dqzhekeqhdmkee/what-does-a-black-box-mean-in-a-dream.html',
  16: 'https://www.slideserve.com/broderick-ross/chapter-6-software-verification',
  17: 'https://www.monterail.com/blog/software-qa-standards-iso-25010',
} as const;

function FlowStep({ bg, color, title, detail }: { bg: string; color?: string; title: string; detail?: string }) {
  return (
    <div className="flex flex-col items-center gap-1 rounded-lg p-3 text-center" style={{ background: bg }}>
      <p className="text-[16px] font-semibold leading-7 text-[#0d0d0d]">{title}</p>
      {detail && (
        <p className="text-[13px] leading-5" style={{ color: color || '#5d5d5d' }}>
          {detail}
        </p>
      )}
    </div>
  );
}

function MathBlock({ children }: { children: ReactNode }) {
  return <div className="py-1 text-center font-serif text-[18px] italic leading-8 text-[#0d0d0d]">{children}</div>;
}

function Card({ title, detail, bg }: { title: string; detail: string; bg: string }) {
  return (
    <div className="flex flex-col gap-1 rounded-lg p-3" style={{ background: bg }}>
      <p className="text-[16px] font-semibold leading-7 text-[#0d0d0d]">{title}</p>
      <p className="text-[14px] leading-6 text-[#5d5d5d]">{detail}</p>
    </div>
  );
}

export function GptPmDialog({ onClose }: { onClose: () => void }) {
  return (
    <GtpDialog label="gpt 프로젝트관리·소프트웨어 흐름 설명" onClose={onClose}>
      <Title size="xl">2·3. 프로젝트관리·소프트웨어</Title>
      <P>일을 끝낸다</P>
      <P>
        프로젝트관리·소프트웨어 영역은 <B>정보시스템을 성공적으로 개발하기 위해 일을 어떻게 계획하고 통제할 것인가, 그리고 실제 소프트웨어를 어떻게 만들고 검증할 것인가</B>를 학습하는 영역이다.
      </P>
      <P>정보관리기술사에서는 단순히 개발방법론이나 프로젝트 관리 용어를 암기하는 것이 아니라, 다음과 같은 전체 흐름을 이해해야 한다.</P>
      <Bullets
        items={[
          '프로젝트를 시작하고 범위·일정·원가·자원을 관리하는 방법',
          '사용자 요구사항을 분석하고 시스템 구조와 설계를 만드는 방법',
          '소프트웨어를 개발하고 배포하는 방법',
          '테스트와 품질관리를 통해 결함을 예방하고 검증하는 방법',
          '프로젝트와 소프트웨어 개발 과정에서 발생하는 위험을 통제하는 방법',
        ]}
      />
      <Divider />

      <Title size="lg">1. 기술사 관점에서 바라보는 전체 흐름</Title>
      <P>정보관리기술사 시험에서 이 영역을 바라볼 때 가장 중요한 질문은 다음과 같다.</P>
      <div className="flex flex-col gap-3 rounded-xl border border-[#e5e5e5] p-3">
        <FlowStep bg="#E8F1FC" color="#244A70" title="① 프로젝트를 어떻게 성공시킬 것인가?" detail="범위, 일정, 원가, 품질, 인력, 위험, 이해관계자 관리" />
        <ArrowDown />
        <FlowStep bg="#E8F1FC" color="#244A70" title="② 무엇을 개발해야 하는가?" detail="요구사항 도출 → 분석 → 명세 → 검증" />
        <ArrowDown />
        <FlowStep bg="#E8F1FC" color="#244A70" title="③ 어떻게 개발할 것인가?" detail="SDLC → 개발방법론 → 애자일 → DevOps" />
        <ArrowDown />
        <FlowStep bg="#E8F1FC" color="#244A70" title="④ 시스템을 어떻게 설계할 것인가?" detail="UML → 아키텍처 → 설계 원칙 → 디자인 패턴" />
        <ArrowDown />
        <FlowStep bg="#E8F1FC" color="#244A70" title="⑤ 제대로 만들어졌는가?" detail="테스트 → 결함 관리 → 품질보증 → 품질인증" />
        <ArrowDown />
        <FlowStep bg="#E8F1FC" color="#244A70" title="⑥ 지속적으로 운영하고 개선할 수 있는가?" detail="유지보수 → 형상관리 → 기술부채 → 프로세스 개선" />
      </div>
      <P>이 흐름을 머릿속에 넣어두면 179개 키워드가 개별적인 지식이 아니라 하나의 소프트웨어 개발 생명주기로 연결된다.</P>
      <Divider />

      <Title size="lg">2. 프로젝트로 끝낸다 — 프로젝트 관리</Title>
      <p className="text-[13px] leading-5 text-[#5d5d5d]">31개 · 프로젝트의 시작부터 종료까지 관리하는 영역</p>

      <Title size="md">2.1 프로젝트 관리가 필요한 이유</Title>
      <P>기업이 ERP를 신규 구축한다고 가정해 보자.</P>
      <P>개발자에게 코딩만 맡긴다고 프로젝트가 성공하는 것은 아니다.</P>
      <Bullets
        items={[
          '어떤 기능까지 개발할 것인가?',
          '언제까지 완료할 것인가?',
          '예산은 얼마나 필요한가?',
          '개발 인력은 몇 명인가?',
          '외부 업체와 계약은 어떻게 할 것인가?',
          '일정이 지연되면 어떻게 대응할 것인가?',
        ]}
      />
      <P>이러한 문제를 체계적으로 관리하는 것이 프로젝트 관리다.</P>
      <P>
        <B>프로젝트 관리의 3단계 구조</B>
      </P>
      <div className="flex flex-col gap-2 rounded-xl border border-[#e5e5e5] p-3">
        <Card bg="rgba(59,130,246,0.10)" title="프로젝트 관리" detail="개별 프로젝트 하나를 성공적으로 완료" />
        <ArrowDown />
        <Card bg="rgba(59,130,246,0.10)" title="프로그램 관리" detail="서로 연관된 여러 프로젝트를 묶어 시너지와 편익을 관리" />
        <ArrowDown />
        <Card bg="rgba(59,130,246,0.10)" title="포트폴리오 관리" detail="기업 전략에 맞춰 투자 우선순위와 프로젝트 구성을 관리" />
      </div>
      <P>여기서 핵심 차이는 관리 대상과 목적이다.</P>
      <Table
        head={['구분', '핵심 목적']}
        rows={[
          ['프로젝트', '개별 결과물 완성'],
          ['프로그램', '연관 프로젝트의 통합 편익'],
          ['포트폴리오', '조직 전략과 투자 최적화'],
        ]}
      />
      <P>예를 들어 물류회사가 디지털 전환을 추진한다면 다음과 같이 구분할 수 있다.</P>
      <Bullets items={['프로젝트: 화주 포털 구축', '프로그램: 디지털 포워딩 전환 사업', '포트폴리오: ERP 고도화, AI 도입, WMS 구축 등 전체 투자 관리']} />

      <Title size="md">2.2 프로젝트 관리의 조직과 이해관계자</Title>
      <P>프로젝트는 PM 혼자 수행하는 것이 아니다.</P>
      <P>발주사, 개발사, 사용자, 경영진, 외부 공급업체 등 여러 이해관계자가 참여한다.</P>
      <P>여기서 등장하는 개념이 다음과 같다.</P>
      <P>
        <B>Stakeholder Management</B>
      </P>
      <P>프로젝트에 영향을 주거나 영향을 받는 이해관계자를 식별하고, 기대와 요구를 관리하는 활동이다.</P>
      <P>
        <B>PMO(Project Management Office)</B>
      </P>
      <P>조직 차원에서 프로젝트 관리 표준, 방법론, 자원, 일정 등을 지원하거나 통제하는 조직이다.</P>
      <P>
        <B>조직유형</B>
      </P>
      <P>PM이 실질적으로 어느 정도의 권한을 갖는지를 결정한다.</P>
      <Table
        head={['조직유형', '특징']}
        rows={[
          ['기능조직', '부서장이 인력과 자원을 통제'],
          ['약한 매트릭스', 'PM보다 기능부서장의 권한이 큼'],
          ['균형 매트릭스', 'PM과 기능부서장이 권한을 공유'],
          ['강한 매트릭스', 'PM의 권한이 상대적으로 큼'],
          ['프로젝트조직', 'PM이 인력과 예산을 강하게 통제'],
        ]}
      />
      <P>기술사에서는 조직유형과 PM 권한, 의사결정 구조를 연결해서 이해해야 한다.</P>

      <Title size="md">2.3 프로젝트의 범위와 일정 관리</Title>
      <P>프로젝트에서 가장 먼저 명확히 해야 할 것은 무엇을 만들 것인가이다.</P>
      <P>
        <B>Scope Management</B>
      </P>
      <P>프로젝트에서 수행할 업무와 수행하지 않을 업무를 명확하게 정의하고 통제한다.</P>
      <P>여기서 핵심 도구가 WBS다.</P>
      <Figure src={`${IMG}/1.jpg`} ratio="16 / 9" alt="작업분류체계 WBS" source={SRC[1]} />
      <P>
        <B>WBS(Work Breakdown Structure)</B>
      </P>
      <P>프로젝트의 전체 범위를 인도물 중심으로 계층적으로 분해한 구조다.</P>
      <P>예를 들어 ERP 구축 프로젝트라면 다음과 같이 나눌 수 있다.</P>
      <pre className="overflow-x-auto rounded-xl border border-[#e5e5e5] bg-[#f7f7f8] p-3 text-[13px] leading-6 text-[#0d0d0d]">{`ERP 구축 프로젝트
 ├─ 1. 시스템 분석
 │   ├─ 요구사항 분석
 │   └─ 업무 프로세스 분석
 ├─ 2. 시스템 설계
 │   ├─ DB 설계
 │   └─ 화면 설계
 ├─ 3. 시스템 개발
 │   ├─ 회계 모듈
 │   └─ 물류 모듈
 └─ 4. 테스트 및 오픈
     ├─ 통합 테스트
     └─ 사용자 인수 테스트`}</pre>
      <P>WBS의 최하위 구성요소를 작업패키지(Work Package)라고 한다.</P>
      <P>WBS를 만들었다면 다음에는 일정이 필요하다.</P>
      <P>
        <B>Schedule Management</B>
      </P>
      <P>활동을 정의하고, 선후행 관계와 소요 기간을 산정해 일정을 수립하고 통제하는 관리다.</P>
      <P>여기서 중요한 것이 CPM과 CCM이다.</P>
      <div className="grid gap-3 md:grid-cols-2">
        <div className="flex flex-col gap-2 rounded-xl border border-[#e5e5e5] p-3">
          <p className="text-[16px] font-semibold leading-7 text-[#0d0d0d]">CPM</p>
          <Figure src={`${IMG}/2.jpg`} ratio="5 / 4" alt="주공정법 CPM 예" source={SRC[2]} />
          <p className="text-[13px] leading-5 text-[#5d5d5d]">주공정과 여유시간을 계산해 프로젝트 최소 기간을 파악한다.</p>
        </div>
        <div className="flex flex-col gap-2 rounded-xl border border-[#e5e5e5] p-3">
          <p className="text-[16px] font-semibold leading-7 text-[#0d0d0d]">CCM</p>
          <Figure src={`${IMG}/3.jpg`} ratio="5 / 4" alt="주공정연쇄 CCM과 버퍼" source={SRC[3]} />
          <p className="text-[13px] leading-5 text-[#5d5d5d]">자원 제약을 고려하고 버퍼를 이용해 일정을 관리한다.</p>
        </div>
      </div>
      <P>두 기법의 차이를 이해해야 한다.</P>
      <Bullets items={['CPM: 작업 간 논리적 선후관계와 기간 중심', 'CCM: 자원 제약과 불확실성, 버퍼 중심']} />
      <P>일정을 단축하는 방법도 있다.</P>
      <Table
        head={['기법', '방법', '특징']}
        rows={[
          ['Crashing', '인력·장비 추가', '원가 증가 가능'],
          ['Fast Tracking', '순차 작업을 병행', '재작업 위험 증가'],
        ]}
      />
      <P>
        <B>Resource Leveling</B>은 자원 사용량을 조정하는 기법이다. 자원 한도를 초과하지 않도록 작업 일정을 이동시키므로 프로젝트 완료 기간이 늘어날 수도 있다.
      </P>

      <Title size="md">2.4 원가와 성과 관리</Title>
      <P>일정과 범위를 정했다면 원가를 관리해야 한다.</P>
      <P>
        <B>원가관리</B>
      </P>
      <P>원가를 추정하고 예산을 편성해 원가 기준선을 설정하고 통제하는 활동이다.</P>
      <P>여기서 기술사 시험에서 중요하게 다루는 것이 EVA(Earned Value Analysis)다.</P>
      <P>EVA는 계획한 작업량, 실제 완료한 작업량, 실제 투입 원가를 비교하는 성과 측정 기법이다.</P>
      <Table
        head={['항목', '의미']}
        rows={[
          ['PV', '계획된 작업의 예산 가치'],
          ['EV', '실제 완료한 작업의 예산 가치'],
          ['AC', '실제 투입한 원가'],
          ['SV', 'EV - PV'],
          ['CV', 'EV - AC'],
        ]}
      />
      <P>예를 들어 다음과 같다고 하자.</P>
      <Bullets items={['PV = 100억', 'EV = 80억', 'AC = 90억']} />
      <P>그러면 다음과 같다.</P>
      <MathBlock>SV = 80 − 100 = −20</MathBlock>
      <MathBlock>CV = 80 − 90 = −10</MathBlock>
      <P>해석하면 일정은 계획보다 지연되고 있으며, 원가도 초과하고 있다.</P>
      <P>기술사에서는 여기에 SPI, CPI까지 연결해야 한다.</P>
      <MathBlock>SPI = EV / PV, CPI = EV / AC</MathBlock>
      <P>둘 다 1보다 작으면 일정 및 원가 성과가 계획보다 좋지 않은 상태다.</P>

      <Title size="md">2.5 나머지 프로젝트 관리 영역</Title>
      <P>앞서 살펴본 범위, 일정, 원가 외에도 프로젝트는 여러 관리 영역을 필요로 한다.</P>
      <Table
        head={['영역', '핵심 내용']}
        rows={[
          ['품질관리', '요구사항에 적합한 품질 확보'],
          ['Resource Management', '인력·장비·자재 확보와 관리'],
          ['Communication Management', '정보 생성·배포·보관'],
          ['Procurement Management', '외부 자원과 서비스 계약·관리'],
          ['Risk Management', '긍정적·부정적 불확실성 관리'],
          ['Integration Management', '계획과 변경, 산출물, 종료의 통합 관리'],
        ]}
      />
      <P>여기서 Risk Management는 특히 중요하다.</P>
      <P>위험은 단순히 문제가 발생할 가능성만 의미하지 않는다.</P>
      <P>기회(Opportunity)와 위협(Threat)을 모두 포함한다.</P>
      <P>위험 대응 전략은 다음과 같이 구분한다.</P>
      <Bullets items={['위협: 회피, 완화, 전가, 수용', '기회: 활용, 강화, 공유, 수용']} />
      <P>
        <B>Tuckman Ladder Model</B>은 팀이 형성(Forming), 갈등(Storming), 규범화(Norming), 수행(Performing), 해산(Adjourning)의 단계를 거친다고 설명한다.
      </P>
      <P>프로젝트 관리 영역은 결국 사람, 시간, 돈, 범위, 위험을 통합적으로 관리하는 분야다.</P>
      <Divider />

      <Title size="lg">3. 공정과 방법론 — 어떻게 개발할 것인가?</Title>
      <p className="text-[13px] leading-5 text-[#5d5d5d]">23개 · 소프트웨어 개발 생명주기와 개발방법론</p>
      <P>프로젝트 관리가 일을 성공적으로 끝내는 방법이라면, 소프트웨어 개발방법론은 실제 소프트웨어를 어떤 절차로 만들 것인지에 관한 내용이다.</P>

      <Title size="md">3.1 SDLC와 소프트웨어 공학</Title>
      <P>
        <B>SDLC(Software Development Life Cycle)</B>
      </P>
      <P>소프트웨어가 기획되고 개발되어 운영·유지보수되고 폐기되기까지의 생명주기다.</P>
      <div className="grid gap-2 rounded-xl border border-[#e5e5e5] p-3 sm:grid-cols-3">
        {[
          ['기획', '목표·타당성'],
          ['요구분석', '무엇을 만들까'],
          ['설계', '어떻게 만들까'],
          ['구현', '코드 작성'],
          ['시험', '검증·결함'],
          ['운영·유지', '개선·변경'],
        ].map(([title, detail]) => (
          <FlowStep key={title} bg="#f4f4f4" title={title} detail={detail} />
        ))}
      </div>
      <p className="text-[13px] leading-5 text-[#5d5d5d]">소프트웨어 개발 생명주기의 기본적인 흐름</p>
      <P>
        <B>SW 공학</B>
      </P>
      <P>소프트웨어 개발을 개인의 경험이나 감각에 의존하지 않고, 공학적 원리와 측정 가능한 절차로 수행하는 분야다.</P>
      <P>이제 SDLC를 실제로 수행하는 여러 개발 모델을 살펴보자.</P>

      <Title size="md">3.2 전통적인 개발 모델</Title>
      <Figure src={`${IMG}/4.jpg`} ratio="5 / 4" alt="폭포수 모델" source={SRC[4]} />
      <P>
        <B>폭포수 모델</B>
      </P>
      <P>요구사항 → 설계 → 구현 → 테스트 → 유지보수를 순차적으로 수행한다.</P>
      <P>장점은 단계별 산출물과 관리가 명확하다는 것이고, 단점은 후반부에 요구사항 변경이 발생하면 대응이 어렵다는 것이다.</P>
      <Figure src={`${IMG}/6.jpg`} ratio="5 / 4" alt="프로토타이핑 모델" source={SRC[6]} />
      <P>
        <B>프로토타이핑 모델</B>
      </P>
      <P>실제 제품을 만들기 전에 핵심 화면이나 기능을 먼저 구현해 사용자 요구를 확인한다.</P>
      <P>
        <B>MVP(Minimum Viable Product)</B>
      </P>
      <P>최소한의 기능으로 제품을 만들어 핵심 가설을 검증하는 방식이다.</P>
      <P>프로토타입과 MVP는 목적이 다르다.</P>
      <Bullets items={['프로토타입: 요구사항과 설계 검증', 'MVP: 실제 사용자 반응과 사업 가설 검증']} />
      <Figure src={`${IMG}/7.jpg`} ratio="5 / 4" alt="진화형 프로토타이핑" source={SRC[7]} />
      <P>
        <B>진화형 개발 모델</B>
      </P>
      <P>초기 시스템을 만들고 사용자 피드백에 따라 기능을 점진적으로 발전시킨다.</P>
      <Figure src={`${IMG}/5.jpg`} ratio="5 / 4" alt="나선형 모델의 위험 분석" source={SRC[5]} />
      <P>
        <B>Spiral 모델</B>
      </P>
      <P>개발을 반복하면서 매 반복마다 위험을 분석하고 대응하는 모델이다.</P>
      <P>특히 대규모·고위험 프로젝트에 적합하다.</P>
      <P>
        <B>증분형 개발 모델</B>
      </P>
      <P>기능을 나눠 사용 가능한 결과물을 순차적으로 인도한다.</P>
      <P>
        <B>반복적 개발 모델</B>
      </P>
      <P>초기 결과물을 반복적으로 개선해 완성도를 높인다.</P>
      <P>두 모델은 함께 적용할 수도 있다. 반복은 기존 결과의 개선에, 증분은 기능의 추가에 초점을 둔다.</P>
      <P>
        <B>RAD</B>
      </P>
      <P>도구, 프로토타이핑, 짧은 개발 주기를 이용해 빠르게 응용 프로그램을 개발하는 방식이다.</P>

      <Title size="md">3.3 개발방법론의 발전</Title>
      <P>개발 모델이 개발의 진행 방식이라면 개발방법론은 분석·설계·구현을 수행하는 구체적인 방법과 절차다.</P>
      <Table
        head={['방법론', '핵심 접근']}
        rows={[
          ['구조적 방법론', '기능과 자료 흐름 중심'],
          ['정보공학 방법론', '데이터 중심'],
          ['객체지향 방법론', '객체와 클래스 중심'],
          ['CBD', '컴포넌트 재사용과 조립 중심'],
        ]}
      />
      <P>객체지향 개발방법론은 특히 중요하다.</P>
      <P>객체지향의 네 가지 기본 특징을 기억해야 한다.</P>
      <Bullets
        ordered
        items={[
          '캡슐화: 데이터와 기능을 하나로 묶고 내부 구현을 보호',
          '상속: 기존 클래스의 속성과 기능을 물려받음',
          '다형성: 동일한 인터페이스로 서로 다른 동작 수행',
          '추상화: 핵심 특성만 표현하고 불필요한 세부사항을 숨김',
        ]}
      />
      <P>
        <B>CBD(Component Based Development)</B>
      </P>
      <P>이미 검증된 컴포넌트를 재사용하고 조립해 시스템을 개발하는 방법이다.</P>
      <P>이와 연관된 개념이 다음과 같다.</P>
      <Bullets
        items={[
          'Reuse: 기존 자산 재사용',
          'Reverse Engineering: 기존 시스템의 구조와 설계를 역으로 분석',
          'Reengineering: 기존 시스템을 분석하고 개선된 구조로 재구축',
          'Product Line: 공통 자산을 활용해 여러 제품을 개발',
        ]}
      />
      <P>여기서 역공학과 재공학의 차이는 반드시 구분해야 한다.</P>
      <P>역공학은 이해하는 과정이고, 재공학은 이해한 내용을 바탕으로 시스템을 개선하는 과정이다.</P>
      <Divider />

      <Title size="lg">4. 애자일과 배포 — 빠르게 만들고 지속적으로 전달한다</Title>
      <p className="text-[13px] leading-5 text-[#5d5d5d]">22개 · Agile, Scrum, CI/CD, DevOps</p>
      <P>전통적인 개발방법론은 사전에 요구사항과 설계를 상세히 정의하는 데 강점이 있다.</P>
      <P>그러나 실제 IT 프로젝트에서는 요구사항이 계속 바뀐다.</P>
      <P>이러한 문제를 해결하기 위해 등장한 접근이 애자일이다.</P>

      <Title size="md">4.1 Agile과 주요 개발 프레임워크</Title>
      <P>
        <B>Agile</B>
      </P>
      <P>계획을 고정하기보다는 고객과의 협업, 동작하는 소프트웨어, 변화에 대한 대응을 중시하는 개발 접근이다.</P>
      <Figure src={`${IMG}/8.jpg`} ratio="16 / 9" alt="스크럼 스프린트 흐름" source={SRC[8]} />
      <P>대표적인 애자일 방법론과 프레임워크는 다음과 같다.</P>
      <P>
        <B>SCRUM</B>
      </P>
      <P>스프린트라는 짧은 주기를 통해 제품을 점진적으로 개발하는 프레임워크다.</P>
      <Bullets
        items={[
          'Product Owner: 제품 가치와 백로그 관리',
          'Scrum Master: 스크럼의 올바른 수행 지원',
          'Developers: 실제 제품 개발',
          'Product Backlog: 개발할 요구사항 목록',
          'Sprint: 일정 기간의 개발 반복',
        ]}
      />
      <P>
        <B>XP(eXtreme Programming)</B>
      </P>
      <P>기술적인 개발 실천을 강조하는 애자일 방법론이다.</P>
      <Bullets items={['TDD', '페어 프로그래밍', '지속적 통합', '리팩토링', '짧은 릴리스']} />
      <P>
        <B>Kanban</B>
      </P>
      <P>업무 흐름을 시각화하고 WIP(진행 중 작업) 제한을 통해 병목을 줄이는 방식이다.</P>
      <P>스크럼은 스프린트 중심이고, 칸반은 업무 흐름과 작업량 제한 중심이다.</P>

      <Title size="md">4.2 TDD와 BDD</Title>
      <P>이 둘은 테스트와 개발을 연결하는 중요한 개념이다.</P>
      <div className="flex flex-col gap-3 rounded-xl border border-[#e5e5e5] p-3">
        <p className="text-[16px] font-semibold leading-7 text-[#0d0d0d]">TDD(Test Driven Development)</p>
        <FlowStep bg="rgba(239,68,68,0.10)" title="Red" detail="실패하는 테스트 작성" />
        <ArrowDown />
        <FlowStep bg="rgba(34,197,94,0.10)" title="Green" detail="테스트를 통과하는 코드 작성" />
        <ArrowDown />
        <FlowStep bg="rgba(59,130,246,0.10)" title="Refactor" detail="코드 구조 개선" />
        <Divider subtle />
        <p className="text-[16px] font-semibold leading-7 text-[#0d0d0d]">BDD(Behavior Driven Development)</p>
        <P>사용자의 관점에서 시스템이 어떻게 동작해야 하는지 자연어 형태의 시나리오로 정의하고 검증한다.</P>
      </div>
      <P>페어 프로그래밍은 두 개발자가 한 작업을 함께 수행하는 방식이다.</P>
      <P>핑퐁 프로그래밍은 한 사람이 테스트를 작성하고 다른 사람이 구현하는 식으로 역할을 번갈아 수행하는 실천 방식이다.</P>

      <Title size="md">4.3 CI/CD와 DevOps</Title>
      <P>개발이 완료되었다고 해서 사용자에게 자동으로 전달되는 것은 아니다.</P>
      <P>코드 통합, 빌드, 테스트, 배포 과정이 필요하다.</P>
      <Figure src={`${IMG}/9.jpg`} ratio="16 / 9" alt="CI/CD와 DevOps 파이프라인" source={SRC[9]} />
      <P>
        <B>CI(Continuous Integration)</B>
      </P>
      <P>개발자가 변경한 코드를 자주 통합하고 자동 빌드와 테스트를 수행한다.</P>
      <P>
        <B>CD(Continuous Delivery / Continuous Deployment)</B>
      </P>
      <P>CD는 두 가지 의미로 사용되므로 구분해야 한다.</P>
      <Bullets items={['Continuous Delivery: 언제든 배포할 수 있는 상태로 유지', 'Continuous Deployment: 테스트를 통과한 변경을 자동으로 운영 환경에 배포']} />
      <P>
        <B>DevOps</B>
      </P>
      <P>개발과 운영 조직이 협업하고 자동화와 피드백을 통해 소프트웨어 전달 속도와 안정성을 높이는 문화·방법론이다.</P>
      <P>
        <B>DevSecOps</B>
      </P>
      <P>DevOps에 보안을 개발 초기부터 통합한다.</P>
      <P>개발 → 보안 → 배포 → 운영 전 과정에서 보안을 자동화하고 지속적으로 검증한다.</P>

      <Title size="md">4.4 현대적인 개발 운영 개념</Title>
      <P>나머지 키워드도 이 흐름에서 이해하면 된다.</P>
      <Table
        head={['개념', '핵심 내용']}
        rows={[
          ['무중단 배포', '서비스 중단 없이 새 버전으로 전환'],
          ['노코드', '코드 작성 없이 응용 개발'],
          ['Low Code', '최소한의 코딩으로 응용 개발'],
          ['리팩토링', '외부 동작을 유지하며 내부 코드 개선'],
          ['기술부채', '단기적인 선택으로 발생한 미래의 개선 비용'],
          ['SBOM', '소프트웨어 구성요소와 버전의 목록'],
          ['OSS', '오픈소스 소프트웨어'],
          ['License', '소프트웨어 사용·수정·배포 조건'],
        ]}
      />
      <P>특히 SBOM은 공급망 보안과 연결된다.</P>
      <P>소프트웨어에 어떤 오픈소스 라이브러리가 포함되어 있는지 파악해야 취약점이 발견되었을 때 영향 범위를 빠르게 확인할 수 있기 때문이다.</P>
      <Divider />

      <Title size="lg">5. 요구를 고정한다 — 요구사항 공학</Title>
      <p className="text-[13px] leading-5 text-[#5d5d5d]">6개 · 무엇을 개발할 것인지 명확하게 정의하는 영역</p>
      <P>앞서 프로젝트 범위를 정하고 개발방법론을 선택했다.</P>
      <P>그렇다면 실제 사용자가 원하는 기능을 어떻게 정확하게 파악할 것인가?</P>
      <P>여기서 요구사항 공학이 등장한다.</P>

      <Title size="md">5.1 요구사항 공학의 흐름</Title>
      <div className="flex flex-col gap-2 rounded-xl border border-[#e5e5e5] p-3">
        <FlowStep bg="#f4f4f4" title="01 요구사항 도출" detail="사용자·이해관계자로부터 요구 수집" />
        <ArrowDown />
        <FlowStep bg="#f4f4f4" title="02 요구사항 분석" detail="모호성, 충돌, 타당성 분석" />
        <ArrowDown />
        <FlowStep bg="#f4f4f4" title="03 요구사항 명세" detail="SRS로 요구사항 문서화" />
        <ArrowDown />
        <FlowStep bg="#f4f4f4" title="04 요구사항 검증" detail="정확성·완전성·일관성 확인" />
        <ArrowDown />
        <FlowStep bg="#f4f4f4" title="05 요구사항 관리" detail="변경·추적·영향 분석" />
      </div>
      <P>
        <B>SRS(Software Requirements Specification)</B>
      </P>
      <P>소프트웨어 요구사항 명세서다.</P>
      <P>기능 요구사항, 비기능 요구사항, 제약조건, 인수 기준 등을 문서화한다.</P>
      <P>여기서 중요한 것이 비기능 요구사항이다.</P>
      <P>예를 들어 물류 ERP를 개발한다고 가정하자.</P>
      <Bullets
        items={[
          '기능 요구사항: 선적 정보를 등록할 수 있어야 한다.',
          '비기능 요구사항: 조회 응답시간은 2초 이내여야 한다.',
          '보안 요구사항: 권한이 없는 사용자는 거래처 정보를 조회할 수 없어야 한다.',
        ]}
      />
      <P>기능 요구사항은 시스템이 무엇을 하는지, 비기능 요구사항은 시스템이 어떤 품질 수준으로 동작해야 하는지를 정의한다.</P>
      <P>
        <B>요구사항추적표(RTM)</B>
      </P>
      <P>요구사항이 설계, 구현, 테스트까지 제대로 연결되어 있는지 확인하는 표다.</P>
      <P>예를 들어 요구사항 R-001이 설계 D-001, 프로그램 P-001, 테스트 T-001과 연결되는 구조다.</P>
      <P>이를 통해 요구사항 누락과 변경 영향을 파악할 수 있다.</P>
      <P>
        <B>OCL(Object Constraint Language)</B>
      </P>
      <P>UML 모델에 표현하기 어려운 조건과 제약을 명시하는 언어다.</P>
      <Divider />

      <Title size="lg">6. 구조와 설계 — 어떻게 만들 것인가?</Title>
      <p className="text-[13px] leading-5 text-[#5d5d5d]">40개 · UML, 아키텍처, 설계 원칙, 디자인 패턴</p>
      <P>요구사항을 정의했다면 이제 시스템을 설계해야 한다.</P>
      <P>이 영역은 기술사 시험에서 매우 중요하다.</P>
      <P>특히 UML, 소프트웨어 아키텍처, MSA, 디자인 패턴은 서로 연결해서 이해해야 한다.</P>

      <Title size="md">6.1 UML을 이용한 모델링</Title>
      <P>
        <B>UML(Unified Modeling Language)</B>
      </P>
      <P>소프트웨어의 구조와 행위를 표준화된 다이어그램으로 표현하는 모델링 언어다.</P>
      <P>UML은 크게 구조 다이어그램과 행위 다이어그램으로 나뉜다.</P>
      <Figure src={`${IMG}/10.jpg`} ratio="16 / 9" alt="UML 구조 다이어그램과 행위 다이어그램" source={SRC[10]} />
      <Table
        head={['구분', '다이어그램', '설명']}
        rows={[
          ['구조', 'Class', '클래스, 속성, 관계'],
          ['구조', 'Component', '컴포넌트와 인터페이스'],
          ['행위', 'Use Case', '사용자와 시스템 기능'],
          ['행위', 'Activity', '업무 흐름과 분기'],
          ['행위', 'Sequence', '객체 간 메시지 순서'],
          ['행위', 'State', '객체의 상태 변화'],
          ['행위', 'Collaboration', '객체 간 상호작용 구조'],
        ]}
      />
      <P>여기서 시험에 자주 활용되는 것은 Class, Use Case, Sequence, Activity Diagram이다.</P>
      <P>예를 들어 물류 시스템에서 선적 예약을 처리한다면 다음과 같이 접근할 수 있다.</P>
      <Bullets
        items={[
          'Use Case: 화주가 선적 예약을 신청한다.',
          'Activity: 예약 신청부터 승인까지의 업무 흐름을 표현한다.',
          'Sequence: 화주, 화면, 서버, DB 간 메시지 순서를 표현한다.',
          'Class: 예약, 화주, 선적 등의 객체 구조를 표현한다.',
        ]}
      />
      <P>
        <B>Stereotype</B>
      </P>
      <P>UML 요소에 추가적인 의미와 역할을 부여하는 확장 표기법이다.</P>

      <Title size="md">6.2 소프트웨어 아키텍처</Title>
      <P>
        <B>SW Architecture</B>
      </P>
      <P>시스템의 주요 구성요소와 구성요소 간 관계, 설계 원칙을 정의하는 전체적인 구조다.</P>
      <P>단순히 프로그램을 어떻게 코딩할 것인가가 아니라, 시스템 전체의 구조를 결정하는 것이다.</P>
      <P>아키텍처 설계에서는 기능 요구사항뿐 아니라 품질 요구사항이 중요하다.</P>
      <Bullets items={['성능', '확장성', '가용성', '보안성', '유지보수성', '상호운용성']} />
      <P>
        <B>Architecture 평가</B>
      </P>
      <P>정의된 아키텍처가 품질 요구사항을 충족할 수 있는지 검증한다.</P>
      <P>여기서 ATAM(Architecture Tradeoff Analysis Method) 같은 평가 기법도 연결해서 공부할 필요가 있다.</P>

      <Title size="md">6.3 아키텍처 스타일과 시스템 구조</Title>
      <Figure src={`${IMG}/11.jpg`} ratio="5 / 4" alt="모놀리식 애플리케이션 구조" source={SRC[11]} />
      <Figure src={`${IMG}/12.jpg`} ratio="5 / 4" alt="마이크로서비스와 API 게이트웨이" source={SRC[12]} />
      <Figure src={`${IMG}/13.jpg`} ratio="5 / 4" alt="SOA와 엔터프라이즈 서비스 버스" source={SRC[13]} />
      <Figure src={`${IMG}/14.jpg`} ratio="5 / 4" alt="서비스 메시와 사이드카 프록시" source={SRC[14]} />
      <P>이 부분은 현대 IT 시스템 설계의 핵심이다.</P>
      <Table
        head={['구조', '핵심 개념']}
        rows={[
          ['Monolithic', '하나의 배포 단위로 구성'],
          ['SOA', '계약된 서비스를 조합해 업무 기능 제공'],
          ['MSA', '독립 배포 가능한 작은 서비스로 분리'],
          ['Service Mesh', '서비스 간 통신·보안·관측 관리'],
        ]}
      />
      <P>여기서 Monolithic → SOA → MSA로 단순히 발전했다고 암기하면 안 된다.</P>
      <P>각각 해결하려는 문제와 구조적 특성이 다르다.</P>
      <P>
        <B>MSA</B>
      </P>
      <P>서비스를 업무 단위로 분리하여 독립적으로 개발·배포·확장할 수 있는 아키텍처다.</P>
      <P>그러나 서비스 간 통신, 데이터 일관성, 장애 전파 등의 문제가 발생한다.</P>
      <P>이를 해결하는 기술이 다음과 같다.</P>
      <P>
        <B>SAGA 패턴</B>
      </P>
      <P>여러 MSA 서비스에서 각각 수행하는 지역 트랜잭션을 연결하고, 중간 실패가 발생하면 보상 트랜잭션을 수행해 업무 일관성을 유지하는 패턴이다.</P>
      <P>
        <B>Service Mesh</B>
      </P>
      <P>서비스 간 통신을 별도 프록시 계층에서 관리해 보안, 트래픽 제어, 모니터링을 지원한다.</P>

      <Title size="md">6.4 설계 원칙과 디자인 패턴</Title>
      <P>시스템 구조를 설계할 때는 유지보수성과 재사용성이 중요하다.</P>
      <P>여기서 등장하는 것이 모듈화, SOLID, DDD, 디자인 패턴이다.</P>
      <P>
        <B>모듈화</B>
      </P>
      <P>시스템을 독립적인 기능 단위로 나누어 복잡도를 낮추는 설계다.</P>
      <P>
        <B>SOLID</B>
      </P>
      <P>객체지향 설계의 다섯 가지 원칙이다.</P>
      <Table
        head={['원칙', '의미']}
        rows={[
          ['SRP', '단일 책임 원칙'],
          ['OCP', '개방-폐쇄 원칙'],
          ['LSP', '리스코프 치환 원칙'],
          ['ISP', '인터페이스 분리 원칙'],
          ['DIP', '의존 역전 원칙'],
        ]}
      />
      <P>
        <B>DDD(Domain Driven Design)</B>
      </P>
      <P>기술적인 구조보다 실제 업무 도메인과 업무 언어를 중심으로 시스템을 설계하는 접근이다.</P>
      <P>예를 들어 포워딩 시스템에서는 선적, B/L, 정산, 운임, 파트너 등 업무 개념을 중심으로 도메인을 모델링한다.</P>
      <P>
        <B>AOP</B>
      </P>
      <P>로그, 트랜잭션, 보안처럼 여러 모듈에 공통으로 적용되는 관심사를 분리해 관리하는 기법이다.</P>
      <P>스프링의 AOP와 의존성 주입(DI)은 이러한 설계 원칙을 실제 개발에 적용하는 대표적인 사례다.</P>

      <Title size="md">6.5 디자인 패턴</Title>
      <P>디자인 패턴은 소프트웨어 설계에서 반복적으로 발생하는 문제에 대한 검증된 해결 방법이다.</P>
      <P>GoF 디자인 패턴은 세 가지로 분류된다.</P>
      <div className="flex flex-col gap-2 rounded-xl border border-[#e5e5e5] p-3">
        <Card bg="rgba(59,130,246,0.10)" title="생성 패턴" detail="객체를 어떻게 생성할 것인가? Singleton, Factory Method, Abstract Factory" />
        <Card bg="rgba(34,197,94,0.10)" title="구조 패턴" detail="객체와 클래스를 어떻게 조합할 것인가? Adapter, Facade" />
        <Card bg="rgba(168,85,247,0.10)" title="행위 패턴" detail="객체 간 책임과 동작을 어떻게 구성할 것인가? Template Method, Strategy, Memento" />
      </div>
      <P>여기에 MVC와 MVVM도 함께 이해해야 한다.</P>
      <Bullets items={['MVC: Model, View, Controller로 역할을 분리', 'MVVM: Model, View, ViewModel로 역할을 분리하고 데이터 바인딩 활용']} />
      <P>
        디자인 패턴은 이름만 암기하는 것이 아니라 <B>어떤 문제를 해결하기 위해 사용하는가</B>를 이해해야 한다.
      </P>
      <Divider />

      <Title size="lg">7. 테스트 — 제대로 만들어졌는가?</Title>
      <p className="text-[13px] leading-5 text-[#5d5d5d]">25개 · 소프트웨어 검증과 결함 발견</p>
      <P>개발자가 프로그램을 완성했다고 해서 품질이 보장되는 것은 아니다.</P>
      <P>실제 요구사항을 만족하는지, 예상하지 못한 오류가 없는지 확인해야 한다.</P>
      <P>이 과정이 소프트웨어 테스트다.</P>

      <Title size="md">7.1 테스트의 기본 구조</Title>
      <div className="flex flex-col gap-2 rounded-xl border border-[#e5e5e5] p-3">
        <FlowStep bg="#f4f4f4" title="테스트 계획" detail="시험 범위·일정·인력·환경 결정" />
        <ArrowDown />
        <FlowStep bg="#f4f4f4" title="테스트 설계" detail="테스트 케이스와 데이터 작성" />
        <ArrowDown />
        <FlowStep bg="#f4f4f4" title="테스트 실행" detail="실행 및 결함 확인" />
        <ArrowDown />
        <FlowStep bg="#f4f4f4" title="결함 조치 및 재시험" detail="수정·회귀 테스트" />
        <ArrowDown />
        <FlowStep bg="#f4f4f4" title="테스트 종료" detail="결과 보고 및 평가" />
      </div>
      <P>
        <B>Test Case</B>
      </P>
      <P>입력값, 실행 조건, 기대 결과를 정의한 개별 시험 항목이다.</P>
      <P>
        <B>Test Process</B>
      </P>
      <P>테스트 계획부터 종료까지의 전체 절차다.</P>

      <Title size="md">7.2 정적 테스트와 동적 테스트</Title>
      <P>테스트는 프로그램을 실행하는지 여부에 따라 구분할 수 있다.</P>
      <Table
        head={['구분', '정적 테스트', '동적 테스트']}
        rows={[
          ['실행 여부', '실행하지 않음', '실행함'],
          ['대상', '코드·문서·설계', '실행 중인 프로그램'],
          ['기법', '리뷰, 정적 분석', '기능, 성능 테스트'],
          ['목적', '초기 결함 발견', '실제 동작 검증'],
        ]}
      />
      <P>
        <B>Peer Review</B>
      </P>
      <P>동료가 코드나 산출물을 검토해 결함을 찾는 정적 테스트 활동이다.</P>
      <P>
        <B>성능테스트</B>
      </P>
      <P>시스템의 응답시간, 처리량, 자원 사용량 등을 확인한다.</P>

      <Title size="md">7.3 블랙박스와 화이트박스</Title>
      <div className="grid gap-3 md:grid-cols-2">
        <div className="flex flex-col gap-2 rounded-xl border border-[#e5e5e5] p-3">
          <p className="text-[16px] font-semibold leading-7 text-[#0d0d0d]">Black Box</p>
          <Figure src={`${IMG}/15.jpg`} ratio="5 / 4" alt="블랙박스 테스트 입력과 출력" source={SRC[15]} />
          <p className="text-[13px] leading-5 text-[#5d5d5d]">내부 코드 구조를 보지 않고 입력과 출력으로 검증한다.</p>
        </div>
        <div className="flex flex-col gap-2 rounded-xl border border-[#e5e5e5] p-3">
          <p className="text-[16px] font-semibold leading-7 text-[#0d0d0d]">White Box</p>
          <Figure src={`${IMG}/16.jpg`} ratio="5 / 4" alt="화이트박스 제어 흐름 그래프" source={SRC[16]} />
          <p className="text-[13px] leading-5 text-[#5d5d5d]">코드의 논리와 실행 경로를 분석해 검증한다.</p>
        </div>
      </div>
      <P>블랙박스는 동등 분할, 경계값 분석, 결정 테이블, 상태 전이 등을 활용한다.</P>
      <P>화이트박스는 구문, 분기, 조건, 경로 커버리지 등을 활용한다.</P>
      <P>
        <B>Pairwise Testing</B>
      </P>
      <P>여러 입력 조건에서 두 요인의 모든 조합을 최소 한 번씩 테스트해 경우의 수를 줄이는 기법이다.</P>
      <P>
        <B>McCabe 복잡도</B>
      </P>
      <P>프로그램의 제어 흐름 복잡도를 측정한다.</P>
      <MathBlock>V(G) = E − N + 2</MathBlock>
      <P>E는 간선 수, N은 노드 수다.</P>
      <P>복잡도가 높을수록 독립적인 실행 경로가 많아져 테스트와 유지보수가 어려워질 수 있다.</P>

      <Title size="md">7.4 테스트의 확장과 응용</Title>
      <Table
        head={['키워드', '이해해야 할 내용']}
        rows={[
          ['회귀 테스트', '수정 후 기존 기능이 유지되는지 검증'],
          ['Back-to-back', '동일 입력으로 두 구현 결과 비교'],
          ['BMT', '후보 제품을 동일 조건에서 비교'],
          ['Compliance Test', '표준·법·계약 준수 여부 확인'],
          ['탐색적 테스트', '탐색하면서 동시에 테스트 설계와 실행'],
          ['Test Charter', '탐색적 테스트의 목표와 범위'],
          ['리스크 기반 테스트', '위험도가 높은 기능부터 테스트'],
          ['A/B Test', '두 가지 안의 사용자 반응 비교'],
          ['AI 테스트', '데이터·공정성·견고성·모델 성능 검증'],
        ]}
      />
      <P>특히 AI 소프트웨어 테스트는 기존 소프트웨어 테스트와 차이가 있다.</P>
      <P>일반적인 소프트웨어는 입력에 대해 예상 결과가 비교적 명확하지만 AI는 학습 데이터와 모델 특성에 따라 결과가 달라질 수 있다.</P>
      <P>따라서 데이터 품질, 편향, 설명 가능성, 적대적 입력에 대한 견고성 등을 함께 검증해야 한다.</P>
      <Divider />

      <Title size="lg">8. 품질·표준·감리 — 개발 프로세스와 결과를 보증한다</Title>
      <p className="text-[13px] leading-5 text-[#5d5d5d]">32개 · 품질관리, 국제표준, 성숙도, 정보시스템 감리</p>
      <P>테스트가 개별 소프트웨어의 결함을 찾는 활동이라면 품질관리는 프로젝트 전체의 품질 수준을 확보하는 활동이다.</P>

      <Title size="md">8.1 QM, QA, QC</Title>
      <P>이 세 가지는 반드시 구분해야 한다.</P>
      <div className="flex flex-col gap-3 rounded-xl border border-[#e5e5e5] p-3">
        <p className="text-[16px] font-semibold leading-7 text-[#0d0d0d]">QM(Quality Management)</p>
        <P>품질 목표와 정책을 정하고 조직 전체의 품질을 관리한다.</P>
        <ArrowDown />
        <div className="grid gap-2 md:grid-cols-2">
          <Card bg="rgba(59,130,246,0.10)" title="QA 품질보증" detail="프로세스 중심. 결함 예방과 품질 확보 체계 구축" />
          <Card bg="rgba(34,197,94,0.10)" title="QC 품질통제" detail="제품 중심. 결과물을 검사하고 결함 발견" />
        </div>
      </div>
      <P>쉽게 말하면 QA는 문제가 발생하지 않도록 개발 과정 자체를 관리하는 것이고, QC는 만들어진 결과물이 기준에 맞는지 확인하는 것이다.</P>
      <P>
        <B>Six Sigma</B>
      </P>
      <P>데이터를 이용해 프로세스의 변동과 결함을 줄이는 품질 개선 방법론이다.</P>
      <P>대표적인 개선 절차는 DMAIC다.</P>
      <Bullets items={['Define: 정의', 'Measure: 측정', 'Analyze: 분석', 'Improve: 개선', 'Control: 관리']} />

      <Title size="md">8.2 소프트웨어 품질 특성과 평가</Title>
      <P>소프트웨어 품질을 평가하려면 품질을 측정할 기준이 필요하다.</P>
      <P>여기서 중요한 표준이 ISO/IEC 25010이다.</P>
      <Figure src={`${IMG}/17.jpg`} ratio="16 / 9" alt="ISO/IEC 25010 제품 품질 특성" source={SRC[17]} />
      <P>ISO/IEC 25010의 대표적인 제품 품질 특성은 다음과 같다.</P>
      <Table
        head={['품질 특성', '의미']}
        rows={[
          ['기능 적합성', '필요한 기능을 정확히 제공'],
          ['성능 효율성', '응답시간과 자원 효율'],
          ['호환성', '다른 시스템과 함께 동작'],
          ['사용성', '사용자가 쉽게 이용'],
          ['신뢰성', '장애 없이 안정적으로 동작'],
          ['보안성', '정보와 시스템 보호'],
          ['유지보수성', '수정과 개선의 용이성'],
          ['이식성', '다른 환경으로 이전 가능'],
        ]}
      />
      <P>참고로 ISO/IEC 25010은 판본에 따라 품질 모델이 변경될 수 있으므로 기술사 답안에서는 적용 판본을 명확히 하는 것이 좋다. 현재 학습할 때는 기존 2011 모델의 8개 특성과 2023 개정 모델의 변화를 구분해 두자.</P>

      <Title size="md">8.3 품질 성숙도 모델</Title>
      <P>소프트웨어를 잘 만드는 것도 중요하지만, 조직 자체가 얼마나 체계적인 개발 프로세스를 갖췄는지도 중요하다.</P>
      <P>여기서 등장하는 것이 CMMI, SPICE, TMMi다.</P>
      <div className="flex flex-col gap-2 rounded-xl border border-[#e5e5e5] p-3">
        <p className="text-[16px] font-semibold leading-7 text-[#0d0d0d]">CMMI</p>
        <p className="text-[13px] leading-5 text-[#5d5d5d]">조직의 프로세스 성숙도 평가</p>
        {[
          ['5', '최적화', '지속적 개선'],
          ['4', '정량적 관리', '데이터 기반 관리'],
          ['3', '정의', '표준 프로세스 수립'],
          ['2', '관리', '프로젝트 단위 관리'],
          ['1', '초기', '비정형적 수행'],
        ].map(([n, title, detail]) => (
          <div key={n} className="flex items-center gap-3">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#f4f4f4] text-[14px] font-semibold text-[#0d0d0d]">{n}</span>
            <div>
              <p className="text-[16px] font-semibold leading-6 text-[#0d0d0d]">{title}</p>
              <p className="text-[13px] leading-5 text-[#5d5d5d]">{detail}</p>
            </div>
          </div>
        ))}
      </div>
      <P>
        <B>SPICE(ISO/IEC 330xx 계열)</B>
      </P>
      <P>프로세스별 수행 능력을 평가하는 모델이다.</P>
      <P>
        <B>A-SPICE</B>
      </P>
      <P>자동차 산업의 소프트웨어 개발 프로세스 평가에 활용된다.</P>
      <P>
        <B>TMMi</B>
      </P>
      <P>소프트웨어 테스트 조직과 테스트 프로세스의 성숙도를 평가한다.</P>
      <P>
        <B>SP 인증</B>
      </P>
      <P>국내 소프트웨어 프로세스 품질 인증 제도다.</P>
      <P>이들은 모두 조직의 프로세스 개선과 관련 있지만 평가 대상과 목적이 다르다.</P>

      <Title size="md">8.4 소프트웨어 관련 주요 국제표준</Title>
      <P>이 부분은 표준 번호와 역할을 연결해서 기억해야 한다.</P>
      <Table
        head={['표준', '핵심 내용']}
        rows={[
          ['ISO/IEC 12207', '소프트웨어 생명주기 프로세스'],
          ['ISO/IEC 29119', '소프트웨어 테스트 표준'],
          ['ISO/IEC 25000', 'SQuaRE 제품 품질 평가 체계'],
          ['ISO/IEC 25010', '제품 품질 모델'],
          ['ISO/IEC 25041', '평가자 관점의 품질 평가 지침'],
          ['ISO/IEC 25051', '상용 패키지 소프트웨어 품질 요구'],
          ['ISO 9000', '품질경영 기본 개념과 용어'],
        ]}
      />
      <P>구판 표준과의 관계도 이해해야 한다.</P>
      <Bullets items={['ISO 14598: 소프트웨어 제품 평가 관련 구표준', 'ISO 12119: 패키지 소프트웨어 품질 관련 구표준']} />
      <P>이 표준들은 후속 SQuaRE 체계와 연결해 이해하면 된다.</P>

      <Title size="md">8.5 정보시스템 감리와 위험 분석</Title>
      <P>정보시스템 감리는 프로젝트 수행 과정과 결과물이 적절한지 독립적인 관점에서 점검하는 활동이다.</P>
      <P>발주기관이나 개발업체와 별개로 객관적인 검토를 수행한다는 점이 중요하다.</P>
      <P>주요 위험 분석 기법도 함께 공부해야 한다.</P>
      <Table
        head={['기법', '핵심 원리']}
        rows={[
          ['FTA', '정상 사건에서 고장 원인을 역으로 분석'],
          ['FMEA', '고장 형태와 영향 분석'],
          ['HAZOP', '가이드 워드로 설계 의도와의 편차 분석'],
          ['STPA', '제어 구조와 불안전 제어 행동 분석'],
        ]}
      />
      <P>특히 FTA와 FMEA는 비교 문제로 출제하기 좋다.</P>
      <Bullets items={['FTA: 결과에서 원인을 추적하는 하향식 분석', 'FMEA: 고장 형태에서 영향을 분석하는 상향식 분석']} />
      <P>마지막으로 IT 직무제, 소프트웨어 산업 진흥법, SW 육성 정책, SW중심사회 등은 기술 자체보다는 국내 소프트웨어 산업의 제도와 정책적 기반을 이해하는 영역이다.</P>
      <Divider />

      <Title size="lg">9. 전체 학습 구조 정리</Title>
      <P>지금까지 살펴본 179개 키워드를 하나의 흐름으로 연결하면 다음과 같다.</P>
      <div className="flex flex-col gap-3 rounded-xl border border-[#e5e5e5] p-3">
        <p className="text-[18px] font-semibold leading-7 text-[#0d0d0d]">소프트웨어 개발 전체 생명주기</p>
        <Bullets
          ordered
          items={[
            <>
              <B>프로젝트 관리</B> — 범위·일정·원가·품질·자원·위험·통합관리
            </>,
            <>
              <B>개발방법론</B> — SDLC·폭포수·프로토타입·Spiral·객체지향·CBD
            </>,
            <>
              <B>애자일과 배포</B> — Scrum·XP·Kanban·TDD·CI/CD·DevOps
            </>,
            <>
              <B>요구사항 공학</B> — 요구 도출·분석·명세·검증·추적
            </>,
            <>
              <B>시스템 설계</B> — UML·아키텍처·MSA·DDD·SOLID·디자인 패턴
            </>,
            <>
              <B>테스트</B> — 정적·동적·블랙박스·화이트박스·회귀·성능
            </>,
            <>
              <B>품질 및 표준</B> — QA·QC·CMMI·SPICE·ISO·정보시스템 감리
            </>,
          ]}
        />
      </div>

      <Title size="lg">10. 정보관리기술사 시험 관점에서 우선순위</Title>
      <P>179개를 모두 같은 깊이로 공부할 필요는 없다.</P>
      <P>기술사 시험에서는 개별 용어의 정의뿐 아니라 서로 다른 개념을 비교하고, 문제 상황에 맞게 적용하며, 개선 방안을 제시하는 능력이 중요하다.</P>
      <Table
        head={['우선순위', '핵심 학습 주제', '공부 방향']}
        rows={[
          ['최우선', '프로젝트 관리', 'WBS, CPM, EVA, Risk, PMO'],
          ['최우선', '개발방법론', '폭포수, Spiral, Agile, Scrum'],
          ['최우선', '아키텍처', 'MSA, SOA, DDD, SOLID'],
          ['최우선', '테스트·품질', '테스트 기법, QA/QC, ISO 25010'],
          ['상', '요구사항', 'SRS, 추적성, 검증'],
          ['상', 'CI/CD·DevOps', '자동화, 무중단 배포, DevSecOps'],
          ['상', '디자인 패턴', '생성·구조·행위 패턴'],
          ['중', '프로세스 성숙도', 'CMMI, SPICE, TMMi'],
          ['중', '산업 정책', 'SW산업 진흥, 감리, 인증'],
        ]}
      />
      <Title size="md">반드시 비교해서 공부할 주제</Title>
      <P>기술사 답안에서 활용도가 높은 비교 관계다.</P>
      <Bullets
        ordered
        items={[
          '프로젝트 vs 프로그램 vs 포트폴리오',
          'CPM vs CCM',
          'Crashing vs Fast Tracking',
          '폭포수 vs Spiral vs Agile',
          '반복형 vs 증분형',
          'TDD vs BDD',
          'Scrum vs Kanban',
          'CI vs Continuous Delivery vs Continuous Deployment',
          'Monolithic vs SOA vs MSA',
          'FTA vs FMEA',
          'QA vs QC',
          '블랙박스 vs 화이트박스',
          'CMMI vs SPICE vs TMMi',
          'Reverse Engineering vs Reengineering',
        ]}
      />
      <Divider />

      <Title size="lg">11. 이 영역에서 궁극적으로 이해해야 하는 것</Title>
      <P>프로젝트관리·소프트웨어 영역의 핵심은 다음 질문 하나로 정리할 수 있다.</P>
      <P>
        <B>“기업이 정보시스템을 개발할 때, 요구사항을 정확하게 정의하고, 적절한 아키텍처와 개발방법론을 선택하여, 정해진 일정과 예산 안에서 품질을 확보하고, 지속적으로 개선하려면 어떻게 해야 하는가?”</B>
      </P>
      <P>이 질문에 답할 수 있도록 179개 키워드를 연결해야 한다.</P>
      <P>특히 기술사 2교시와 3교시 답안에서는 다음과 같은 형태로 지식을 활용하게 된다.</P>
      <Bullets items={['개념 및 정의', '등장 배경과 필요성', '구성요소 및 처리 절차', '핵심 기술 및 특징', '비교 분석', '적용 사례', '문제점 및 개선 방안', '발전 방향']} />
      <P>
        <B>학습 방향:</B> 179개 키워드의 정의를 익힌 다음, 위 14개 비교 주제를 중심으로 원리·구조·장단점·적용 사례까지 확장하는 것이 좋다. 단순히 키워드 수를 늘리는 것보다 하나의 개념을 다른 개념과 연결해 설명할 수 있는 수준으로 발전시키는 것이 중요하다.
      </P>
    </GtpDialog>
  );
}
