import { readingOrderSheets } from './reading-order-sheets';

export type Tone = 'amber' | 'blue' | 'green' | 'slate' | 'rose';

export type RoadBox = {
  title: string;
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
  summary: string;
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

const chapterRoadmapsBase: Record<string, ChapterRoadmapData> = {
  strategy: {
    title: '경영전략 로드맵',
    lead: '회사가 어디로 갈지 정하고, IT로 경쟁력을 높이는 계획·실행·관리를 8단계 흐름으로 이해한다.',
    sheets: [
      {
        title: '1장. 한 장으로 보는 구성',
        summary: '위는 방향, 가운데는 실시간 경영, 아래 칸은 그 방향을 시스템과 거래로 내리는 자리.',
        banner: 'BCM / 신규 비즈니스 창출 / 플랫폼 / 4차 산업혁명',
        callout: 'IT-Governance가 기업 경영을 받고, RTE가 사건을 바로 본다. 경영지원시스템은 그 아래의 레거시다. 규제는 정책에서 나와 다시 경영으로 돌아온다.',
        groups: [
          { title: '기업경영전략', tone: 'amber', items: ['BSC', 'VBM', 'SEM', 'OLAP', 'BI', 'Data Mining', 'AHP', '5Forces', 'SWOT'] },
          { title: 'IT 기획', tone: 'blue', items: ['ISP', 'ISMP', 'EA', '범정부 EA', 'ITA', 'IT ROI', 'OKR'] },
          { title: '규제·준수', tone: 'rose', items: ['IT-Compliance', 'ISO/IEC 38500', 'COBIT', 'ESG', 'ISO 42001', '규제 샌드박스'] },
          { title: 'IT 정책', tone: 'green', items: ['Untact 정책', '핀테크', 'Xtech', '지능정보화기본법', 'DR(S)', 'HA', '디지털 카르텔'] },
          { title: '아웃소싱·조달', tone: 'amber', items: ['RFI', 'RFP', 'Proposal', 'SLA', 'SLM', 'ITSM', 'ITIL 4.0', 'eSCM', 'ISO 20000'] },
          { title: '프로세스 혁신', tone: 'blue', items: ['BPM', 'BPR', 'PI', 'BAM', 'BRE', 'WorkFlow', 'PDCA'] },
          { title: '정보시스템', tone: 'green', items: ['ERP', 'Composable ERP', 'DW', 'EAI', 'ESB', 'EIP', 'CRM', 'PRM'] },
          { title: 'IT Business', tone: 'slate', items: ['e-Marketplace', 'MSP', 'ASP', 'CSP', 'Commerce', '블록체인', '구독경제'] },
        ],
        footer: '계속 붙는 주제: AI, 신경망 분석, 프로세스 마이닝, 데이터 경제, 공유경제, Digital Transformation',
      },
      {
        title: '2장. 읽는 순서',
        summary:
          '회사가 어디로 갈지 정하고, IT로 경쟁력을 높이는 계획·실행·관리를 8단계 흐름으로 먼저 잡은 뒤 영역별 용어를 붙인다.',
        blocks: [
          {
            type: 'p',
            text: '경영전략 영역은 쉽게 말해 회사가 어디로 갈 것인지 결정하고, IT를 활용해 어떻게 경쟁력을 높일 것인지 계획하고 실행·관리하는 과정을 배우는 영역입니다. 전체 흐름을 먼저 이해하면 개별 용어를 외우기가 쉬워집니다.',
          },
          { type: 'h', text: '1. 전체 흐름부터 이해하기' },
          {
            type: 'p',
            text: '회사가 IT를 활용해 경쟁력을 높이는 과정을 8단계로 나누면 됩니다.',
          },
          {
            type: 'flow',
            items: [
              { num: '①', title: '방향 설정', terms: '경영전략', body: '회사는 어디로 갈 것인가?' },
              {
                num: '②',
                title: '환경 분석 및 사업 선택',
                terms: 'SWOT · 5 Forces · BCG · STP',
                body: '시장과 경쟁사를 분석하고 무엇을 할지 결정',
              },
              {
                num: '③',
                title: '성과와 투자 판단',
                terms: 'KPI · BSC · ROI',
                body: '무엇을 목표로 하고 얼마나 투자할 것인가?',
              },
              {
                num: '④',
                title: 'IT 계획과 통제',
                terms: 'ISP · EA · COBIT',
                body: '어떤 IT 시스템을 구축하고 어떻게 관리할 것인가?',
              },
              {
                num: '⑤',
                title: '업무 혁신과 시스템 구축',
                terms: 'BPR · ERP · SCM · CRM · MES',
                body: '실제 업무를 개선하고 시스템으로 구현',
              },
              {
                num: '⑥',
                title: '운영과 서비스 관리',
                terms: 'ITSM · SLA · ITIL',
                body: '구축한 시스템을 안정적으로 운영',
              },
              {
                num: '⑦',
                title: '사업 발주와 계약',
                terms: 'RFP · FP · LOC',
                body: '시스템 개발 업체 선정, 비용과 기간 산정',
              },
              {
                num: '⑧',
                title: '시장 확대와 고객 가치 창출',
                terms: 'DX · 플랫폼 · CX',
                body: '디지털 기술로 새로운 사업과 고객 가치 창출',
              },
            ],
          },
          { type: 'p', text: '이제 각 영역을 실제 회사 상황에 대입해서 이해해 보겠습니다.' },
          { type: 'h', text: '2. 영역별 핵심 이해' },
          {
            type: 'area',
            title: '① 전략 틀 — 회사의 방향을 정한다',
            lead: '회사가 어떤 사업을 하고 어떤 방식으로 경쟁할지 결정합니다.',
            rows: [
              { term: 'MECE', meaning: '중복 없이 빠짐없이 분류하는 사고법' },
              { term: 'SWOT', meaning: '회사의 강점·약점·기회·위협 분석' },
              { term: '5 Forces', meaning: '경쟁을 결정하는 5가지 압력 분석' },
              { term: 'BCG', meaning: '사업을 성장성과 시장점유율로 분류' },
              { term: 'STP', meaning: '시장을 나누고 목표 고객과 포지션 선정' },
              { term: '캐즘', meaning: '초기 고객에서 대중시장으로 넘어가는 어려움' },
              { term: '린 스타트업', meaning: '최소 제품으로 빠르게 검증하고 개선' },
            ],
            question: '우리는 어떤 시장에서 어떤 경쟁력을 가질 것인가?',
            example: '예를 들어 물류회사라면 항공·해상·육상 중 어느 사업을 집중적으로 키울지 결정하는 것입니다.',
          },
          {
            type: 'area',
            title: '② 성과와 투자 — 잘하고 있는지 측정한다',
            lead: '전략을 세웠다면 실제로 성과가 나오는지 측정해야 합니다.',
            rows: [
              { term: 'KPI', meaning: '핵심 성과 측정 지표' },
              { term: 'BSC', meaning: '재무·고객·내부 프로세스·학습성장 4가지 관점에서 성과 평가' },
              { term: 'OKR', meaning: '도전적인 목표와 핵심 결과 설정' },
              { term: 'ROI', meaning: '투자 대비 수익률' },
              { term: '생산성 역설', meaning: 'IT 투자를 늘려도 생산성이 바로 높아지지 않는 현상' },
              { term: '기술 가치평가', meaning: '기술이나 특허가 경제적으로 얼마나 가치 있는지 평가' },
            ],
            question: 'IT에 투자한 만큼 실제 효과가 있는가?',
            example: '예를 들어 ERP에 1억 원을 투자했다면 업무시간 단축, 인건비 절감, 오류 감소 등의 효과를 측정합니다.',
          },
          {
            type: 'area',
            title: '③ 기획·거버넌스·규제 — IT를 계획하고 통제한다',
            lead: '회사의 전략을 IT 시스템으로 구현하기 위한 설계와 관리 체계입니다.',
            rows: [
              { term: 'ISP', meaning: '회사의 정보화 추진 계획' },
              { term: 'EA', meaning: '회사 전체 IT 구조를 설계하는 청사진' },
              { term: 'COBIT', meaning: 'IT를 통제하고 관리하는 프레임워크' },
              { term: 'ISO 38500', meaning: 'IT 거버넌스 국제 표준' },
              { term: 'ESG', meaning: '환경·사회·지배구조를 고려한 경영' },
              { term: '규제 샌드박스', meaning: '새로운 기술·서비스를 일정 조건에서 시험하도록 허용' },
            ],
            question: 'IT를 어떤 구조로 구축하고 누가 어떻게 통제할 것인가?',
            example: '예를 들어 ERP, 물류시스템, 회계시스템을 각각 따로 개발할지 통합할지 계획하는 것입니다.',
          },
          {
            type: 'area',
            title: '④ 프로세스와 업무시스템 — 실제 업무를 바꾼다',
            lead: '회사의 업무 방식을 분석하고 효율적으로 개선한 뒤 시스템으로 구현합니다.',
            rows: [
              { term: 'BPR', meaning: '업무 프로세스를 근본적으로 재설계' },
              { term: 'BPM', meaning: '업무 프로세스를 지속적으로 관리·개선' },
              { term: 'RPA', meaning: '반복적인 업무를 소프트웨어 로봇으로 자동화' },
              { term: 'ERP', meaning: '회계·인사·구매 등 전사 업무 통합' },
              { term: 'SCM', meaning: '공급망 전체의 흐름 관리' },
              { term: 'CRM', meaning: '고객 정보와 관계 관리' },
              { term: 'MES', meaning: '제조 현장 생산 관리' },
              { term: 'PLM', meaning: '제품의 기획부터 폐기까지 생명주기 관리' },
              { term: 'EAI', meaning: '서로 다른 시스템을 연계' },
              { term: 'ESB', meaning: '여러 시스템 간 통신을 중계하는 서비스 버스' },
            ],
            question: '기존 업무를 어떻게 효율적으로 바꾸고 시스템으로 연결할 것인가?',
            example: '예를 들어 물류 ERP에서 영업, 운송, 정산, 회계 데이터를 연계하는 것이 여기에 해당합니다.',
          },
          {
            type: 'area',
            title: '⑤ 운영과 연속성 — 시스템을 안정적으로 운영한다',
            lead: '시스템은 구축하는 것보다 장애 없이 계속 운영하는 것이 중요합니다.',
            rows: [
              { term: 'ITSM', meaning: 'IT 서비스를 체계적으로 관리' },
              { term: 'ITIL', meaning: 'IT 서비스 관리 모범 실무 지침' },
              { term: 'SLA', meaning: '서비스 제공 수준에 대한 약속' },
              { term: 'BIA', meaning: '업무 중단 시 영향 분석' },
              { term: 'BCP', meaning: '업무가 중단되어도 사업을 지속하는 계획' },
              { term: 'DR', meaning: '재해 발생 시 IT 시스템 복구' },
              { term: 'RTO', meaning: '시스템을 복구해야 하는 목표 시간' },
              { term: 'RPO', meaning: '복구 시 허용 가능한 데이터 손실 시점' },
              { term: 'MTBF', meaning: '평균 고장 간격' },
            ],
            question: '장애가 발생해도 업무를 계속할 수 있는가?',
            example: '예를 들어 서버가 고장 나더라도 백업 서버로 전환해 물류 업무를 지속하는 것입니다.',
          },
          {
            type: 'area',
            title: '⑥ 조달과 제안 — 외부 업체에 개발을 맡긴다',
            lead: '회사가 직접 개발하지 않고 외부 업체에 시스템 구축을 맡길 때 필요한 내용입니다.',
            rows: [
              { term: 'RFI', meaning: '업체에 정보 요청' },
              { term: 'RFP', meaning: '업체에 제안 요청' },
              { term: '제안서', meaning: '업체가 제출하는 구축 계획' },
              { term: 'FP', meaning: '기능 규모를 기준으로 개발 규모 산정' },
              { term: 'LOC', meaning: '소스코드 줄 수를 기준으로 규모 산정' },
              { term: 'SW 대가 산정', meaning: '소프트웨어 개발 비용 계산' },
            ],
            question: '누구에게 맡길 것이며 비용과 기간은 얼마나 필요한가?',
            example: '예를 들어 물류 ERP 신규 구축을 위해 여러 업체에 RFP를 배포하고 제안서를 평가하는 과정입니다.',
          },
          {
            type: 'area',
            title: '⑦ 거래·플랫폼·혁신 — 새로운 사업 모델을 만든다',
            lead: 'IT를 활용해 기존 사업 방식을 바꾸고 새로운 수익 구조를 만듭니다.',
            rows: [
              { term: '핀테크', meaning: 'IT와 금융의 결합' },
              { term: '인슈어테크', meaning: 'IT와 보험의 결합' },
              { term: '전자상거래', meaning: '인터넷을 통한 상품·서비스 거래' },
              { term: '공유경제', meaning: '자원을 여러 사람이 공동 활용' },
              { term: '구독경제', meaning: '정기 결제로 서비스를 이용' },
              { term: '플랫폼', meaning: '공급자와 수요자를 연결하는 구조' },
              { term: 'DX', meaning: '디지털 기술로 사업과 조직을 혁신' },
            ],
            question: '디지털 기술로 새로운 수익과 사업 기회를 만들 수 있는가?',
            example: '예를 들어 화주와 운송사를 연결하는 디지털 운송 플랫폼을 구축하는 것입니다.',
          },
          {
            type: 'area',
            title: '⑧ 고객과 여론 — 고객 중심으로 혁신한다',
            lead: '기술이나 시스템 자체보다 고객이 어떤 경험을 하는지에 집중합니다.',
            rows: [
              { term: 'CX', meaning: '고객이 기업과 만나는 전체 경험' },
              { term: 'CRM', meaning: '고객 관계와 정보 관리' },
              { term: 'SNS 분석', meaning: '소셜미디어에서 고객 의견 분석' },
              { term: '다크패턴', meaning: '사용자를 의도와 다르게 유도하는 기만적 UI' },
              { term: '개방형 혁신', meaning: '외부 기술·아이디어를 활용한 혁신' },
              { term: '크라우드소싱', meaning: '대중에게 아이디어나 문제 해결을 맡김' },
              { term: '리빙랩', meaning: '실제 생활 현장에서 사용자와 함께 문제 해결' },
            ],
            question: '고객이 원하는 서비스를 어떻게 만들 것인가?',
            example: '예를 들어 화주가 물류 ERP에서 실시간 배송 현황을 직접 조회할 수 있도록 만드는 것입니다.',
          },
          { type: 'h', text: '3. 시험 공부 시 반드시 구분해야 할 관계' },
          {
            type: 'p',
            text: '비슷한 용어끼리 비교해서 이해하면 기억하기 쉽습니다.',
          },
          {
            type: 'compare',
            rows: [
              {
                pair: 'SWOT vs 5 Forces',
                diff: '내부·외부 종합 분석 vs 산업 경쟁 분석',
                note: '둘 다 환경 분석. SWOT는 자사 중심, 5Forces는 산업 구조',
              },
              {
                pair: 'BCG vs STP',
                diff: '사업 포트폴리오 분석 vs 시장 세분화·목표·포지셔닝',
                note: 'BCG는 무엇을 키울지, STP는 누구에게 어떻게 팔지',
              },
              {
                pair: 'KPI vs BSC vs OKR',
                diff: '성과지표 vs 균형성과관리 vs 목표·핵심결과',
                note: '측정 틀 차이. KPI=지표, BSC=균형 관점, OKR=목표·결과',
              },
              {
                pair: 'ISP vs EA',
                diff: '정보화 추진 계획 vs IT 구조 설계',
                note: 'ISP는 과제·로드맵, EA는 업무·데이터·기술 구조',
              },
              {
                pair: 'BPR vs BPM vs RPA',
                diff: '업무 재설계 vs 업무 관리·개선 vs 자동화',
                note: '깊이 차이. 재설계→관리·개선→로봇 자동화',
              },
              {
                pair: 'ERP vs SCM vs CRM',
                diff: '전사 자원 vs 공급망 vs 고객 관계',
                note: '대상 차이. 안(자원)·옆(공급)·앞(고객)',
              },
              {
                pair: 'EAI vs ESB',
                diff: '시스템 연계 방식 vs 연계 통합 인프라',
                note: 'EAI는 연결 방식, ESB는 그 연결을 태우는 버스',
              },
              {
                pair: 'BCP vs DR',
                diff: '업무 연속성 계획 vs IT 재해복구',
                note: 'BCP는 업무 지속, DR은 IT·데이터 복구',
              },
              {
                pair: 'RTO vs RPO',
                diff: '복구 시간 목표 vs 데이터 복구 시점',
                note: 'RTO=언제까지 살릴지, RPO=얼마나 잃어도 되는지',
              },
              {
                pair: 'RFI vs RFP',
                diff: '정보 요청 vs 제안 요청',
                note: '단계 차이. 먼저 묻고(RFI), 다음 제안 받음(RFP)',
              },
              {
                pair: 'FP vs LOC',
                diff: '기능 규모 측정 vs 코드 규모 측정',
                note: '규모 잣대. FP=사용자 기능, LOC=코드 줄',
              },
              {
                pair: 'DX vs CX',
                diff: '디지털 기반 기업 혁신 vs 고객 경험',
                note: 'DX는 조직·사업 전환, CX는 고객 체감',
              },
            ],
          },
          { type: 'h', text: '4. 최종적으로 머릿속에 넣어야 할 구조' },
          {
            type: 'p',
            text: '경영전략은 개별 용어를 따로 외우는 과목이 아닙니다. 다음 순서로 기억하세요.',
          },
          {
            type: 'questions',
            items: [
              { num: '1', title: '전략 틀', q: '어디서 어떻게 경쟁할 것인가?' },
              { num: '2', title: '성과와 투자', q: '무엇을 측정하고 얼마나 투자할 것인가?' },
              { num: '3', title: '기획·거버넌스', q: 'IT를 어떻게 계획하고 통제할 것인가?' },
              { num: '4', title: '프로세스·업무시스템', q: '업무를 어떻게 개선하고 시스템화할 것인가?' },
              { num: '5', title: '운영·연속성', q: '시스템을 어떻게 안정적으로 운영할 것인가?' },
              { num: '6', title: '조달·제안', q: '누구에게 맡기고 비용을 어떻게 산정할 것인가?' },
              { num: '7', title: '거래·플랫폼·혁신', q: 'IT로 어떻게 새로운 사업을 만들 것인가?' },
              { num: '8', title: '고객·여론', q: '고객에게 어떤 가치를 제공할 것인가?' },
            ],
          },
          { type: 'h', text: '공부 방법' },
          {
            type: 'ol',
            items: [
              '먼저 위 8가지 질문을 순서대로 이해합니다.',
              '각 영역의 대표 용어 3~5개를 암기합니다.',
              '비슷한 개념의 차이를 비교합니다.',
              '마지막으로 물류 ERP 같은 실제 사례에 대입합니다.',
            ],
          },
        ],
      },
    ],
  },
  project: {
    title: '프로젝트관리 로드맵',
    lead: '끝나는 일을 착수에서 종료까지 보내고, 범위·일정·원가 삼각형 위에서 지식영역을 흐름으로 이해한다.',
    sheets: [
      {
        title: '1장. 프로세스 흐름',
        summary: '한 번은 착수, 기준선은 계획, 일은 실행, 차이는 감시, 산출물은 종료.',
        stages: [
          { step: '1', title: '착수', items: ['프로젝트 관리', '프로그램 관리', '포트폴리오 관리', 'Stakeholder Management', 'PMO', '조직유형(3가지)'] },
          { step: '2', title: '계획', items: ['Scope Management', 'WBS', 'Schedule Management(일정)', 'CPM', '원가관리(Cost Management)', '품질관리'] },
          { step: '3', title: '실행', items: ['Resource Management', 'Communication Management', 'Procurement Management', 'Tuckman Ladder Model', '원격지 개발(가상팀)'] },
          { step: '4', title: '감시', items: ['EVA(원가 통제 프로세스)', 'Risk Management', '프로젝트 일정단축기법', 'Resource Leveling 기법', 'CCM(Critical Chain M.)'] },
          { step: '5', title: '마무리', items: ['프로젝트 통합관리', 'SW 형상관리(기준선)', '버전관리(기준선)', 'Git', '프로세스와 지식영역', 'ISO 21500'] },
        ],
        footer: '프로젝트관리(사업관리) 6/7판은 프로세스와 원칙, ISO 21500은 같은 지도를 주제 그룹으로 본다. 조정은 영역별 계획이 어긋나지 않게 맞추는 자리다.',
      },
      {
        title: '2장. 같이 움직이는 축',
        summary: '범위·일정·원가는 한 삼각형이고, 통합관리가 세 기준선을 묶는다.',
        groups: [
          { title: '삼각형', tone: 'amber', items: ['Scope Management', 'WBS', 'Schedule Management(일정)', 'CPM', 'CCM(Critical Chain M.)', '원가관리(Cost Management)', 'EVA(원가 통제 프로세스)'] },
          { title: '사람과 품질', tone: 'blue', items: ['품질관리', 'SW 형상관리(기준선)', 'Git', 'GitHub', 'Resource Management', 'Tuckman Ladder Model', 'Communication Management'] },
          { title: '밖과 위험', tone: 'rose', items: ['Risk Management', 'Procurement Management', 'Stakeholder Management', 'PMO', '조정'] },
          { title: '통합', tone: 'green', items: ['프로젝트 통합관리', '프로젝트관리(사업관리) 6/7판', 'ISO 21500', '프로세스와 지식영역'] },
        ],
      },
    ],
  },
  software: {
    title: '소프트웨어 공학 로드맵',
    lead: '어떤 순서로 만들지 고르고, 분석·설계·구현·테스트·운영을 흐름으로 이해한다.',
    sheets: [
      {
        title: '1장. 만드는 방법의 지도',
        summary: '왼쪽은 공정 모델, 가운데는 방법론, 오른쪽은 운영과 맞닿는 주제.',
        groups: [
          { title: 'SDLC', tone: 'amber', items: ['폭포수 모델', '프로토타이핑 모델', 'Spiral 모델', '증분형 개발 모델', '반복적 개발 모델', 'RAD'] },
          { title: '개발방법론', tone: 'blue', items: ['구조적 개발방법론', '정보공학(IE) 방법론', '객체지향 개발방법론', 'CBD', 'Agile', 'XP', 'SCRUM', 'Product Line'] },
          { title: '구조', tone: 'green', items: ['UML', 'SOA', 'MSA', 'DDD(Domain Driven Design)', '모듈화(Modularity)', 'Monolithic', 'Service Mesh'] },
          { title: '운영·융합', tone: 'rose', items: ['ITIL', '데브옵스', 'CI', 'CD', 'DevSecOps', 'SBOM', '노코드'] },
        ],
        footer: '제품품질 ISO/IEC 25010 · 프로세스 CMMI, SPICE · 품질경영 Six Sigma. 데브옵스와 ITIL은 나온 뒤를 계속 잇는다.',
      },
      {
        title: '2장. 사업에서 릴리즈까지',
        summary: '사오기와 만들기가 갈리고, 개발은 다섯 칸, 그 다음이 운영과 유지보수.',
        barLabel: '수명',
        bar: ['Procurement', 'SD(SI)', 'OP', 'MA'],
        stages: [
          { step: '1', title: '분석', items: ['SRS', '비기능 요구사항', '요구사항추적표', '추적성'] },
          { step: '2', title: '설계', items: ['UML', 'DDD(Domain Driven Design)', '모듈화(Modularity)', 'MSA', 'SOA'] },
          { step: '3', title: '코딩', items: ['CI', 'CD', '데브옵스(DevOps)', '기술부채(Technical Debt)', 'SBOM'] },
          { step: '4', title: '테스트', items: ['V-Diagram', 'Black Box 테스트 기법(명세)', 'White Box 테스트 기법(구조)', '회귀 테스트(Regression Test)', 'BMT(성능 평가 시험)'] },
          { step: '5', title: '릴리즈', items: ['SW 유지보수', 'Function Point(기능점수)', 'ISO/IEC 25010', 'CMMI', 'SPICE'] },
        ],
        callout: '조달 옆에는 상용 소프트웨어 직접구매, SW 분할 발주 중, 소프트웨어사업 영향평가. 운영 옆에는 데브옵스와 유지보수.',
      },
    ],
  },
  'digital-service': {
    title: '디지털서비스 로드맵',
    lead: '화면에서 API·클라우드를 거쳐 현실 도메인과 신뢰 장부까지, 서비스가 두꺼워지는 흐름으로 이해한다.',
    sheets: [
      {
        title: '1장. 서비스가 두꺼워지는 순서',
        summary: '화면, 부르는 문, 빌리는 자원, 현실에 붙는 도메인, 신뢰를 남기는 장부.',
        stages: [
          { step: '1', title: '접점', items: ['UX', 'UI', '웹 접근성', '반응형 웹', 'HTML5', 'AJAX'] },
          { step: '2', title: '연결', items: ['REST', 'API', 'Open API', 'SOAP', 'Mashup', 'Ontology'] },
          { step: '3', title: '클라우드', items: ['Public Cloud', 'Private Cloud', 'Hybrid Cloud', '도커', '쿠버네티스', 'XaaS'] },
          { step: '4', title: '현실', items: ['스마트시티', '스마트카', 'UAM', 'Healthcare', '스마트공장', 'CPS'] },
          { step: '5', title: '신뢰', items: ['블록체인', 'NFT', 'DID', 'CBDC', 'Metaverse 윤리', 'Agentic AI'] },
        ],
      },
      {
        title: '2장. 어디에 붙는가',
        summary: '같은 연결이라도 집, 도시, 차, 병원, 공장에서 이름이 달라진다.',
        groups: [
          { title: '공간·도시', tone: 'blue', items: ['스마트 홈', 'u-City', '스마트시티', 'ITS', 'C-ITS', 'GIS'] },
          { title: '이동', tone: 'amber', items: ['스마트카', 'ADAS', 'V2X', 'AUTOSAR', 'UAM', 'Telematics'] },
          { title: '건강', tone: 'green', items: ['EMR', 'HIS', 'PACS', 'PHR', 'u-Health', 'HL7'] },
          { title: '제조·에너지', tone: 'slate', items: ['스마트공장', '인더스트리 4.0', 'SCADA', 'AMI', 'ESS', '디지털 트윈'] },
        ],
      },
    ],
  },
  'digital-network': {
    title: '디지털네트워크 로드맵',
    lead: '층을 나누고 주소로 길을 잡은 뒤, 무선·사물·소프트웨어 정의 망까지 흐름으로 이해한다.',
    sheets: [
      {
        title: '1장. 층으로 보기',
        summary: '아래층은 이웃과 비트, 가운데는 길, 위는 응용. TCP/IP는 이 일곱 층을 네 층으로 접은 것이다.',
        stages: [
          { step: '1', title: '링크', items: ['L2', 'Ethernet', 'MAC 주소', 'CSMA/CD', 'CSMA/CA', '스위치'] },
          { step: '2', title: '네트워크', items: ['L3', 'IPv4', 'IPv6', 'CIDR', '정적 라우팅', '동적 라우팅'] },
          { step: '3', title: '전송', items: ['L4', 'TCP 흐름제어', 'TCP 혼잡제어', 'TCP 오류제어', 'SCTP', '포트번호'] },
          { step: '4', title: '품질·이름', items: ['QoS', 'DiffServ', 'IntServ', 'Traffic Shaping', 'DNS', 'CDN'] },
          { step: '5', title: '응용', items: ['HTTP/2', 'HTTP/3', 'MQTT', 'CoAP', '전자메일', 'VoIP'] },
        ],
      },
      {
        title: '2장. 공기와 프로그램으로 바꾼 길',
        summary: '유선 층 옆에, 무선·이동·사물과 길을 소프트웨어로 여는 축이 있다.',
        groups: [
          { title: '무선·이동', tone: 'blue', items: ['WLAN', 'Wi-Fi 6', 'Wi-Fi 7', 'LTE', '5G', 'NR', 'FDD', 'TDD'] },
          { title: '사물', tone: 'green', items: ['IoT', 'MQTT', 'CoAP', 'NB-IoT', 'LoRa', 'Matter', 'LwM2M'] },
          { title: '차량·오류', tone: 'amber', items: ['V2V', 'C-V2X', 'WAVE', 'FEC', 'ARQ', 'CRC', 'Hamming code'] },
          { title: '소프트웨어 정의', tone: 'rose', items: ['SDN', 'OpenFlow', 'NFV', 'SD-WAN', 'ORAN', 'NaaS'] },
        ],
        footer: '오류는 수신이 고치거나(FEC) 다시 부탁한다(BEC, ARQ). 주소는 Subnetting으로 나누고 Supernetting, CIDR로 묶는다.',
      },
    ],
  },
  'digital-security': {
    title: '디지털시큐리티 로드맵',
    lead: '암호·신원·경계·대응·관리체계를 보호의 순서 흐름으로 이해한다.',
    sheets: [
      {
        title: '1장. 보호의 순서',
        summary: '암호는 기밀, 서명은 출처, 접근통제는 문, 관제는 지켜보기, 관리체계는 조직의 약속.',
        stages: [
          { step: '1', title: '암호', items: ['DES', 'AES', 'SEED', 'RSA', 'ECC', '디피헬만', '해시'] },
          { step: '2', title: '신원', items: ['전자 서명', '인증서', 'PKI', 'SSO', 'FIDO 2.0', 'Oauth'] },
          { step: '3', title: '경계', items: ['Firewall', 'DMZ', 'VPN', 'IPSec', 'WAF', '망분리'] },
          { step: '4', title: '대응', items: ['IDS', 'IPS', 'SIEM', 'SOAR', 'DLP', '취약점'] },
          { step: '5', title: '체계', items: ['ISMS-P', 'ISO 27001', 'CC', '제로 트러스트', 'PbD', 'GDPR'] },
        ],
      },
      {
        title: '2장. 어디를 지키는가',
        summary: '같은 원칙이 웹, 개인정보, 제어망, 나중 암호에서 이름이 달라진다.',
        groups: [
          { title: '웹·앱', tone: 'amber', items: ['OWASP Top 10', 'Secure Coding', 'XSS', 'CSRF', 'SQL-Injection', 'Web Shell'] },
          { title: '개인정보', tone: 'blue', items: ['개인정보보호법', '가명처리', '익명처리', 'PbD', '데이터 3법', 'Mydata'] },
          { title: '기반·단말', tone: 'green', items: ['ICS', 'Stuxnet', 'IoT', 'TEE', 'VDI', 'End Point 보안'] },
          { title: '이후의 암호', tone: 'rose', items: ['양자암호화', 'PQC', "Shor's algorithm", '동형암호화', 'Zero knowledge proof'] },
        ],
        footer: '모델로 보면 BLP는 기밀, BIBA와 Clark-Wilson은 무결. 오용탐지는 시그니처, 이상탐지는 벗어남.',
      },
    ],
  },
  'data-analysis': {
    title: '데이터분석 로드맵',
    lead: '모델·거래·확장·분석·거버넌스를 장부가 믿기까지의 흐름으로 이해한다.',
    sheets: [
      {
        title: '1장. 장부가 믿기까지의 순서',
        summary: '모델이 먼저이고, 트랜잭션이 그 줄을 지키고, 저장이 커진 뒤를 분석과 거버넌스가 받는다.',
        stages: [
          { step: '1', title: '모델', items: ['개논물', '외개내', 'ER 모델', '엔티티', '식별관계', 'CRUD Matrix'] },
          { step: '2', title: '정규화', items: ['함수 종속', '1차 정규화', '2차 정규화', '3차 정규화', 'BCNF', '반정규화'] },
          { step: '3', title: '거래', items: ['ACID', 'Lock', '2PL', 'MVCC', 'Isolation Level', 'ARIES'] },
          { step: '4', title: '확장', items: ['Index', '샤딩', 'Replication', 'NoSQL', 'CAP Theorem', 'PACELC'] },
          { step: '5', title: '활용', items: ['OLTP', 'OLAP', 'Data Mining', 'Data Governance', '메타데이터', '데이터 품질'] },
        ],
      },
      {
        title: '2장. 모아서 보는 축',
        summary: '운영 장부와 분석 장부는 다르고, 빅데이터는 쌓는 구조가 따로 있다.',
        groups: [
          { title: '운영과 분석', tone: 'amber', items: ['OLTP', '로우 기반 DBMS', 'OLAP', '칼럼 기반 DBMS', 'Star Schema', 'Snowflake Schema'] },
          { title: '빅데이터', tone: 'blue', items: ['3V', 'HDFS', 'Hadoop', 'Apache Spark', 'Storm', '카프카', 'Data Lake'] },
          { title: '학습 모델', tone: 'green', items: ['Apriori', 'K-평균', 'Bagging', 'Boosting', 'Random Forest', 'Lambda', 'Kappa'] },
          { title: '맡김', tone: 'slate', items: ['DA', 'DBA', '데이터 표준화', 'MDM', 'CKAN', '데이터 산업법'] },
        ],
        callout: '동시성이 없으면 갱신 손실, 더티 리드, 모순, 연쇄 복귀(갱현모연)가 난다. 회복은 로그와 체크포인트, ARIES는 분석 다음 REDO, 그다음 UNDO.',
      },
    ],
  },
  ai: {
    title: '인공지능 로드맵',
    lead: '학습·모델·평가·서비스를 모델이 서비스가 되는 흐름으로 이해한다.',
    sheets: [
      {
        title: '1장. 모델이 서비스가 되는 순서',
        summary: '데이터와 학습이 앞이고, 평가를 통과한 모델만 언어 서비스와 운영으로 간다.',
        stages: [
          { step: '1', title: '학습', items: ['감독학습', '무감독학습', '강화학습', '자기지도학습', '데이터 레이블링'] },
          { step: '2', title: '모델', items: ['Perceptron', 'CNN', 'RNN', 'LSTM', 'GRU', '트랜스포머', 'GAN'] },
          { step: '3', title: '맞추기', items: ['손실 함수', '경사하강법', 'SGD', '드롭아웃', '과적합', 'Underfitting'] },
          { step: '4', title: '평가', items: ['정밀도', '재현율', 'F1 Score', 'ROC', '벤치마크 데이터셋'] },
          { step: '5', title: '서비스', items: ['LLM', 'RAG', 'Prompt Engineering', 'MLOps', 'AI 윤리', 'CAT'] },
        ],
      },
      {
        title: '2장. 질문별로 고르는 모델',
        summary: '분류·군집·생성·순서는 다른 도구다. 큰 언어모델은 그 위에 검색과 운영이 붙는다.',
        groups: [
          { title: '나누고 묶기', tone: 'amber', items: ['SVM', 'KNN', 'Clustering', 'DBSCAN', 'PCA', '차원 축소'] },
          { title: '순서와 생성', tone: 'blue', items: ['RNN', 'LSTM', '어텐션', '오토인코더', 'GAN', 'DCGAN'] },
          { title: '언어', tone: 'green', items: ['PLM', 'LLM', 'sLLM', 'RAG', 'MoE', 'TEXT2SQL', 'MCP'] },
          { title: '책임', tone: 'rose', items: ['AI 기본법', 'AI Act', '인공지능 신뢰성', '딥페이크', '연합학습', 'AI Goverance'] },
        ],
      },
    ],
  },
  'ca-system': {
    title: 'CA·시스템 로드맵',
    lead: '구조·제어·메모리·저장·병렬을 계산이 돌아가는 흐름으로 이해한다.',
    sheets: [
      {
        title: '1장. 계산이 돌아가는 순서',
        summary: '구조가 명령을 가져오고, 메모리가 속도를 나누고, 병렬은 그 일을 여러 손에 맡긴다.',
        stages: [
          { step: '1', title: '구조', items: ['Von Neumann', '하바드 아키텍처', 'CPU', '명령어', '인출', '실행'] },
          { step: '2', title: '제어', items: ['고정배선', '마이크로 프로그래밍', 'Pipeline', 'Pipeline 해저드', 'CISC', 'RISC'] },
          { step: '3', title: '메모리', items: ['Cache Memory', 'MESI', '주기억장치', 'DDR', '가상기억장치', 'HBM'] },
          { step: '4', title: '저장', items: ['SSD', 'SLC', 'TLC', 'RAID', 'DAS', 'NAS', 'SAN'] },
          { step: '5', title: '병렬', items: ['Flynn', 'SMP', 'GPU', 'CUDA', 'Clustering', 'HA'] },
        ],
      },
      {
        title: '2장. 법칙과 한계',
        summary: '사람을 늘려도 순서가 남으면 암달의 상한이고, 문제 크기를 같이 키우면 구스타프슨이다.',
        groups: [
          { title: '성능 법칙', tone: 'amber', items: ['무어의 법칙', '암달의 법칙', '구스타프슨의 법칙', '멧칼프 법칙', '리드의 법칙'] },
          { title: '메모리 소자', tone: 'blue', items: ['SDRAM', 'DDR', 'DDR2', 'MRAM', 'FeRAM', 'PIM', 'CXL'] },
          { title: '가용', tone: 'green', items: ['RAID', 'HA', 'Clustering', '결함허용 컴퓨터', 'DMA'] },
          { title: '소프트웨어 뼈대', tone: 'slate', items: ['Spring Framework', 'DI', 'IoC', '전자정부프레임워크', 'Android Architecture', 'JVM(GC)'] },
        ],
      },
    ],
  },
  algorithm: {
    title: '알고리즘 로드맵',
    lead: '복잡도·정렬·그래프·압축을 문제를 푸는 흐름으로 이해한다.',
    sheets: [
      {
        title: '1장. 문제를 푸는 순서',
        summary: '복잡도로 비교하고, 정렬과 탐색을 고른 뒤, 그래프와 압축은 별도 질문이다.',
        stages: [
          { step: '1', title: '평가', items: ['알고리즘', 'O-Notation', '분할 정복', '탐욕법', '동적계획법', '백트래킹'] },
          { step: '2', title: '정렬', items: ['Bubble Sort', 'Selection Sort', 'Insertion Sort', 'Shell Sort', 'Quick sort'] },
          { step: '3', title: '그래프 길', items: ['Depth First Search', 'Breadth First Search', 'Dijkstra', 'Bellman-Ford', 'A* 알고리즘'] },
          { step: '4', title: '그물', items: ['최소 신장 트리', 'Prim', 'Kruskal', 'Floyd-Warshall'] },
          { step: '5', title: '표현', items: ['Huffman Coding', 'RLE', 'H.264', 'HEVC', '해시 충돌 해결방안'] },
        ],
        footer: 'Floyd-Warshall은 모든 쌍, 시간 O(n³). 버블 정렬의 최악은 O(n²). 대기행렬은 L=λW.',
      },
    ],
  },
  os: {
    title: '운영체제 로드맵',
    lead: '스케줄·동기화·메모리·디스크를 자원을 나누는 흐름으로 이해한다.',
    sheets: [
      {
        title: '1장. 자원을 나누는 순서',
        summary: '부팅 뒤 프로세스가 생기고, 스케줄과 동기화가 실행을 지키고, 메모리와 디스크가 자리를 준다.',
        stages: [
          { step: '1', title: '시작', items: ['부트로더', '부트스트래핑', '커널', '시스템 호출', '인터럽트', 'PCB'] },
          { step: '2', title: '스케줄', items: ['FCFS', 'SJF', 'Round Robin', '선점', '비선점', 'HRN'] },
          { step: '3', title: '동기화', items: ['임계영역', 'Semaphore', '모니터', 'Deadlock', '은행가 알고리즘', '우선순위 역전'] },
          { step: '4', title: '메모리', items: ['Locality', 'Working-Set) 모델', 'Thrashing', 'PFF(Page Fault Frequency)'] },
          { step: '5', title: '디스크', items: ['스캔(scan)', 'Look', 'C-SCAN', 'SSTF', 'Inode', '파일접근제어'] },
        ],
      },
      {
        title: '2장. 시간과 입출력',
        summary: '범용 스케줄 옆에, 마감이 있는 실시간과 기다림이 다른 입출력이 있다.',
        groups: [
          { title: '실시간', tone: 'amber', items: ['RM', 'Rate Monotonic', 'EDF', 'Earliest Deadline First', 'RTOS', 'Embedded OS'] },
          { title: '교착', tone: 'rose', items: ['상호배제', '점유 대기', '비선점', '환형 대기', 'Wait-die', 'Wound-wait'] },
          { title: '디스크 헤드', tone: 'blue', items: ['스캔(scan)', 'Look', 'C-SCAN', 'C-Look', 'N-step SCAN', 'SSTF', 'SLTF'] },
          { title: '입출력', tone: 'green', items: ['Synchronous blocking I/O', 'Asynchronous non-blocking I/O', 'DMA', 'IPC', 'Thread'] },
        ],
        callout: 'RM 이용률 상한은 작업 수가 커질 때 ln2≈0.69. SCAN은 끝까지, LOOK은 마지막 요청까지만.',
      },
    ],
  },
  'data-structure': {
    title: '자료구조 로드맵',
    lead: '선형·트리·공간 색인을 담는 모양의 흐름으로 이해한다.',
    sheets: [
      {
        title: '1장. 담는 모양',
        summary: '선형은 순서, 트리는 갈래, 공간 색인은 범위. 힙은 맨 위만 보면 다음 일이 나온다.',
        stages: [
          { step: '1', title: '선형', items: ['배열', 'Linked List', 'Stack', 'Queue', 'MLL'] },
          { step: '2', title: '트리', items: ['Binary Tree', 'Binary Search Tree', 'AVL Tree', 'Heap'] },
          { step: '3', title: '디스크 트리', items: ['B-Tree', 'B+ Tree', 'B* Tree', 'T-Tree'] },
          { step: '4', title: '공간', items: ['R-Tree', 'R* Tree', 'R+ Tree', 'Hilbert R-Tree'] },
          { step: '5', title: '수식', items: ['중위표기법', '후위표기법', '순회 방법', 'Priority Queue'] },
        ],
        footer: '배열은 번호로 바로 열고, 리스트는 다음 칸을 가리킨다. BST는 왼쪽이 작고 오른쪽이 크다. B+ 트리는 데이터를 리프에 모아 범위를 잇는다.',
      },
    ],
  },
  story: {
    title: '한 이야기로 · 스키밍',
    lead: '열두 목차의 키워드를 같은 성향끼리 모아 빠르게 훑는다. 익숙해지는 것이 목적이다.',
    sheets: [
      {
        title: '1장. 스키밍 호흡',
        summary: '방향을 정하고, 일을 끝내고, 서비스로 닿고, 망으로 잇고, 지키고, 데이터와 AI로 보고, 기계·알고리즘·OS·자료구조로 담는다.',
        stages: [
          { step: '1', title: '방향', items: ['경영전략', 'RTE', 'BSC', 'ISP'] },
          { step: '2', title: '실행', items: ['프로젝트', 'WBS', '소프트웨어', 'SDLC'] },
          { step: '3', title: '전달', items: ['디지털서비스', 'API', '네트워크', 'TCP/IP'] },
          { step: '4', title: '보호', items: ['시큐리티', 'AES', '인증', 'ISMS-P'] },
          { step: '5', title: '판단', items: ['데이터', 'AI', '정밀도', 'RAG'] },
          { step: '6', title: '기계', items: ['시스템', '알고리즘', '운영체제', '자료구조'] },
        ],
        groups: [
          { title: '정한다', tone: 'amber', items: ['1 경영전략', '2 프로젝트관리'] },
          { title: '만든다', tone: 'blue', items: ['3 소프트웨어', '4 디지털서비스'] },
          { title: '잇고 지킨다', tone: 'green', items: ['5 네트워크', '6 시큐리티', '7 데이터'] },
          { title: '계산하고 담는다', tone: 'slate', items: ['8 인공지능', '9 시스템', '10 알고리즘', '11 운영체제', '12 자료구조'] },
        ],
        footer: '실제 스키밍 목록은 이 목차 화면에서 같은 성향끼리 묶어 보여 준다. 중복 없이 전 키워드를 훑는다.',
      },
    ],
  },
};

/** 2장에 ‘읽는 순서’를 붙이거나 기존 2장을 교체한다. */
function withReadingOrders(data: Record<string, ChapterRoadmapData>) {
  for (const [slug, sheet] of Object.entries(readingOrderSheets)) {
    const chapter = data[slug];
    if (!chapter) continue;
    const index = chapter.sheets.findIndex((item) => item.title.startsWith('2장'));
    if (index >= 0) chapter.sheets[index] = sheet;
    else chapter.sheets.push(sheet);
  }
  return data;
}

export const chapterRoadmaps = withReadingOrders(chapterRoadmapsBase);
