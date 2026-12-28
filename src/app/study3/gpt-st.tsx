'use client';

import type { ReactNode } from 'react';
import { ArrowDown, B, Bullets, Divider, Figure, GtpDialog, P, Table, Title } from './gtp-datastructure';

const IMG = '/images/gpt-st';

const SRC = {
  1: 'https://www.upgrad.com/blog/swot-matrix/',
  2: 'https://habr.com/ru/articles/785316/',
  3: 'https://businessmodelanalyst.com/what-is-bcg-matrix/',
  4: 'https://omniplexlearning.com/blog/technology-adoption-curve-stages/',
  5: 'https://www.sfmagazine.com/articles/2019/may/navigating-the-hazards-of-your-strategic-journey/',
  6: 'https://www.edrawsoft.com/create-enterprise-architecture-diagram.html',
  7: 'https://www.slideshare.net/slideshow/it-governance-capability-assessment-using-cobit-5/134559644',
  8: 'https://qentelli.com/thought-leadership/insights/what-process-mining-and-why-you-should-embrace-it',
  9: 'https://www.solinkup.com/blog/3400',
  10: 'https://www.altexsoft.com/blog/system-integration/',
  11: 'https://www.exabytes.my/blog/rto-and-rpo-for-disaster-recovery/',
  12: 'https://www.slideshare.net/slideshow/function-point-analysis-65711721/65711721',
  13: 'https://www.akoode.com/blog/ecommerce-software-development-guide',
  14: 'https://medium.com/%40AILearningHub/two-sided-marketplace-scorecard-what-makes-a-successful-marketplace-32ea32a09515',
  15: 'https://www.jeffwinterinsights.com/insights/digital-transformation-framework-ppt',
  16: 'https://www.city.kamakura.kanagawa.jp/seisaku-souzou/llgaiyou.html',
} as const;

function FlowStep({ bg, title, detail }: { bg: string; title: string; detail: string }) {
  return (
    <div className="flex flex-col items-center gap-1 rounded-lg p-3 text-center" style={{ background: bg }}>
      <p className="text-[16px] font-semibold leading-7 text-[#0d0d0d]">{title}</p>
      <p className="text-[13px] leading-5 text-[#5d5d5d]">{detail}</p>
    </div>
  );
}

function Flow({ steps }: { steps: { title: string; detail: string; bg: string }[] }) {
  return (
    <div className="flex flex-col gap-2 rounded-xl border border-[#e5e5e5] p-3">
      {steps.map((step, index) => (
        <div key={step.title} className="flex flex-col gap-2">
          {index > 0 && <ArrowDown />}
          <FlowStep bg={step.bg} title={step.title} detail={step.detail} />
        </div>
      ))}
    </div>
  );
}

function MathBlock({ children }: { children: ReactNode }) {
  return <div className="py-1 text-center font-serif text-[18px] italic leading-8 text-[#0d0d0d]">{children}</div>;
}

export function GptStDialog({ onClose }: { onClose: () => void }) {
  return (
    <GtpDialog label="gpt 경영전략 흐름 설명" onClose={onClose}>
      <Title size="xl">1. 경영전략</Title>
      <P>방향을 정한다</P>
      <P>
        경영전략 영역은 기업이 급변하는 경영환경에서 경쟁력을 확보하기 위해{' '}<B>어디로 갈 것인지, 어떤 자원을 활용할 것인지, 어떻게 성과를 만들 것인지</B>를 학습하는 영역이다.
      </P>
      <P>정보관리기술사에서는 경영전략을 단순한 경영학 이론으로 공부하면 안 된다.</P>
      <P>핵심은 기업의 경영 목표를 IT 전략으로 연결하고, 정보기술을 활용해 업무 혁신과 경쟁우위를 확보하는 방법을 이해하는 것이다.</P>
      <P>예를 들어 포워딩 기업이 디지털 전환을 추진한다고 가정해 보자.</P>
      <Bullets
        items={[
          '어떤 시장과 고객을 대상으로 할 것인가?',
          '경쟁사보다 어떤 차별화된 서비스를 제공할 것인가?',
          'AI와 데이터에 얼마를 투자할 것인가?',
          '기존 ERP와 업무 프로세스를 어떻게 혁신할 것인가?',
          '투자한 IT가 실제 경영성과로 이어졌는가?',
          '서비스 장애나 규제 변화에도 사업을 지속할 수 있는가?',
        ]}
      />
      <P>이 질문들이 경영전략의 전체 학습 흐름이다.</P>
      <Divider />

      <Title size="lg">1. 기술사 관점에서 바라보는 전체 흐름</Title>
      <P>경영전략 188개 키워드는 크게 다음과 같은 흐름으로 연결된다.</P>
      <Flow
        steps={[
          { title: '① 어디서 경쟁할 것인가?', detail: '경영환경 분석, 경쟁전략, 시장분석, 성장전략', bg: '#E8F1FC' },
          { title: '② 무엇에 투자할 것인가?', detail: 'KPI, BSC, ROI, IT 경제성, 기술가치 평가', bg: '#E8F1FC' },
          { title: '③ IT를 어떻게 경영에 연결할 것인가?', detail: 'ISP, ISMP, EA, IT Governance, COBIT', bg: '#E8F1FC' },
          { title: '④ 기업의 업무를 어떻게 혁신할 것인가?', detail: 'BPR, PI, BPM, ERP, SCM, CRM, RPA', bg: '#E8F1FC' },
          { title: '⑤ IT 서비스를 어떻게 안정적으로 운영할 것인가?', detail: 'ITSM, ITIL, SLA, BCP, DR, HA', bg: '#E8F1FC' },
          { title: '⑥ 필요한 IT를 어떻게 조달할 것인가?', detail: 'RFI, RFP, 제안평가, 계약, 사업비 산정', bg: '#E8F1FC' },
          { title: '⑦ 새로운 디지털 사업을 어떻게 만들 것인가?', detail: '핀테크, 플랫폼, DX, 디지털 비즈니스 모델', bg: '#E8F1FC' },
          { title: '⑧ 고객과 사회의 가치를 어떻게 높일 것인가?', detail: 'CX, SNS, 집단지성, 리빙랩, 개방형 혁신', bg: '#E8F1FC' },
        ]}
      />
      <P>이것이 경영전략 영역의 전체적인 사고 구조다.</P>
      <Divider />

      <Title size="lg">2. 전략 틀 — 어디서 경쟁하고 어떻게 이길 것인가?</Title>
      <p className="text-[13px] leading-5 text-[#5d5d5d]">28개 · 경영환경 분석과 경쟁전략 수립</p>

      <Title size="md">2.1 경영전략이란 무엇인가?</Title>
      <P>기업은 한정된 자원을 가지고 무한한 시장에서 경쟁한다.</P>
      <P>따라서 모든 시장에 진출하거나 모든 기술에 투자할 수는 없다.</P>
      <P>경영전략은 기업의 외부 환경과 내부 역량을 분석해 경쟁우위를 확보할 방향을 결정하는 것이다.</P>
      <P>전략 수립은 크게 세 가지 질문에서 시작한다.</P>
      <Bullets
        ordered
        items={[
          '외부 환경은 어떠한가?',
          '우리 기업은 무엇을 잘하고 못하는가?',
          '경쟁사보다 어떻게 우위를 확보할 것인가?',
        ]}
      />
      <P>이를 분석하기 위한 도구들이 등장한다.</P>

      <Title size="md">2.2 전략 수립을 위한 분석 도구</Title>
      <P>먼저 분석을 제대로 수행하려면 논리적인 사고 구조가 필요하다.</P>
      <P>
        <B>MECE</B>
      </P>
      <P>Mutually Exclusive, Collectively Exhaustive.</P>
      <P>분석 항목을 서로 중복되지 않으면서 전체적으로 누락 없이 분류하는 원칙이다.</P>
      <P>예를 들어 IT 투자비를 분석할 때 하드웨어, 소프트웨어, 인건비, 운영비 등으로 구분하면 중복과 누락을 줄일 수 있다.</P>
      <P>
        <B>LISS</B>
      </P>
      <P>논리 전개를 선형적·독립적·순차적·체계적으로 구성하는 사고 원칙이다.</P>
      <P>
        <B>백캐스팅(Backcasting)</B>
      </P>
      <P>현재에서 미래를 예측하는 것이 아니라 바람직한 미래를 먼저 정하고 거꾸로 필요한 행동을 도출하는 방식이다.</P>
      <P>예를 들어 2030년 AI 기반 물류기업이 되겠다는 목표를 정하고, 2027년 데이터 통합, 2028년 AI 업무 적용, 2029년 자동화 확대 등의 역산 계획을 세우는 것이다.</P>

      <Title size="md">2.3 외부 환경과 내부 역량 분석</Title>
      <P>이제 실제 전략 분석 도구를 살펴보자.</P>
      <Figure src={`${IMG}/1.jpg`} ratio="16 / 9" alt="SWOT 분석 4분면" source={SRC[1]} />
      <P>
        <B>SWOT 분석</B>
      </P>
      <P>기업 내부의 강점과 약점, 외부 환경의 기회와 위협을 함께 분석한다.</P>
      <Table
        head={['내부 환경', '외부 환경']}
        rows={[
          ['Strength 강점', 'Opportunity 기회'],
          ['Weakness 약점', 'Threat 위협'],
        ]}
      />
      <P>예를 들어 물류기업이라면 다음과 같다.</P>
      <Bullets
        items={[
          'S: 축적된 물류 데이터와 글로벌 네트워크',
          'W: 노후 ERP와 업무 자동화 부족',
          'O: AI 물류 최적화 시장 확대',
          'T: 글로벌 물류 플랫폼의 시장 진입',
        ]}
      />
      <P>SWOT 분석의 목적은 단순히 네 가지 항목을 나열하는 것이 아니다.</P>
      <P>SO, ST, WO, WT 전략으로 연결해야 한다.</P>
      <P>
        <B>5 Forces</B>
      </P>
      <P>마이클 포터의 산업구조 분석 모델이다.</P>
      <P>기업이 속한 산업에서 경쟁 압력이 얼마나 강한지 분석한다.</P>
      <Figure src={`${IMG}/2.jpg`} ratio="16 / 9" alt="포터의 5 Forces 모델" source={SRC[2]} />
      <P>다섯 가지 경쟁요인은 다음과 같다.</P>
      <Bullets
        ordered
        items={[
          '기존 경쟁자 간 경쟁',
          '신규 진입자의 위협',
          '대체재의 위협',
          '공급자의 교섭력',
          '구매자의 교섭력',
        ]}
      />
      <P>예를 들어 포워딩 산업에서는 글로벌 물류 플랫폼의 진입, 화주의 가격 협상력, 선사와 항공사의 운임 결정력이 경쟁구조에 영향을 준다.</P>
      <P>
        <B>PEST 분석</B>
      </P>
      <P>거시환경을 분석하는 도구다.</P>
      <Bullets
        items={[
          'P: 정치·법률',
          'E: 경제',
          'S: 사회',
          'T: 기술',
        ]}
      />
      <P>국가 정책, 환율, 인구구조, AI 기술 발전 등을 분석한다.</P>
      <P>
        <B>3C 분석</B>
      </P>
      <Bullets
        items={[
          'Customer: 고객',
          'Competitor: 경쟁사',
          'Company: 자사',
        ]}
      />
      <P>고객의 요구와 경쟁사 역량, 자사의 경쟁력을 함께 분석한다.</P>
      <P>
        <B>7S 모델</B>
      </P>
      <P>기업 내부 조직의 정합성을 진단한다.</P>
      <Table
        head={['구분', '내용']}
        rows={[
          ['Strategy', '전략'],
          ['Structure', '조직구조'],
          ['System', '제도·시스템'],
          ['Shared Values', '공유가치'],
          ['Skills', '역량'],
          ['Staff', '인력'],
          ['Style', '조직문화·리더십'],
        ]}
      />
      <P>7S는 전략만 바꾸고 조직구조나 인력, 시스템을 그대로 두면 전략 실행이 어려울 수 있다는 점을 보여준다.</P>
      <P>
        <B>VRIO</B>
      </P>
      <P>기업 내부 자원이 경쟁우위의 원천이 되는지 평가한다.</P>
      <Bullets
        items={[
          'V: 가치가 있는가?',
          'R: 희소한가?',
          'I: 모방하기 어려운가?',
          'O: 조직이 이를 활용할 수 있는가?',
        ]}
      />
      <P>특히 기업이 보유한 물류 데이터가 경쟁우위가 되려면 단순히 데이터가 많다는 것만으로는 부족하다. 경쟁사가 쉽게 확보할 수 없고, 이를 활용할 기술과 조직도 갖춰야 한다.</P>

      <Title size="md">2.4 사업 포트폴리오와 시장 전략</Title>
      <Figure src={`${IMG}/3.jpg`} ratio="16 / 9" alt="BCG 매트릭스" source={SRC[3]} />
      <P>
        <B>BCG 매트릭스</B>
      </P>
      <P>시장 성장률과 상대적 시장점유율을 기준으로 사업을 네 가지로 구분한다.</P>
      <Table
        head={['구분', '특징', '전략']}
        rows={[
          ['Star', '고성장·고점유율', '투자 확대'],
          ['Question Mark', '고성장·저점유율', '선별적 투자'],
          ['Cash Cow', '저성장·고점유율', '현금 창출'],
          ['Dog', '저성장·저점유율', '축소·철수 검토'],
        ]}
      />
      <P>
        <B>STP</B>
      </P>
      <P>시장을 세분화하고 목표시장을 선정한 뒤 고객에게 어떤 위치로 인식될 것인지 결정한다.</P>
      <Bullets
        items={[
          'Segmentation: 시장 세분화',
          'Targeting: 목표시장 선정',
          'Positioning: 포지셔닝',
        ]}
      />

      <Title size="md">2.5 시장 진입과 기술 경쟁 전략</Title>
      <P>기업이 새로운 시장에 진입할 때는 시장에 먼저 들어갈지, 선도 기업을 따라갈지 결정해야 한다.</P>
      <Table
        head={['전략', '특징']}
        rows={[
          ['선도자', '시장을 먼저 개척하고 표준과 고객 선점'],
          ['추격자', '선도 기업을 분석하고 빠르게 개선'],
          ['병행자', '선도 기업과 비슷한 시점에 진입'],
        ]}
      />
      <P>선도자가 항상 성공하는 것은 아니다.</P>
      <P>시장을 먼저 개척하는 데에는 막대한 비용과 위험이 따르기 때문이다.</P>
      <P>
        <B>캐즘 이론</B>
      </P>
      <P>초기 수용자와 초기 다수 고객 사이에 시장 확대가 정체되는 현상을 설명한다.</P>
      <Figure src={`${IMG}/4.jpg`} ratio="16 / 9" alt="기술수용주기와 캐즘" source={SRC[4]} />
      <P>초기 수용자는 새로운 기술 자체에 관심이 많지만 초기 다수 고객은 안정성, 검증된 사례, 실질적인 효용을 요구한다.</P>
      <P>따라서 기술만 우수하다고 시장이 확대되는 것은 아니다.</P>
      <P>
        <B>TAM-SAM-SOM</B>
      </P>
      <P>시장 규모를 단계적으로 구분한다.</P>
      <Bullets
        items={[
          'TAM: 전체 잠재시장',
          'SAM: 실제 서비스가 가능한 시장',
          'SOM: 현실적으로 확보할 수 있는 시장',
        ]}
      />
      <P>
        <B>Lean Startup</B>
      </P>
      <P>최소 기능 제품(MVP)을 만들어 고객 반응을 확인하고, 측정 결과를 바탕으로 제품을 개선하거나 방향을 전환한다.</P>
      <P>
        <B>Growth Hacking</B>
      </P>
      <P>데이터와 작은 실험을 통해 고객 확보와 성장을 촉진하는 방법이다.</P>

      <Title size="md">2.6 기술사업화와 표준 경쟁</Title>
      <P>기술이 개발되었다고 사업이 성공하는 것은 아니다.</P>
      <P>연구개발에서 시장 진입까지 여러 장벽이 존재한다.</P>
      <Table
        head={['개념', '의미']}
        rows={[
          ['Death Valley', '연구 성과가 사업화 자금 부족 등으로 시장에 도달하지 못하는 구간'],
          ['Devil\'s River', '연구 성과를 실제 제품과 고객 검증으로 연결하는 과정의 기술적·사업적 장벽'],
          ['Darwinian Sea', '시장 경쟁에서 선택받지 못한 제품이 도태되는 상황'],
        ]}
      />
      <P>
        <B>SOS랩</B>
      </P>
      <P>지역사회 문제를 해결하기 위해 시민·기업·연구기관 등이 함께 실증하고 제품과 서비스를 발전시키는 실험 공간이다.</P>
      <P>
        <B>Crowdfunding</B>
      </P>
      <P>다수의 사람으로부터 자금을 모아 사업이나 프로젝트를 추진한다.</P>
      <P>
        <B>DeepTech</B>
      </P>
      <P>AI, 반도체, 바이오, 양자 등 높은 기술적 난도와 장기간의 연구개발이 필요한 기술 분야다.</P>
      <P>
        <B>표준 경쟁</B>
      </P>
      <Bullets
        items={[
          'De-facto Standard: 시장에서 널리 채택되어 사실상 표준이 된 것',
          'De-jure Standard: 공식 표준화 기구가 정한 표준',
        ]}
      />
      <P>기술사에서는 기술 표준이 시장 지배력과 경쟁우위로 연결되는 원리를 이해해야 한다.</P>
      <Divider />

      <Title size="lg">3. 성과와 투자 — 투자한 만큼 가치가 만들어졌는가?</Title>
      <p className="text-[13px] leading-5 text-[#5d5d5d]">15개 · KPI, BSC, IT 투자 타당성 및 경제성 분석</p>
      <P>앞에서는 기업이 어디에서 경쟁할 것인지 전략을 수립했다.</P>
      <P>이제 중요한 문제가 생긴다.</P>
      <P>
        <B>수립한 전략이 실제 경영성과로 이어지고 있는지 어떻게 측정할 것인가?</B>
      </P>
      <P>예를 들어 기업이 AI 물류 시스템에 20억 원을 투자했다고 하자.</P>
      <P>시스템은 정상적으로 구축되었지만 실제 업무시간이 줄지 않고, 비용도 절감되지 않았다면 성공적인 투자라고 할 수 있을까?</P>
      <P>이 문제를 다루는 것이 성과관리와 IT 투자 경제성 분석이다.</P>

      <Title size="md">3.1 경영성과 측정</Title>
      <P>
        <B>KPI(Key Performance Indicator)</B>
      </P>
      <P>조직이나 업무의 목표 달성 정도를 측정하는 핵심성과지표다.</P>
      <P>예를 들어 물류기업의 KPI는 다음과 같이 설정할 수 있다.</P>
      <Bullets
        items={[
          '매출액 증가율',
          '영업이익률',
          '화물 처리시간',
          '정산 오류율',
          '고객 만족도',
          '시스템 가동률',
        ]}
      />
      <P>단순히 지표를 만드는 것이 아니라 경영 목표와 연결해야 한다.</P>
      <P>
        <B>BSC(Balanced Scorecard)</B>
      </P>
      <P>재무적 성과만으로 기업을 평가하지 않고 네 가지 관점에서 균형 있게 성과를 측정하는 체계다.</P>
      <Figure src={`${IMG}/5.jpg`} ratio="16 / 9" alt="BSC 균형성과표" source={SRC[5]} />
      <Table
        head={['관점', '핵심 질문', '지표 예시']}
        rows={[
          ['재무', '돈을 얼마나 벌었는가?', '매출, 영업이익'],
          ['고객', '고객이 만족하는가?', '만족도, 유지율'],
          ['내부 프로세스', '업무가 효율적인가?', '처리시간, 오류율'],
          ['학습과 성장', '미래 역량을 확보했는가?', '교육, 기술역량'],
        ]}
      />
      <P>중요한 것은 네 가지 관점이 서로 연결된다는 것이다.</P>
      <P>예를 들어 직원의 AI 활용 역량이 향상되면 업무 생산성이 높아지고, 고객 서비스가 개선되어 결국 재무성과로 이어질 수 있다.</P>
      <P>
        <B>IT BSC</B>
      </P>
      <P>일반 BSC를 IT 조직에 적용한 것이다.</P>
      <P>IT 조직의 성과를 단순히 시스템 구축 건수나 장애 건수만으로 평가하지 않고 경영 기여도까지 측정한다.</P>
      <P>대표적으로 다음 네 관점을 활용한다.</P>
      <Bullets
        items={[
          '기업 기여도: IT가 경영성과에 기여하는 정도',
          '사용자 관점: IT 서비스 사용자 만족도',
          '운영 프로세스: IT 서비스 제공의 효율성',
          '미래 지향성: IT 역량과 기술 확보',
        ]}
      />

      <Title size="md">3.2 전략 실행과 목표 관리</Title>
      <P>
        <B>SEM(Strategic Enterprise Management)</B>
      </P>
      <P>기업의 전략 수립부터 실행, 성과 측정까지 연결하는 경영관리 체계다.</P>
      <P>
        <B>OKR(Objectives and Key Results)</B>
      </P>
      <P>목표(Objective)와 핵심결과(Key Results)를 설정해 조직과 구성원의 목표를 정렬하는 방식이다.</P>
      <P>예를 들어 다음과 같다.</P>
      <div className="flex flex-col gap-2 rounded-xl border border-[#e5e5e5] p-3">
        <P>
          <B>Objective</B>
        </P>
        <P>디지털 포워딩 경쟁력 확보</P>
        <Divider subtle />
        <P>
          <B>Key Results</B>
        </P>
        <Bullets items={['화주 포털 이용 고객 30% 증가', '수작업 정산시간 40% 단축', '고객 문의 자동 처리율 60% 달성']} />
      </div>
      <P>BSC와 OKR의 차이를 이해하자.</P>
      <Bullets
        items={[
          'BSC: 기업의 성과를 균형 있게 측정하는 관리체계',
          'OKR: 도전적인 목표와 핵심결과를 설정해 실행력을 높이는 방식',
        ]}
      />
      <P>
        <B>VBM(Value Based Management)</B>
      </P>
      <P>기업의 의사결정을 회계상 이익만이 아니라 자본비용을 고려한 경제적 가치 창출 중심으로 수행한다.</P>
      <P>대표적인 지표가 EVA(Economic Value Added)다.</P>
      <MathBlock>EVA = NOPAT − (투하자본 × WACC)</MathBlock>
      <Bullets
        items={[
          'NOPAT: 세후순영업이익',
          'WACC: 가중평균자본비용',
        ]}
      />
      <P>기업이 자본을 투자한 만큼의 비용까지 고려해 실제 경제적 가치를 창출했는지 판단한다.</P>

      <Title size="md">3.3 IT 투자 경제성 분석</Title>
      <P>IT 시스템을 구축하려면 상당한 비용이 발생한다.</P>
      <P>따라서 투자 전에 경제성을 검토하고, 투자 이후 실제 성과를 평가해야 한다.</P>
      <P>
        <B>IT ROI</B>
      </P>
      <P>IT 투자로 발생한 수익과 투자비용을 비교하는 지표다.</P>
      <MathBlock>ROI = (투자수익 − 투자비용) / 투자비용 × 100</MathBlock>
      <P>예를 들어 10억 원을 투자해 3억 원의 순이익을 얻었다면 ROI는 30%다.</P>
      <P>대표적인 IT 경제성 분석 기법은 다음과 같다.</P>
      <Table
        head={['기법', '의미']}
        rows={[
          ['비용편익분석(CBA)', '비용과 편익 비교'],
          ['NPV', '미래 현금흐름을 현재가치로 환산'],
          ['IRR', 'NPV를 0으로 만드는 할인율'],
          ['회수기간', '투자비용을 회수하는 데 걸리는 시간'],
          ['ROI', '투자 대비 수익률'],
        ]}
      />
      <P>
        <B>IT Productivity Paradox</B>
      </P>
      <P>IT 투자가 증가해도 기업의 생산성이 즉시 증가하는 것으로 나타나지 않는 현상이다.</P>
      <P>왜 이런 문제가 발생할까?</P>
      <Bullets
        items={[
          '시스템 도입 초기에는 교육과 적응 비용 발생',
          '업무 프로세스가 개선되지 않으면 효과 제한',
          '투자 성과가 통계에 반영되기까지 시간 소요',
          '생산성 향상이 무형의 가치로 나타날 수 있음',
        ]}
      />
      <P>따라서 IT 투자와 경영성과 사이에는 조직 변화와 업무 혁신이 필요하다.</P>
      <P>
        <B>Val IT</B>
      </P>
      <P>IT 투자에서 비즈니스 가치를 창출하기 위해 투자 포트폴리오와 투자 생애주기를 관리하는 프레임워크다.</P>
      <P>COBIT이 IT 거버넌스와 관리 전반을 다룬다면 Val IT는 IT 투자의 가치 실현에 초점을 둔다.</P>

      <Title size="md">3.4 기술과 지식재산권의 경제적 가치</Title>
      <P>
        <B>기술 가치 평가</B>
      </P>
      <P>기술의 경제적 수명, 시장성, 수익 창출 가능성 등을 고려해 기술의 경제적 가치를 평가한다.</P>
      <P>
        <B>지식재산권(IP)</B>
      </P>
      <P>특허, 상표, 저작권, 영업비밀 등 지식과 창작물에 대한 권리를 보호한다.</P>
      <P>여기서 중요한 개념이 표준특허다.</P>
      <P>
        <B>표준특허(Standard Essential Patent)</B>
      </P>
      <P>특정 표준을 구현하기 위해 필수적으로 사용해야 하는 특허다.</P>
      <P>
        <B>FRAND</B>
      </P>
      <P>표준특허의 라이선스 조건이다.</P>
      <Bullets
        items={[
          'Fair: 공정한',
          'Reasonable: 합리적인',
          'Non-Discriminatory: 비차별적인',
        ]}
      />
      <P>기술 표준을 독점적으로 통제하지 않으면서 특허권자의 권리도 보호하기 위한 개념이다.</P>
      <Divider />

      <Title size="lg">4. 기획·거버넌스·규제 — IT를 경영에 맞게 통제한다</Title>
      <p className="text-[13px] leading-5 text-[#5d5d5d]">25개 · 정보화 전략, 아키텍처, IT 거버넌스, 법·규제 대응</p>
      <P>기업이 IT 투자를 결정했다면 이제 이를 실제 정보화 계획으로 구체화해야 한다.</P>
      <P>그런데 기업에서 IT 부서가 자체적으로 시스템을 구축한다고 해서 경영전략과 일치하는 것은 아니다.</P>
      <P>경영진의 목표와 IT 부서의 실행 방향을 일치시키는 체계가 필요하다.</P>
      <P>이것이 IT 거버넌스의 출발점이다.</P>

      <Title size="md">4.1 ISP와 ISMP — 정보화 계획 수립</Title>
      <P>
        <B>ISP(Information Strategy Planning)</B>
      </P>
      <P>기업의 경영전략과 연계해 정보화 방향과 중장기 과제를 수립하는 계획이다.</P>
      <P>예를 들어 포워딩 기업의 ISP를 수립한다면 다음과 같은 내용을 검토한다.</P>
      <Bullets
        items={[
          '현재 ERP와 WMS의 문제점',
          '디지털 포워딩 사업 추진 방향',
          'AI 도입 필요성',
          '데이터 통합 전략',
          '향후 IT 투자 우선순위',
        ]}
      />
      <P>
        <B>ISMP(Information System Master Plan)</B>
      </P>
      <P>ISP에서 도출한 정보화 과제를 실제 사업으로 추진할 수 있도록 요구사항, 시스템 구조, 일정, 비용 등을 구체화하는 계획이다.</P>
      <Flow
        steps={[
          { title: 'ISP', detail: '기업이 어떤 정보화 방향으로 나아갈 것인가? · 경영전략과 정보화 전략 수립', bg: 'rgba(59,130,246,0.10)' },
          { title: 'ISMP', detail: '구체적으로 어떤 시스템을 구축할 것인가? · 요구사항, 구조, 일정, 예산 구체화', bg: 'rgba(34,197,94,0.10)' },
          { title: '정보화 사업 추진', detail: 'RFP 작성, 발주, 개발, 구축, 검수', bg: '#f4f4f4' },
        ]}
      />
      <P>두 개념은 기술사에서 비교 문제로 연결하기 좋다.</P>

      <Title size="md">4.2 EA와 ITA — 기업 전체의 IT 구조 설계</Title>
      <P>
        <B>EA(Enterprise Architecture)</B>
      </P>
      <P>기업의 업무, 데이터, 응용시스템, 기술 인프라를 전체적인 관점에서 정의하고 관리하는 아키텍처다.</P>
      <Figure src={`${IMG}/6.jpg`} ratio="16 / 9" alt="엔터프라이즈 아키텍처 구성" source={SRC[6]} />
      <P>EA는 일반적으로 다음 네 가지 영역을 중심으로 구성한다.</P>
      <Table
        head={['영역', '내용']}
        rows={[
          ['업무 아키텍처', '업무 프로세스와 조직'],
          ['데이터 아키텍처', '데이터 구조와 표준'],
          ['응용 아키텍처', '애플리케이션과 시스템'],
          ['기술 아키텍처', '서버, 네트워크, 플랫폼'],
        ]}
      />
      <P>현재 구조(As-Is)를 분석하고 목표 구조(To-Be)를 설계한 후 전환 계획을 수립한다.</P>
      <P>
        <B>범정부 EA</B>
      </P>
      <P>정부 전체의 정보자원을 통합적으로 관리하기 위한 엔터프라이즈 아키텍처다.</P>
      <P>
        <B>ITA(Information Technology Architecture)</B>
      </P>
      <P>정보기술 아키텍처 관점에서 업무, 데이터, 응용, 기술 구조를 정리하는 개념이다.</P>
      <P>EA와 ITA는 문헌과 제도에 따라 용어 사용 범위가 다를 수 있으므로, 기술사 답안에서는 EA를 기업 전체 아키텍처의 상위 개념으로 설명하는 것이 좋다.</P>

      <Title size="md">4.3 정보자원과 시스템 생명주기 관리</Title>
      <P>
        <B>ALM(Application Lifecycle Management)</B>
      </P>
      <P>응용 소프트웨어의 요구사항, 개발, 테스트, 배포, 운영, 유지보수, 폐기까지 전체 생명주기를 관리한다.</P>
      <P>
        <B>IRM(Information Resource Management)</B>
      </P>
      <P>정보와 정보시스템, 관련 인력을 기업의 경영자원으로 보고 계획·관리하는 개념이다.</P>
      <P>
        <B>ILM(Information Lifecycle Management)</B>
      </P>
      <P>정보가 생성된 이후 사용, 보관, 보존, 폐기되기까지 각 단계에 적합하게 관리한다.</P>
      <P>세 가지의 차이를 정리하면 다음과 같다.</P>
      <Bullets
        items={[
          'ALM: 애플리케이션 중심',
          'IRM: 기업 정보자원 중심',
          'ILM: 정보의 생명주기 중심',
        ]}
      />

      <Title size="md">4.4 IT Governance — IT 의사결정과 책임</Title>
      <P>
        <B>IT Governance</B>
      </P>
      <P>IT가 기업의 경영목표에 부합하도록 의사결정 구조, 책임, 통제, 성과관리 체계를 수립하는 것이다.</P>
      <P>여기서 중요한 것은 IT 거버넌스가 단순한 IT 운영관리가 아니라는 점이다.</P>
      <P>누가 IT 투자 결정을 내리고, 누가 책임을 지며, 투자 성과를 어떻게 평가할 것인지를 정한다.</P>
      <Figure src={`${IMG}/7.jpg`} ratio="16 / 9" alt="ISO 38500 IT 거버넌스" source={SRC[7]} />
      <P>대표적인 표준과 프레임워크는 다음과 같다.</P>
      <P>
        <B>ISO/IEC 38500</B>
      </P>
      <P>이사회와 경영진이 IT를 평가(Evaluate), 지시(Direct), 모니터링(Monitor)하는 거버넌스 원칙을 제시한다.</P>
      <P>
        <B>COBIT</B>
      </P>
      <P>IT 거버넌스와 관리 목표를 체계화한 프레임워크다.</P>
      <P>기업의 IT가 경영 목표와 연결되고 위험과 자원이 적절히 관리되는지 통제한다.</P>
      <Table
        head={['구분', 'ISO/IEC 38500', 'COBIT']}
        rows={[
          ['관점', '경영진·이사회', '거버넌스와 관리'],
          ['핵심', '평가·지시·모니터링', '목표·프로세스·통제'],
          ['목적', '책임 있는 IT 활용', 'IT 관리와 통제 체계화'],
        ]}
      />
      <P>
        <B>Governance</B>
      </P>
      <P>여기서 오픈소스 거버넌스는 조직 내 오픈소스의 도입, 사용, 기여, 라이선스, 보안 취약점 등을 통제하는 체계로 이해하면 된다.</P>

      <Title size="md">4.5 규제와 사회적 책임</Title>
      <P>IT 시스템은 법률과 규제, 사회적 책임을 고려해야 한다.</P>
      <P>
        <B>IT Compliance</B>
      </P>
      <P>법령, 규제, 계약, 내부 정책을 준수하도록 IT 시스템과 운영을 관리하는 활동이다.</P>
      <P>
        <B>ISO 31000</B>
      </P>
      <P>조직의 위험관리 원칙과 지침을 제공한다.</P>
      <P>위험을 식별하고 분석·평가한 후 대응하며 지속적으로 모니터링한다.</P>
      <P>
        <B>ESG</B>
      </P>
      <P>기업의 지속가능성을 평가하는 환경(Environment), 사회(Social), 지배구조(Governance) 관점이다.</P>
      <P>
        <B>CSR</B>
      </P>
      <P>기업이 경제적 책임을 넘어 사회와 환경에 미치는 영향에 책임을 지는 활동이다.</P>
      <P>ESG가 기업의 지속가능성을 평가하고 관리하는 틀이라면 CSR은 기업의 사회적 책임과 실천에 초점을 둔다.</P>
      <P>관련 표준도 알아야 한다.</P>
      <Table
        head={['표준', '핵심 내용']}
        rows={[
          ['ISO 26000', '사회적 책임 지침'],
          ['ISO 14000', '환경경영 표준군'],
          ['ISO 14001', '환경경영시스템 요구사항'],
          ['ISO/IEC 42001', '인공지능 경영시스템'],
        ]}
      />
      <P>
        <B>ISO/IEC 42001</B>은 AI를 개발하거나 운영하는 조직이 책임 있는 AI 관리체계를 수립하도록 요구하는 표준이다.
      </P>
      <P>여기서 AI의 위험관리, 책임성, 투명성, 지속적 개선 등을 함께 이해해야 한다.</P>
      <P>
        <B>RegTech</B>
      </P>
      <P>규제 대응과 준수 업무를 기술로 자동화하는 분야다.</P>
      <P>예를 들어 금융회사가 고객 신원확인, 이상거래 탐지, 규제 보고를 자동화하는 것이다.</P>
      <P>
        <B>CTech</B>
      </P>
      <P>기후변화 대응과 탄소 감축, 환경 적응을 위한 기술을 의미한다. Cleantech 등과 함께 환경기술 영역에서 사용되는 용어다.</P>
      <P>
        <B>규제 샌드박스</B>
      </P>
      <P>새로운 서비스가 기존 규제 때문에 시장에 진입하기 어려울 때 일정 조건과 기간 아래 규제 특례를 적용해 시험할 수 있도록 하는 제도다.</P>
      <P>
        <B>지능정보화기본법</B>
      </P>
      <P>데이터와 인공지능 등 지능정보기술을 기반으로 지능정보사회의 발전과 관련 정책의 기본 방향을 정하는 법률이다.</P>
      <Divider />

      <Title size="lg">5. 프로세스와 업무시스템 — 기업의 일하는 방식을 바꾼다</Title>
      <p className="text-[13px] leading-5 text-[#5d5d5d]">26개 · 업무 프로세스 혁신과 ERP·MES·CRM 등 기업정보시스템</p>
      <P>경영전략을 수립하고 IT 투자 계획을 세웠다면 이제 실제 기업의 업무를 변화시켜야 한다.</P>
      <P>이 영역의 핵심 질문은 다음과 같다.</P>
      <P>
        <B>"IT 시스템을 도입하는 것이 업무 혁신인가, 아니면 업무 자체를 개선한 후 IT로 구현해야 하는가?"</B>
      </P>
      <P>이 질문에서 BPR과 PI가 출발한다.</P>

      <Title size="md">5.1 업무 프로세스 혁신</Title>
      <P>
        <B>BPR(Business Process Reengineering)</B>
      </P>
      <P>기존 업무 프로세스를 부분적으로 개선하는 것이 아니라 근본적으로 재설계하는 혁신 기법이다.</P>
      <P>예를 들어 기존 물류 정산 업무가 다음과 같다고 하자.</P>
      <pre className="overflow-x-auto rounded-xl border border-[#e5e5e5] bg-[#f7f7f8] p-3 text-[13px] leading-6 text-[#0d0d0d]">{`서류 접수
  ↓
담당자 수작업 입력
  ↓
엑셀 계산
  ↓
회계시스템 재입력
  ↓
정산 완료`}</pre>
      <P>BPR을 적용하면 중복 입력과 불필요한 승인 절차를 제거하고 업무 흐름 자체를 재설계할 수 있다.</P>
      <P>
        <B>PI(Process Innovation)</B>
      </P>
      <P>고객 가치와 업무 효율을 높이기 위해 프로세스를 혁신하는 활동이다.</P>
      <P>BPR이 근본적인 재설계에 초점을 둔다면 PI는 업무 성과와 고객 가치 개선이라는 폭넓은 관점에서 사용된다.</P>
      <P>
        <B>BPM(Business Process Management)</B>
      </P>
      <P>업무 프로세스를 지속적으로 모델링하고 실행·측정·개선하는 관리 체계다.</P>
      <P>
        <B>BAM(Business Activity Monitoring)</B>
      </P>
      <P>업무 이벤트와 핵심 지표를 실시간으로 모니터링해 이상 상황이나 업무 지연을 감지한다.</P>
      <P>
        <B>BRE(Business Rule Engine)</B>
      </P>
      <P>업무 규칙을 프로그램 코드와 분리해 외부에서 관리하고 실행하는 엔진이다.</P>
      <P>예를 들어 운송비 정산 시 다음과 같은 규칙을 관리할 수 있다.</P>
      <Bullets
        items={[
          '특정 운송 유형에 따른 요율',
          '거래처별 할인율',
          '특정 금액 이상의 승인 조건',
        ]}
      />
      <P>
        <B>Workflow</B>
      </P>
      <P>업무가 사람과 시스템 사이에서 어떤 순서와 상태로 진행되는지를 정의한다.</P>
      <P>
        <B>RPA</B>
      </P>
      <P>사람이 반복적으로 수행하는 규칙 기반 업무를 소프트웨어 로봇으로 자동화한다.</P>
      <P>ERP에서 데이터를 추출해 엑셀을 작성하고 이메일을 발송하는 업무 등이 대표적이다.</P>

      <Title size="md">5.2 프로세스 개선 이론</Title>
      <P>
        <B>PDCA</B>
      </P>
      <P>계획 → 실행 → 점검 → 개선의 순환을 통해 지속적으로 업무를 개선한다.</P>
      <div className="flex flex-col gap-2 rounded-xl border border-[#e5e5e5] p-3">
        <div className="grid grid-cols-2 gap-2">
          <FlowStep bg="rgba(59,130,246,0.10)" title="P" detail="Plan · 계획" />
          <FlowStep bg="rgba(34,197,94,0.10)" title="D" detail="Do · 실행" />
          <FlowStep bg="rgba(168,85,247,0.10)" title="C" detail="Check · 점검" />
          <FlowStep bg="rgba(245,158,11,0.10)" title="A" detail="Act · 개선" />
        </div>
        <p className="text-[13px] leading-5 text-[#5d5d5d]">지속적인 개선을 반복하는 순환 구조</p>
      </div>
      <P>
        <B>ToC(Theory of Constraints)</B>
      </P>
      <P>기업의 전체 성과는 가장 취약한 병목 제약에 의해 제한된다는 이론이다.</P>
      <P>예를 들어 물류 시스템에서 선적 예약 처리는 빠르지만 통관 승인 단계가 느리다면 전체 처리량은 통관 승인 단계에 의해 제한된다.</P>
      <P>따라서 가장 큰 병목을 찾아 개선해야 한다.</P>
      <P>
        <B>프로세스 마이닝(Process Mining)</B>
      </P>
      <P>ERP와 업무 시스템의 이벤트 로그를 분석해 실제 업무 흐름을 발견하고, 지연·우회·병목 등을 찾아내는 기술이다.</P>
      <Figure src={`${IMG}/8.jpg`} ratio="16 / 9" alt="프로세스 마이닝" source={SRC[8]} />
      <P>기존 BPR이 사람이 업무 흐름을 분석하는 방식이라면 프로세스 마이닝은 실제 시스템 데이터를 기반으로 업무 흐름을 분석할 수 있다는 장점이 있다.</P>
      <P>
        <B>Lean 프로세스와 린경영</B>
      </P>
      <P>고객에게 가치를 제공하지 않는 낭비를 제거하고 업무 흐름을 개선하는 경영 방식이다.</P>
      <P>대표적인 낭비는 다음과 같다.</P>
      <Bullets
        items={[
          '불필요한 대기',
          '중복 작업',
          '과잉 처리',
          '불필요한 이동',
          '재작업',
          '과잉 재고',
        ]}
      />

      <Title size="md">5.3 기업정보시스템의 구조</Title>
      <P>이제 업무 혁신을 실제로 구현하는 기업정보시스템을 살펴보자.</P>
      <Figure src={`${IMG}/9.jpg`} ratio="16 / 9" alt="기업정보시스템 연계 구조" source={SRC[9]} />
      <P>
        <B>ERP(Enterprise Resource Planning)</B>
      </P>
      <P>기업의 재무, 인사, 구매, 생산, 영업 등 핵심 자원을 통합적으로 관리하는 시스템이다.</P>
      <P>기업 내부의 여러 부서가 동일한 데이터와 업무 프로세스를 공유한다.</P>
      <P>
        <B>ERP II</B>
      </P>
      <P>전통적인 ERP에서 확장되어 고객, 공급자, 파트너 등 외부 이해관계자와 협업하는 확장형 ERP 개념이다.</P>
      <P>
        <B>Composable ERP</B>
      </P>
      <P>기업이 필요한 업무 기능을 독립적인 모듈처럼 선택하고 조합해 ERP를 구성하는 접근이다.</P>
      <P>기존의 하나의 대형 ERP에 모든 기능을 의존하는 구조에서 벗어나 유연성을 높이는 것이 목적이다.</P>
      <P>
        <B>MES(Manufacturing Execution System)</B>
      </P>
      <P>생산계획과 실제 생산현장을 연결해 작업지시, 생산실적, 품질, 설비 등을 관리한다.</P>
      <P>
        <B>PLM(Product Lifecycle Management)</B>
      </P>
      <P>제품의 기획부터 설계, 생산, 유지보수, 폐기까지 제품 관련 정보와 프로세스를 통합 관리한다.</P>
      <P>
        <B>POP(Point of Production)</B>
      </P>
      <P>생산현장에서 작업 실적, 수량, 불량 등을 실시간으로 수집하고 관리한다.</P>
      <P>MES와 POP의 관계를 이해하자.</P>
      <Bullets
        items={[
          'POP: 생산현장의 데이터 수집과 실적 관리',
          'MES: 생산 실행 전체를 관리하는 시스템',
        ]}
      />

      <Title size="md">5.4 기업 시스템 통합과 정보 연결</Title>
      <P>기업에는 ERP, WMS, CRM 등 여러 시스템이 존재한다.</P>
      <P>이 시스템들이 서로 정보를 주고받을 수 있어야 한다.</P>
      <P>
        <B>EAI(Enterprise Application Integration)</B>
      </P>
      <P>기업 내부의 서로 다른 응용시스템을 연결해 데이터를 교환하고 업무를 통합한다.</P>
      <P>
        <B>ESB(Enterprise Service Bus)</B>
      </P>
      <P>서비스 간 메시지 전달, 변환, 라우팅 등을 담당하는 통합 인프라다.</P>
      <Figure src={`${IMG}/10.jpg`} ratio="16 / 9" alt="EAI·ESB 통합 구조" source={SRC[10]} />
      <P>EAI와 ESB는 밀접하지만 동일한 개념은 아니다.</P>
      <Bullets
        items={[
          'EAI: 기업 애플리케이션 통합이라는 목적과 접근',
          'ESB: 서비스 연결과 메시지 중개를 위한 아키텍처 방식',
        ]}
      />
      <P>
        <B>EIP(Enterprise Information Portal)</B>
      </P>
      <P>기업 내부의 여러 정보와 업무시스템을 통합적으로 접근할 수 있게 하는 정보 포털 개념이다.</P>
      <P>
        <B>EP(Enterprise Portal)</B>
      </P>
      <P>임직원이 여러 업무시스템과 정보에 접근하는 통합 관문이다.</P>

      <Title size="md">5.5 고객 및 파트너 관리 시스템</Title>
      <P>
        <B>CRM(Customer Relationship Management)</B>
      </P>
      <P>고객 데이터를 기반으로 고객 확보, 유지, 관계 강화를 수행하는 관리 체계다.</P>
      <P>
        <B>PRM(Partner Relationship Management)</B>
      </P>
      <P>대리점, 협력사, 파트너 등 외부 협력 관계를 관리한다.</P>
      <P>CRM과 PRM의 차이는 관리 대상이 고객인지 사업 파트너인지에 있다.</P>
      <P>
        <B>RTE(Real-Time Enterprise)</B>
      </P>
      <P>실시간으로 정보를 수집하고 분석해 신속한 의사결정과 업무 수행이 가능한 기업을 의미한다.</P>
      <P>
        <B>EDA</B>
      </P>
      <P>디지털 제품, 채널, 데이터, 기술을 기업 전체 관점에서 설계하는 아키텍처 개념으로 이해하면 된다. 문헌에 따라 약어의 확장과 범위가 다를 수 있으므로 원문 출처를 함께 확인해야 한다.</P>
      <Divider />

      <Title size="lg">6. 운영과 연속성 — 서비스를 멈추지 않는다</Title>
      <p className="text-[13px] leading-5 text-[#5d5d5d]">28개 · ITSM, ITIL, SLA, BCP, DR, 가용성</p>
      <P>기업정보시스템은 구축하는 것보다 안정적으로 운영하는 것이 더 중요할 수 있다.</P>
      <P>ERP가 하루 동안 중단된다면 회계, 물류, 구매, 정산 등 기업의 핵심 업무가 영향을 받는다.</P>
      <P>따라서 IT 시스템은 장애를 예방하고, 장애가 발생하면 빠르게 복구하며, 심각한 재해 상황에서도 업무를 지속할 수 있어야 한다.</P>
      <P>이것이 IT 서비스 운영과 업무연속성 관리의 핵심이다.</P>

      <Title size="md">6.1 ITSM과 ITIL</Title>
      <P>
        <B>ITSM(IT Service Management)</B>
      </P>
      <P>IT를 단순한 기술이나 장비가 아니라 고객에게 가치를 제공하는 서비스로 보고 계획·설계·제공·운영·개선하는 관리 체계다.</P>
      <P>
        <B>ITIL</B>
      </P>
      <P>IT 서비스 관리의 대표적인 실무 지침과 프레임워크다.</P>
      <P>ITIL의 발전 흐름을 이해해야 한다.</P>
      <div className="flex flex-col gap-3 rounded-xl border border-[#e5e5e5] p-3">
        <div className="flex flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-[16px] font-semibold leading-7 text-[#0d0d0d]">ITIL V2</p>
            <span className="rounded-full px-2 py-0.5 text-[12px] font-medium bg-[#f4f4f4] text-[#5d5d5d]">서비스 중심 운영</span>
          </div>
          <P>서비스 지원(Service Support)과 서비스 제공(Service Delivery)을 중심으로 구성</P>
        </div>
        <Divider subtle />
        <div className="flex flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-[16px] font-semibold leading-7 text-[#0d0d0d]">ITIL V3</p>
            <span className="rounded-full px-2 py-0.5 text-[12px] font-medium bg-[#f4f4f4] text-[#5d5d5d]">서비스 생명주기</span>
          </div>
          <P>전략 → 설계 → 전환 → 운영 → 지속적 개선</P>
        </div>
        <Divider subtle />
        <div className="flex flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-[16px] font-semibold leading-7 text-[#0d0d0d]">ITIL 4</p>
            <span className="rounded-full px-2 py-0.5 text-[12px] font-medium bg-[#dcfce7] text-[#166534]">가치 중심</span>
          </div>
          <P>서비스 가치 시스템(SVS)과 가치 흐름(Value Stream)을 중심으로 구성</P>
        </div>
      </div>
      <P>
        <B>ITIL 4 SVS(Service Value System)</B>
      </P>
      <P>조직이 수요와 기회를 가치로 전환하는 전체 체계다.</P>
      <P>주요 구성은 다음과 같다.</P>
      <Bullets
        items={[
          'Guiding Principles',
          'Governance',
          'Service Value Chain',
          'Practices',
          'Continual Improvement',
        ]}
      />
      <P>ITIL 4에서는 서비스 가치 창출을 위해 조직 전체의 활동과 협업을 강조한다.</P>

      <Title size="md">6.2 SLA와 서비스 수준 관리</Title>
      <P>
        <B>SLA(Service Level Agreement)</B>
      </P>
      <P>서비스 제공자와 고객 사이에 합의한 서비스 수준과 측정 기준을 명시한 협약이다.</P>
      <P>예를 들어 ERP 서비스 SLA를 다음과 같이 설정할 수 있다.</P>
      <Bullets
        items={[
          '월 가용률 99.9%',
          '장애 접수 후 15분 이내 대응',
          '중대 장애 발생 시 2시간 이내 복구 목표',
        ]}
      />
      <P>
        <B>SLM(Service Level Management)</B>
      </P>
      <P>SLA에 정의된 서비스 수준을 측정하고 평가하며 지속적으로 개선하는 관리 활동이다.</P>
      <P>
        <B>ISO/IEC 20000</B>
      </P>
      <P>IT 서비스 관리시스템(SMS)의 수립과 운영, 유지, 개선에 관한 국제표준이다.</P>
      <P>
        <B>CoE(Center of Excellence)</B>
      </P>
      <P>특정 분야의 전문 인력, 기술, 표준, 방법론을 집중시켜 조직 전체의 역량을 높이는 전문 조직이다.</P>
      <P>
        <B>eSCM</B>
      </P>
      <P>IT 기반 서비스 소싱에서 고객과 서비스 제공자의 역량 및 성숙도를 평가하는 모델이다.</P>
      <P>
        <B>IT Outsourcing</B>
      </P>
      <P>기업의 IT 개발이나 운영 업무를 외부 전문 업체에 위탁하는 방식이다.</P>
      <P>아웃소싱을 통해 전문성과 비용 효율성을 얻을 수 있지만 공급업체 종속, 보안, 서비스 통제 문제도 발생할 수 있다.</P>

      <Title size="md">6.3 BCP와 BCM — 업무연속성 관리</Title>
      <P>기업의 시스템이 장애를 일으키거나 자연재해, 사이버 공격 등으로 업무가 중단될 수 있다.</P>
      <P>이때 핵심 업무를 계속 수행할 수 있도록 준비해야 한다.</P>
      <P>
        <B>BCP(Business Continuity Plan)</B>
      </P>
      <P>업무 중단 상황에서 핵심 업무를 지속하거나 복구하기 위한 구체적인 계획이다.</P>
      <P>
        <B>BCM(Business Continuity Management)</B>
      </P>
      <P>업무연속성을 확보하기 위한 계획 수립, 훈련, 점검, 개선을 지속적으로 수행하는 관리체계다.</P>
      <P>BCM은 상위의 지속적인 관리 활동이고, BCP는 그 안에서 실행하는 계획이라고 이해하면 된다.</P>

      <Title size="md">6.4 BIA와 복구 목표</Title>
      <P>BCP를 만들려면 먼저 어떤 업무가 중요한지 판단해야 한다.</P>
      <P>
        <B>BIA(Business Impact Analysis)</B>
      </P>
      <P>업무 중단이 기업에 미치는 영향을 분석해 핵심 업무와 복구 우선순위를 결정한다.</P>
      <P>여기서 반드시 알아야 할 개념이 RTO와 RPO다.</P>
      <Figure src={`${IMG}/11.jpg`} ratio="16 / 9" alt="RTO와 RPO" source={SRC[11]} />
      <P>
        <B>RTO(Recovery Time Objective)</B>
      </P>
      <P>장애 발생 후 업무를 복구해야 하는 목표 시간이다.</P>
      <P>예를 들어 RTO가 2시간이면 장애 발생 후 2시간 이내에 서비스를 복구해야 한다.</P>
      <P>
        <B>RPO(Recovery Point Objective)</B>
      </P>
      <P>장애 발생 시 데이터 손실을 허용할 수 있는 최대 시간 범위다.</P>
      <P>예를 들어 RPO가 30분이면 최대 30분 전 데이터까지 복구할 수 있어야 한다.</P>
      <P>차이를 기억하자.</P>
      <Bullets
        items={[
          'RTO: 서비스를 언제까지 복구할 것인가?',
          'RPO: 데이터를 어느 시점까지 복구할 것인가?',
        ]}
      />
      <P>
        <B>RSO와 RCO</B>
      </P>
      <P>이 두 용어는 RTO·RPO처럼 국제적으로 통일된 대표 복구 목표 용어로 사용되는 경우가 적으므로, 해당 교재나 출처의 정의를 확인해야 한다. 사용 중인 분류에서는 RSO를 복구 대상 범위, RCO를 복구 시 의사소통 목표로 이해하고 있으나, 답안에서는 정의와 출처를 확인한 뒤 사용해야 한다.</P>

      <Title size="md">6.5 DR과 고가용성</Title>
      <P>
        <B>DRP(Disaster Recovery Plan)</B>
      </P>
      <P>재해 발생 시 IT 시스템과 데이터를 복구하기 위한 구체적인 절차와 계획이다.</P>
      <P>
        <B>DR Site</B>
      </P>
      <P>주 전산센터에 장애가 발생했을 때 시스템을 복구하고 서비스를 제공하기 위한 대체 전산센터다.</P>
      <P>
        <B>DRaaS(Disaster Recovery as a Service)</B>
      </P>
      <P>클라우드 기반으로 재해복구 인프라와 서비스를 제공하는 방식이다.</P>
      <P>
        <B>HA(High Availability)</B>
      </P>
      <P>시스템 장애가 발생하더라도 서비스가 지속될 수 있도록 이중화와 장애 전환 구조를 갖추는 기술이다.</P>
      <P>BCP와 DR의 관계를 구분해야 한다.</P>
      <Bullets
        items={[
          'BCP: 기업의 핵심 업무 전체를 지속하는 계획',
          'DRP: IT 시스템과 데이터를 복구하는 계획',
          'HA: 평상시 장애에 대비한 고가용성 기술',
        ]}
      />

      <Title size="md">6.6 시스템 가용성과 복구 지표</Title>
      <Table
        head={['지표', '의미']}
        rows={[
          ['MTTF', '고장 발생 전까지의 평균 시간'],
          ['MTBF', '고장과 고장 사이의 평균 시간'],
          ['MTTR', '고장 발생 후 복구까지 평균 시간'],
        ]}
      />
      <P>가용성은 일반적으로 다음과 같이 계산한다.</P>
      <MathBlock>Availability = MTBF / (MTBF + MTTR)</MathBlock>
      <P>예를 들어 MTBF가 1,000시간이고 MTTR이 10시간이면 가용성은 약 99.01%다.</P>
      <P>여기서 후향복구와 전향복구도 연결해서 이해해야 한다.</P>
      <Bullets
        items={[
          '후향복구(Backward Recovery): 장애 이전의 일관된 상태로 되돌아가는 복구',
          '전향복구(Forward Recovery): 장애 발생 시점의 상태에서 로그 등을 적용해 정상적인 최신 상태로 진행하는 복구',
        ]}
      />
      <Divider />

      <Title size="lg">7. 조달과 제안 — 필요한 IT를 어떻게 확보할 것인가?</Title>
      <p className="text-[13px] leading-5 text-[#5d5d5d]">19개 · 정보시스템 발주, 제안, 계약, 사업비 및 개발기간 산정</p>
      <P>기업이 정보화 사업을 추진할 때 모든 시스템을 내부 인력만으로 개발할 수는 없다.</P>
      <P>외부 전문업체를 선정하고 계약을 체결해 시스템을 구축하는 경우가 많다.</P>
      <P>
        이 과정에서 중요한 것은{' '}<B>무엇을 요구할 것인지, 어떤 업체를 선정할 것인지, 사업비와 기간을 어떻게 산정할 것인지</B>다.
      </P>

      <Title size="md">7.1 정보화 사업 조달 절차</Title>
      <P>정보화 사업은 일반적으로 다음과 같은 흐름으로 진행된다.</P>
      <Flow
        steps={[
          { title: '01 조달 계획', detail: '사업 범위와 예산, 조달 방식 결정', bg: '#f4f4f4' },
          { title: '02 RFI', detail: '공급업체의 기술과 시장 정보 조사', bg: '#f4f4f4' },
          { title: '03 RFP', detail: '요구사항과 제안 조건을 공식적으로 제시', bg: '#f4f4f4' },
          { title: '04 Proposal', detail: '업체가 기술·일정·가격 제안', bg: '#f4f4f4' },
          { title: '05 평가 및 계약', detail: '기술평가, 가격평가, 협상', bg: '#f4f4f4' },
          { title: '06 사업 수행', detail: '개발·구축·검수·인수', bg: '#f4f4f4' },
        ]}
      />
      <P>
        <B>RFI(Request for Information)</B>
      </P>
      <P>본격적인 사업 제안 요청 전에 시장과 공급업체의 기술 수준, 구축 가능성 등을 조사하기 위한 정보 요청서다.</P>
      <P>
        <B>RFP(Request for Proposal)</B>
      </P>
      <P>발주기관이 사업 요구사항, 일정, 제안 조건, 평가 기준 등을 제시하고 공급업체의 제안을 받는 문서다.</P>
      <P>
        <B>SoW(Statement of Work)</B>
      </P>
      <P>계약이나 사업 수행에서 구체적으로 수행할 작업, 산출물, 일정, 책임 등을 정의하는 문서다.</P>
      <P>
        <B>Proposal</B>
      </P>
      <P>공급업체가 RFP에 대응해 기술 구현 방안, 일정, 인력, 비용 등을 제시하는 제안서다.</P>
      <P>이 네 가지는 서로 역할이 다르다.</P>
      <Table
        head={['구분', '작성 주체', '목적']}
        rows={[
          ['RFI', '발주기관', '시장·기술 정보 수집'],
          ['RFP', '발주기관', '사업 제안 요청'],
          ['Proposal', '공급업체', '수행 방안 제시'],
          ['SoW', '계약 당사자', '수행 업무와 산출물 구체화'],
        ]}
      />

      <Title size="md">7.2 비즈니스 분석과 요구사항</Title>
      <P>
        <B>BABOK(Business Analysis Body of Knowledge)</B>
      </P>
      <P>비즈니스 분석 전문가가 요구사항을 도출하고 분석하며 해결책을 평가하는 데 필요한 지식 체계다.</P>
      <P>여기서 중요한 것은 요구사항을 단순히 수집하는 것이 아니라 비즈니스 문제를 이해하고 적절한 해결책을 도출하는 것이다.</P>
      <P>예를 들어 기업에서 ERP를 구축하려고 한다면 다음을 분석한다.</P>
      <Bullets
        items={[
          '현재 업무의 문제점',
          '개선해야 할 업무 프로세스',
          '사용자 요구사항',
          '시스템 기능 요구사항',
          '대안별 경제성',
          '구축 이후 기대효과',
        ]}
      />

      <Title size="md">7.3 공공 소프트웨어 사업 제도</Title>
      <P>공공기관이 소프트웨어 사업을 추진할 때는 민간 시장과의 관계, 사업 범위, 상용 SW 구매 방식 등을 고려해야 한다.</P>
      <P>
        <B>소프트웨어사업 영향평가</B>
      </P>
      <P>공공 SW 사업이 민간 SW 시장에 미치는 영향을 사전에 검토하는 제도다.</P>
      <P>
        <B>상용 소프트웨어 직접구매 제도</B>
      </P>
      <P>공공기관이 상용 소프트웨어를 시스템 구축 사업과 분리해 직접 구매하도록 하는 제도다.</P>
      <P>
        <B>SW 분할 발주</B>
      </P>
      <P>정보시스템 사업을 설계, 개발, 상용 SW 구매 등으로 구분해 발주하는 방식이다.</P>
      <P>전문 업체의 참여 기회를 높이고 특정 사업자에게 과도하게 종속되는 문제를 줄이는 취지가 있다.</P>
      <P>
        <B>민간투자형 SW 사업(PPP)</B>
      </P>
      <P>민간이 투자와 구축을 담당하고 공공이 일정한 조건에 따라 이용료 등을 지급하는 방식의 공공 SW 사업이다.</P>
      <P>
        <B>공공 SW 사업 과업변경 가이드라인</B>
      </P>
      <P>사업 수행 중 요구사항이나 범위가 변경될 때 변경 요청, 검토, 승인, 계약 조정 등을 적절하게 처리하도록 안내한다.</P>

      <Title size="md">7.4 소프트웨어 개발 규모와 비용 산정</Title>
      <P>정보화 사업을 발주하려면 사업비와 개발기간을 합리적으로 산정해야 한다.</P>
      <P>개발비를 너무 낮게 산정하면 품질과 일정에 문제가 발생하고, 지나치게 높으면 예산 낭비가 발생한다.</P>
      <P>여기서 핵심이 기능점수와 LOC다.</P>
      <P>
        <B>Function Point(FP)</B>
      </P>
      <P>사용자 관점에서 제공하는 기능의 규모를 측정하는 기법이다.</P>
      <P>코드의 줄 수가 아니라 시스템이 제공하는 기능과 복잡도를 기준으로 규모를 산정한다.</P>
      <Figure src={`${IMG}/12.jpg`} ratio="16 / 9" alt="기능점수 분석" source={SRC[12]} />
      <P>대표적인 기능 유형은 다음과 같다.</P>
      <Table
        head={['기능', '의미']}
        rows={[
          ['EI', '외부 입력'],
          ['EO', '외부 출력'],
          ['EQ', '외부 조회'],
          ['ILF', '내부 논리 파일'],
          ['EIF', '외부 인터페이스 파일'],
        ]}
      />
      <P>기능별 개수와 복잡도를 고려해 기능점수를 산출한다.</P>
      <P>
        <B>LOC(Line of Code)</B>
      </P>
      <P>프로그램 소스코드의 줄 수를 기준으로 소프트웨어 규모를 추정하는 방식이다.</P>
      <Table
        head={['구분', 'FP', 'LOC']}
        rows={[
          ['측정 기준', '사용자 기능', '소스코드 규모'],
          ['언어 의존성', '상대적으로 낮음', '높음'],
          ['산정 시점', '요구사항 분석 단계부터 가능', '설계·구현 정보 필요'],
          ['특징', '기능 중심', '코드 중심'],
        ]}
      />
      <P>
        <B>프로젝트 원가산정</B>
      </P>
      <P>개발 규모와 필요한 인력, 기간, 기술, 인프라 비용 등을 추정해 사업비를 계산하는 활동이다.</P>
      <P>대표적인 비용 산정 요소는 다음과 같다.</P>
      <Bullets
        items={[
          '개발 규모',
          '개발 난이도',
          '투입 인력과 공수',
          '하드웨어 및 소프트웨어 비용',
          '라이선스',
          '유지관리 비용',
        ]}
      />
      <P>
        <B>SW사업 대가산정 가이드</B>
      </P>
      <P>공공 SW 사업에서 개발비, 유지관리비, 운영비 등의 적정 대가를 산정하기 위한 기준과 방법을 제공한다.</P>
      <P>
        <B>소프트웨어 개발사업의 적정 사업기간 산정 가이드</B>
      </P>
      <P>기능점수 등 사업 규모와 여러 보정 요소를 고려해 적정한 개발기간을 산정하도록 안내한다.</P>
      <P>
        <B>AI 도입 방식에 의한 소프트웨어 개발비</B>
      </P>
      <P>AI 기능을 어떤 방식으로 도입하는지에 따라 개발비를 산정하는 접근이다.</P>
      <P>예를 들어 기존 AI 모델을 활용하는 방식과 자체 모델을 개발하는 방식은 개발 범위와 비용이 다르다.</P>
      <P>
        <B>요율제 방식에 의한 소프트웨어 유지관리비</B>
      </P>
      <P>개발비 등을 기준으로 일정 비율을 적용해 유지관리비를 산정하는 방식이다.</P>
      <P>기술사에서는 비용 산정 방식의 차이와 장단점, 적정 사업비 확보의 필요성을 함께 설명할 수 있어야 한다.</P>
      <Divider />

      <Title size="lg">8. 거래·플랫폼·혁신 — 디지털 기술로 새로운 사업을 만든다</Title>
      <p className="text-[13px] leading-5 text-[#5d5d5d]">36개 · 전자상거래, 핀테크, 디지털 플랫폼, DX 비즈니스 모델</p>
      <P>앞에서는 기업 내부의 경영과 업무 혁신을 살펴봤다.</P>
      <P>그런데 디지털 기술은 기존 업무를 효율화하는 데서 끝나지 않는다.</P>
      <P>기존에 없던 거래 방식과 새로운 사업 모델을 만들기도 한다.</P>
      <P>예를 들어 과거에는 물류회사가 화주와 직접 계약하고 서비스를 제공했다면, 이제는 플랫폼을 통해 화주, 포워더, 운송사, 창고, 금융사가 연결될 수 있다.</P>
      <P>이러한 변화가 디지털 비즈니스 혁신이다.</P>

      <Title size="md">8.1 핀테크와 금융의 디지털 전환</Title>
      <P>
        <B>FinTech</B>
      </P>
      <P>금융(Finance)과 기술(Technology)을 결합해 금융 서비스를 혁신하는 분야다.</P>
      <P>대표적인 서비스는 다음과 같다.</P>
      <Bullets
        items={[
          '모바일 간편결제',
          '디지털 송금',
          '온라인 대출',
          '로보어드바이저',
          '디지털 자산 관리',
        ]}
      />
      <P>
        <B>테크핀(TechFin)</B>
      </P>
      <P>기술기업이 보유한 플랫폼과 데이터, 기술을 기반으로 금융 서비스를 제공하는 접근이다.</P>
      <P>핀테크가 금융기업의 기술 혁신에서 출발하는 경우가 많은 반면, 테크핀은 기술기업이 금융으로 사업을 확장하는 관점이 강하다.</P>
      <P>
        <B>오픈뱅킹</B>
      </P>
      <P>고객 동의를 기반으로 여러 금융기관의 계좌정보와 결제 기능을 API로 연결하는 체계다.</P>
      <P>
        <B>인터넷전문은행</B>
      </P>
      <P>오프라인 지점 중심이 아닌 온라인·모바일 중심으로 금융서비스를 제공하는 은행이다.</P>
      <P>
        <B>간편결제</B>
      </P>
      <P>결제정보를 미리 등록하고 간편한 인증 절차를 통해 결제하는 서비스다.</P>
      <P>
        <B>InsurTech</B>
      </P>
      <P>보험과 기술을 결합해 보험 가입, 심사, 계약, 보험금 지급 등을 혁신하는 분야다.</P>
      <P>
        <B>SWIFT Pay Later API</B>
      </P>
      <P>국제 금융 네트워크인 SWIFT의 API 기반 서비스와 후불결제 기능을 연결해 이해할 수 있는 항목이다. 다만 이 명칭은 일반적인 핀테크 분류 용어와 다르므로 정확한 서비스명과 적용 범위는 해당 원문 자료를 확인해야 한다.</P>

      <Title size="md">8.2 X-Tech와 산업의 디지털화</Title>
      <P>기존 산업에 디지털 기술을 결합해 산업 구조와 서비스를 변화시키는 분야를 X-Tech라고 부른다.</P>
      <Table
        head={['분야', '의미']}
        rows={[
          ['PropTech', '부동산 + 기술'],
          ['InsurTech', '보험 + 기술'],
          ['FinTech', '금융 + 기술'],
          ['AbleTech', '장애·고령자의 기술 접근성 지원'],
          ['CTech', '기후·탄소 관련 기술'],
        ]}
      />
      <P>예를 들어 PropTech는 부동산 거래, 임대, 관리, 금융 등을 디지털화한다.</P>
      <P>AbleTech는 장애인과 고령자가 기술과 서비스를 보다 쉽게 이용하도록 지원한다.</P>

      <Title size="md">8.3 전자상거래와 새로운 소비 모델</Title>
      <P>
        <B>Commerce</B>
      </P>
      <P>재화와 서비스를 사고파는 모든 거래 활동이다.</P>
      <P>디지털 기술이 발전하면서 거래 방식도 다양해졌다.</P>
      <Figure src={`${IMG}/13.jpg`} ratio="16 / 9" alt="전자상거래 플랫폼 유형" source={SRC[13]} />
      <Table
        head={['개념', '특징']}
        rows={[
          ['소셜 커머스', 'SNS와 관계·추천 기반 거래'],
          ['Ambient Commerce', '사용자 주변 환경과 기기를 통한 자연스러운 상거래'],
          ['Data Commerce', '데이터를 상품이나 서비스로 거래'],
          ['e-Marketplace', '판매자와 구매자가 만나는 온라인 거래 플랫폼'],
          ['MRO', '기업 운영에 필요한 소모성 자재 구매'],
        ]}
      />
      <P>
        <B>구독경제</B>
      </P>
      <P>제품을 소유하는 대신 정기적인 이용료를 내고 서비스를 이용하는 경제 모델이다.</P>
      <P>
        <B>서비타이제이션(Servitization)</B>
      </P>
      <P>제품 판매 중심에서 제품을 활용한 서비스와 성과를 제공하는 사업 모델로 전환하는 것이다.</P>
      <P>예를 들어 제조업체가 장비를 판매하는 데 그치지 않고 장비의 가동률과 유지보수 서비스를 함께 제공하는 것이다.</P>
      <P>
        <B>공유경제</B>
      </P>
      <P>개인이나 기업이 보유한 자산과 서비스를 플랫폼을 통해 공동으로 활용하는 경제 모델이다.</P>
      <P>
        <B>Gig Economy</B>
      </P>
      <P>정규 고용보다 프로젝트나 건별 계약을 통해 노동과 서비스를 연결하는 경제 형태다.</P>

      <Title size="md">8.4 디지털 플랫폼과 플랫폼 경제</Title>
      <P>플랫폼은 단순한 소프트웨어가 아니다.</P>
      <P>여러 참여자가 상호작용하고 거래하면서 새로운 가치를 만드는 사업 기반이다.</P>
      <Figure src={`${IMG}/14.jpg`} ratio="16 / 9" alt="다면 플랫폼 구조" source={SRC[14]} />
      <P>
        <B>비즈니스 플랫폼</B>
      </P>
      <P>여러 참여자가 연결되어 거래와 가치 창출을 수행하는 사업 기반이다.</P>
      <P>
        <B>다면 플랫폼(Multi-sided Platform)</B>
      </P>
      <P>서로 다른 이용자 집단을 연결하고, 한쪽 참여자의 증가가 다른 쪽의 가치에도 영향을 주는 플랫폼이다.</P>
      <P>예를 들어 온라인 쇼핑몰에서는 판매자와 구매자가 서로 연결된다.</P>
      <P>
        <B>네트워크 효과</B>
      </P>
      <P>플랫폼 이용자가 늘어날수록 플랫폼의 가치가 증가하는 현상이다.</P>
      <Bullets
        items={[
          '직접 네트워크 효과: 같은 이용자 집단의 증가로 가치 상승',
          '간접 네트워크 효과: 다른 이용자 집단의 증가로 가치 상승',
        ]}
      />
      <P>
        <B>Super App</B>
      </P>
      <P>결제, 쇼핑, 금융, 예약 등 여러 서비스를 하나의 애플리케이션에서 제공하는 플랫폼이다.</P>

      <Title size="md">8.5 IT 서비스 사업자 모델</Title>
      <P>기업이 IT 서비스를 제공하는 방식도 다양하다.</P>
      <Table
        head={['사업자', '의미']}
        rows={[
          ['ASP', '응용 프로그램을 네트워크로 제공'],
          ['MSP', '고객 IT 인프라와 서비스를 전문적으로 운영·관리'],
          ['xSP', '특정 서비스 영역을 전문적으로 제공하는 사업자'],
        ]}
      />
      <P>
        <B>ASP(Application Service Provider)</B>
      </P>
      <P>고객이 직접 소프트웨어를 설치하고 운영하는 대신 네트워크를 통해 응용 프로그램을 이용하게 한다.</P>
      <P>
        <B>MSP(Managed Service Provider)</B>
      </P>
      <P>기업의 클라우드, IT 인프라, 운영 등을 대신 관리하고 최적화하는 전문 사업자다.</P>
      <P>xSP는 ASP, CSP 등 다양한 전문 서비스 제공자를 포괄적으로 설명할 때 사용되므로 문맥에 따라 범위를 확인해야 한다.</P>

      <Title size="md">8.6 Digital Transformation — 기업의 근본적인 변화</Title>
      <P>이제 앞의 개념을 하나로 연결하는 핵심 주제가 등장한다.</P>
      <P>
        <B>DX(Digital Transformation)</B>
      </P>
      <P>디지털 기술을 활용해 기업의 업무 프로세스, 고객 경험, 조직 운영, 사업 모델을 근본적으로 변화시키는 것이다.</P>
      <Figure src={`${IMG}/15.jpg`} ratio="16 / 9" alt="디지털 전환 프레임워크" source={SRC[15]} />
      <P>DX는 단순히 종이 문서를 전자문서로 바꾸거나 기존 업무를 자동화하는 것만을 의미하지 않는다.</P>
      <P>다음과 같은 변화가 필요하다.</P>
      <Table
        head={['구분', '기존 방식', 'DX 방식']}
        rows={[
          ['업무', '수작업 중심', '데이터 기반 자동화'],
          ['고객', '개별 거래 중심', '고객 경험 중심'],
          ['의사결정', '경험과 보고서 중심', '실시간 데이터 분석'],
          ['시스템', '개별 시스템', '플랫폼·API 연결'],
          ['사업 모델', '제품·서비스 판매', '데이터·플랫폼 기반 가치 창출'],
        ]}
      />
      <P>
        <B>CPND</B>
      </P>
      <P>디지털 산업 생태계를 구성하는 네 가지 요소다.</P>
      <Bullets
        items={[
          'C: Content',
          'P: Platform',
          'N: Network',
          'D: Device',
        ]}
      />
      <P>콘텐츠가 플랫폼을 통해 유통되고 네트워크를 통해 전달되며 다양한 기기에서 소비되는 구조다.</P>
      <P>
        <B>Digital Convergence</B>
      </P>
      <P>방송, 통신, 콘텐츠, 컴퓨팅 등 서로 다른 산업과 기술이 디지털 기반으로 결합하는 현상이다.</P>
      <P>
        <B>Big Blur</B>
      </P>
      <P>디지털 기술로 산업 간 경계가 흐려지는 현상이다.</P>
      <P>예를 들어 IT 기업이 금융업에 진출하고, 자동차 기업이 소프트웨어 플랫폼 사업자로 변화하는 것이다.</P>
      <P>
        <B>IT Ecosystem</B>
      </P>
      <P>플랫폼, 기술기업, 개발자, 고객, 공급자 등이 서로 연결되어 가치를 창출하는 생태계다.</P>
      <P>
        <B>디지털 카르텔</B>
      </P>
      <P>플랫폼과 알고리즘을 통해 사업자 간 가격이나 거래 조건이 부당하게 조정되는 등 담합 위험이 발생하는 현상이다.</P>
      <P>
        <B>기술 수명 주기</B>
      </P>
      <P>기술이 도입기, 성장기, 성숙기, 쇠퇴기를 거치는 과정이다.</P>
      <P>
        <B>가트너 전략기술</B>
      </P>
      <P>기업의 전략과 미래 경쟁력에 영향을 미칠 것으로 전망되는 기술 동향이다. 특정 연도의 전략기술 목록은 매년 달라지므로 최신 기술 트렌드와 연결해 공부해야 한다.</P>
      <P>
        <B>LBS(Location Based Service)</B>
      </P>
      <P>사용자나 사물의 위치정보를 활용해 맞춤형 서비스를 제공한다.</P>
      <P>물류에서는 차량 위치 추적, 배송 경로 최적화, 위치 기반 알림 등이 대표적인 활용 사례다.</P>
      <Divider />

      <Title size="lg">9. 고객과 여론 — 고객 경험과 참여로 혁신한다</Title>
      <p className="text-[13px] leading-5 text-[#5d5d5d]">11개 · 고객경험, 소셜미디어, 집단지성, 시민 참여</p>
      <P>마지막 영역은 디지털 기술을 활용해 고객과 사회의 참여를 이끌어내는 방법이다.</P>
      <P>과거 기업은 제품을 만들고 광고를 통해 고객에게 판매하는 방식이 중심이었다.</P>
      <P>그러나 디지털 환경에서는 고객이 직접 의견을 제시하고 제품 개발과 서비스 개선에 참여한다.</P>
      <P>이러한 변화가 고객 중심의 디지털 혁신이다.</P>

      <Title size="md">9.1 SNS와 디지털 마케팅</Title>
      <P>
        <B>SNS(Social Network Service)</B>
      </P>
      <P>사람들이 온라인에서 관계를 형성하고 콘텐츠를 공유하는 서비스다.</P>
      <P>SNS는 단순한 커뮤니케이션 수단을 넘어 마케팅, 고객 분석, 여론 수집의 도구가 된다.</P>
      <P>
        <B>광고</B>
      </P>
      <P>기업이 대가를 지급하고 상품이나 서비스를 고객에게 알리는 커뮤니케이션 활동이다.</P>
      <P>
        <B>Programmatic Buying</B>
      </P>
      <P>광고 지면을 데이터와 알고리즘을 이용해 실시간으로 자동 구매하는 방식이다.</P>
      <P>광고주가 목표 고객과 예산 등을 설정하면 광고 시스템이 적합한 광고 지면을 자동으로 선정한다.</P>

      <Title size="md">9.2 고객 의견과 사용자 경험 분석</Title>
      <P>
        <B>오피니언 마이닝(Opinion Mining)</B>
      </P>
      <P>SNS, 리뷰, 게시글, 댓글 등의 텍스트를 분석해 사람들의 의견과 감정을 추출하는 기술이다.</P>
      <P>예를 들어 물류 서비스에 대한 고객 리뷰를 분석하면 다음을 파악할 수 있다.</P>
      <Bullets
        items={[
          '배송이 빠르다는 긍정 의견',
          '고객 응대가 늦다는 부정 의견',
          '운송비가 비싸다는 불만',
          '실시간 추적 기능에 대한 만족도',
        ]}
      />
      <P>
        <B>다크패턴(Dark Pattern)</B>
      </P>
      <P>사용자가 원하지 않는 행동을 하도록 유도하는 기만적인 인터페이스 설계다.</P>
      <P>예를 들어 다음과 같다.</P>
      <Bullets
        items={[
          '해지 버튼을 찾기 어렵게 배치',
          '원치 않는 유료 서비스 가입 유도',
          '결제 직전에 추가 비용 표시',
          '동의 버튼만 강조하고 거부 버튼을 숨김',
        ]}
      />
      <P>
        <B>디지털 리터러시</B>
      </P>
      <P>디지털 정보를 검색하고 이해하며 비판적으로 판단하고 활용하는 능력이다.</P>
      <P>단순히 컴퓨터나 스마트폰을 사용할 수 있는 능력과는 다르다.</P>

      <Title size="md">9.3 개방형 혁신과 집단지성</Title>
      <P>
        <B>개방형 혁신(Open Innovation)</B>
      </P>
      <P>기업 내부의 연구개발에만 의존하지 않고 외부의 기술, 아이디어, 인력, 시장을 활용해 혁신하는 방식이다.</P>
      <P>
        <B>Crowdsourcing</B>
      </P>
      <P>특정 문제를 불특정 다수에게 공개하고 아이디어나 작업, 해결책을 모으는 방식이다.</P>
      <P>예를 들어 기업이 새로운 서비스 아이디어를 일반 고객에게 공모하는 것이 대표적이다.</P>
      <P>
        <B>리빙랩(Living Lab)</B>
      </P>
      <P>실제 생활 현장에서 사용자와 연구자, 기업, 공공기관 등이 함께 문제를 발견하고 해결책을 실험하는 혁신 공간이다.</P>
      <Figure src={`${IMG}/16.jpg`} ratio="16 / 9" alt="리빙랩 순환 과정" source={SRC[16]} />
      <P>
        <B>시빅 해킹(Civic Hacking)</B>
      </P>
      <P>시민과 개발자 등이 공공데이터와 디지털 기술을 활용해 사회·지역 문제를 해결하는 활동이다.</P>
      <P>예를 들어 시민이 공공 교통 데이터를 분석해 대중교통 불편 지역을 찾아내고 새로운 서비스를 만드는 것이다.</P>

      <Title size="md">9.4 라이프 해킹</Title>
      <P>
        <B>Life Hacking</B>
      </P>
      <P>일상과 업무에서 반복되는 불편함을 도구나 습관, 자동화 등을 통해 개선하는 접근이다.</P>
      <P>거창한 기술보다 작은 개선을 통해 생산성을 높이는 데 초점을 둔다.</P>
      <Divider />

      <Title size="lg">10. 전체 학습 구조 정리</Title>
      <P>지금까지 살펴본 경영전략 188개 키워드를 하나의 흐름으로 연결하면 다음과 같다.</P>
      <div className="flex flex-col gap-3 rounded-xl border border-[#e5e5e5] p-3">
        <p className="text-[18px] font-semibold leading-7 text-[#0d0d0d]">경영전략 전체 흐름</p>
        <Bullets
          ordered
          items={[
            <>
              <B>전략 수립</B>
              <span className="block">SWOT, PEST, 5Forces, VRIO, BCG, STP</span>
              <span className="block text-[13px] leading-5 text-[#5d5d5d]">기업의 경쟁환경과 내부 역량을 분석하고 방향 결정</span>
            </>,
            <>
              <B>성과와 투자</B>
              <span className="block">KPI, BSC, OKR, ROI, NPV, Val IT</span>
              <span className="block text-[13px] leading-5 text-[#5d5d5d]">전략의 성과 측정과 IT 투자 타당성 검토</span>
            </>,
            <>
              <B>IT 기획과 거버넌스</B>
              <span className="block">ISP, ISMP, EA, COBIT, ISO 38500</span>
              <span className="block text-[13px] leading-5 text-[#5d5d5d]">경영전략을 정보화 계획으로 구체화하고 통제</span>
            </>,
            <>
              <B>업무 프로세스 혁신</B>
              <span className="block">BPR, PI, BPM, ERP, MES, CRM, EAI</span>
              <span className="block text-[13px] leading-5 text-[#5d5d5d]">기업의 업무와 정보시스템을 혁신하고 통합</span>
            </>,
            <>
              <B>IT 서비스 운영</B>
              <span className="block">ITSM, ITIL, SLA, BCP, DR, HA</span>
              <span className="block text-[13px] leading-5 text-[#5d5d5d]">서비스 품질과 장애 대응, 업무연속성 확보</span>
            </>,
            <>
              <B>IT 조달과 사업관리</B>
              <span className="block">RFI, RFP, SoW, FP, LOC, 사업비 산정</span>
              <span className="block text-[13px] leading-5 text-[#5d5d5d]">필요한 시스템을 적정 비용과 기간으로 확보</span>
            </>,
            <>
              <B>디지털 비즈니스 혁신</B>
              <span className="block">FinTech, 플랫폼, DX, CPND, Big Blur</span>
              <span className="block text-[13px] leading-5 text-[#5d5d5d]">디지털 기술을 활용한 신규 사업 모델 창출</span>
            </>,
            <>
              <B>고객과 사회의 참여</B>
              <span className="block">SNS, CX, 오피니언 마이닝, 개방형 혁신, 리빙랩</span>
              <span className="block text-[13px] leading-5 text-[#5d5d5d]">고객 경험과 사회적 가치를 중심으로 혁신</span>
            </>,
          ]}
        />
      </div>

      <Title size="lg">11. 정보관리기술사 시험 관점에서 우선순위</Title>
      <P>188개 키워드를 모두 같은 깊이로 학습할 필요는 없다.</P>
      <P>경영전략은 개별 경영학 용어를 아는 것보다 IT와 경영을 연결해서 설명하는 능력이 중요하다.</P>
      <Table
        head={['우선순위', '핵심 학습 주제', '주요 키워드']}
        rows={[
          ['최우선', '경영전략 분석', 'SWOT, 5Forces, 7S, VRIO, BCG'],
          ['최우선', 'IT 전략 및 거버넌스', 'ISP, ISMP, EA, COBIT'],
          ['최우선', '업무 프로세스 혁신', 'BPR, PI, BPM, ERP'],
          ['최우선', 'IT 투자 및 성과', 'BSC, KPI, ROI, NPV'],
          ['최우선', 'IT 운영과 연속성', 'ITSM, ITIL, SLA, BCP, DR'],
          ['상', '디지털 전환', 'DX, 플랫폼, Big Blur, CPND'],
          ['상', 'IT 사업 조달', 'RFP, FP, LOC, 사업비 산정'],
          ['상', '규제 및 지속가능성', 'ESG, ISO 42001, RegTech'],
          ['중', '디지털 금융', '핀테크, 오픈뱅킹, InsurTech'],
          ['중', '고객 참여 혁신', '리빙랩, Crowdsourcing, Civic Hacking'],
        ]}
      />

      <Title size="md">반드시 비교해서 공부할 주제</Title>
      <P>기술사 답안에서 비교·분석 문제로 확장하기 좋은 주제들이다.</P>
      <Bullets
        ordered
        items={[
          'SWOT vs 5Forces vs PEST',
          '3C vs 4C vs 7S',
          'BCG vs VRIO',
          '선도자 vs 추격자 vs 병행자',
          'BSC vs OKR',
          'ROI vs NPV vs IRR',
          'ISP vs ISMP',
          'EA vs ITA',
          'ISO 38500 vs COBIT',
          'BPR vs PI vs BPM',
          'ERP vs ERP II vs Composable ERP',
          'EAI vs ESB',
          'ITSM vs ITIL',
          'BCP vs DRP vs HA',
          'RTO vs RPO',
          'RFI vs RFP vs SoW',
          'FP vs LOC',
          '핀테크 vs 테크핀',
          '전자상거래 vs 플랫폼 경제',
          '개방형 혁신 vs Crowdsourcing vs 리빙랩',
        ]}
      />
      <Divider />

      <Title size="lg">12. 이 영역에서 궁극적으로 이해해야 하는 것</Title>
      <P>경영전략 영역은 다른 IT 기술 영역과 달리 기업의 목적과 경영성과에서 출발한다.</P>
      <P>다음과 같은 질문에 답할 수 있어야 한다.</P>
      <P>
        <B>"기업이 경쟁력을 확보하기 위해 경영전략을 수립하고, IT 투자를 결정하고, 업무 프로세스를 혁신하며, 디지털 기술을 활용해 새로운 사업 가치를 창출하려면 어떻게 해야 하는가?"</B>
      </P>
      <P>특히 정보관리기술사에서는 다음과 같은 연결이 중요하다.</P>
      <Flow
        steps={[
          { title: '경영 목표', detail: '기업의 경쟁력과 수익성 확보', bg: '#E8F1FC' },
          { title: 'IT 전략', detail: 'ISP, EA, IT Governance', bg: '#E8F1FC' },
          { title: '업무 혁신', detail: 'BPR, PI, ERP, RPA', bg: '#E8F1FC' },
          { title: '디지털 기술', detail: 'AI, 빅데이터, 클라우드, 플랫폼', bg: '#E8F1FC' },
          { title: '성과 측정', detail: 'KPI, BSC, ROI', bg: '#E8F1FC' },
          { title: '경쟁우위 확보', detail: '생산성 향상, 비용 절감, 고객 가치 증대, 신규 사업 창출', bg: '#E8F1FC' },
        ]}
      />

      <Title size="md">답안 작성 시 확장할 관점</Title>
      <P>하나의 키워드를 공부할 때 다음 8가지 관점으로 확장하면 된다.</P>
      <Bullets
        ordered
        items={[
          <><B>정의</B>: 무엇인가?</>,
          <><B>등장 배경</B>: 왜 필요한가?</>,
          <><B>구성요소</B>: 무엇으로 구성되는가?</>,
          <><B>추진 절차</B>: 어떻게 수행하는가?</>,
          <><B>핵심 기술</B>: 어떤 기술과 도구를 사용하는가?</>,
          <><B>비교 분석</B>: 유사 개념과 무엇이 다른가?</>,
          <><B>문제점과 해결방안</B>: 한계와 개선 방향은 무엇인가?</>,
          <><B>적용 사례</B>: 실제 기업에 어떻게 적용하는가?</>,
        ]}
      />
      <P>
        <B>학습에서 가장 중요한 방향은 경영전략을 IT 기술과 분리해서 공부하지 않는 것이다.</B>
      </P>
      <P>예를 들어 SWOT를 공부했다면 AI 도입 전략과 연결하고, BSC를 공부했다면 IT 투자성과와 연결하고, BPR을 공부했다면 ERP와 RPA 도입으로 연결해야 한다.</P>
      <P>이렇게 공부해야 경영전략 188개가 단순한 경영학 암기 목록이 아니라 정보관리기술사 답안에서 활용할 수 있는 지식 체계가 된다.</P>
    </GtpDialog>
  );
}
