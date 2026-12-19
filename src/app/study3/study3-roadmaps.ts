import type { ChapterRoadmapData } from './chapter-roadmaps';

/** 학습 3 로드맵: 한 장 구성, 키워드마다 짧은 설명. */
export const study3Roadmaps: Record<string, ChapterRoadmapData> = {
  strategy: {
    title: '경영전략',
    lead: '조직의 방향을 정하고, 성과·IT 기획·운영·조달·혁신을 통해 사업과 고객 가치를 만드는 영역.',
    sheets: [
      {
        title: '구성',
        summary: '① 방향 → ② 성과·투자 → ③ IT 기획·통제 → ④ 업무·시스템 → ⑤ 운영·연속성 → ⑥ 조달 → ⑦ 사업 혁신 → ⑧ 고객 가치',
        groups: [
          { title: '① 방향', lead: '조직이 어디로 갈지 정하고, 환경과 경쟁을 읽는 단계', tone: 'amber', items: ['MECE', 'SWOT', '5Forces', 'BCG', 'STP', '캐즘', '린 스타트업'] },
          { title: '② 성과·투자', lead: '목표 달성 수준을 재고, 투자 대비 효과를 판단하는 단계', tone: 'blue', items: ['KPI', 'BSC', 'OKR', 'ROI', '생산성 역설', '기술 가치평가'] },
          { title: '③ IT 기획·통제', lead: 'IT 방향을 계획하고, 조직이 IT를 제대로 쓰도록 다스리는 단계', tone: 'green', items: ['ISP', 'ISMP', 'EA', 'COBIT', 'ISO/IEC 38500', '규제 샌드박스'] },
          { title: '④ 업무·시스템', lead: '일하는 방식을 고치고, 핵심 업무를 시스템으로 잇는 단계', tone: 'slate', items: ['BPR', 'BPM', 'RPA', 'ERP', 'SCM', 'CRM', 'MES', 'EAI', 'ESB'] },
          { title: '⑤ 운영·연속성', lead: 'IT를 서비스로 운영하고, 장애·재해에도 업무를 잇는 단계', tone: 'rose', items: ['ITSM', 'ITIL', 'SLA', 'BIA', 'BCP', 'DR', 'RTO', 'RPO', 'HA'] },
          { title: '⑥ 조달', lead: '무엇을 살지 묻고, 제안·규모·대가를 정하는 단계', tone: 'amber', items: ['RFI', 'RFP', 'Proposal', 'FP', 'LOC'] },
          { title: '⑦ 사업 혁신', lead: '디지털로 사업 모델과 거래 방식을 바꾸는 단계', tone: 'blue', items: ['DX', '플랫폼', '핀테크', '전자상거래', '구독경제', '공유경제'] },
          { title: '⑧ 고객 가치', lead: '고객 경험을 읽고, 바깥의 아이디어로 가치를 넓히는 단계', tone: 'green', items: ['CX', 'SNS 분석', '다크패턴', '개방형 혁신', '크라우드소싱', '리빙랩'] },
        ],
      },
    ],
  },
  project: {
    title: '프로젝트관리',
    lead: '착수부터 종료까지 범위·일정·원가·품질과 사람·위험을 계획하고 통제하는 영역.',
    sheets: [
      {
        title: '구성',
        summary: '① 착수 → ② 계획 → ③ 실행 → ④ 감시 → ⑤ 종료',
        groups: [
          { title: '① 착수', lead: '무엇을 왜 하는지 정하고, 이해관계자와 조직을 맞추는 단계', tone: 'amber', items: ['프로젝트 관리', '프로그램 관리', '포트폴리오 관리', 'Stakeholder Management', 'PMO', '조직유형(3가지)'] },
          { title: '② 계획', lead: '범위·일정·원가·품질을 쪼개 실행 가능한 계획으로 만드는 단계', tone: 'blue', items: ['Scope Management', 'WBS', 'Schedule Management(일정)', 'CPM', 'CCM(Critical Chain M.)', '원가관리(Cost Management)', '품질관리'] },
          { title: '③ 실행', lead: '사람과 소통·조달을 움직여 계획한 일을 실제로 수행하는 단계', tone: 'green', items: ['Resource Management', 'Communication Management', 'Procurement Management', 'Tuckman Ladder Model', '원격지 개발(가상팀)'] },
          { title: '④ 감시', lead: '진척·원가·위험을 보고, 어긋나면 바로 고치는 단계', tone: 'rose', items: ['EVA(원가 통제 프로세스)', 'Risk Management', '프로젝트 일정단축기법', 'Resource Leveling 기법'] },
          { title: '⑤ 종료', lead: '결과물을 확정하고, 형상·지식·교훈을 남기는 단계', tone: 'slate', items: ['프로젝트 통합관리', 'SW 형상관리(기준선)', '버전관리(기준선)', 'Git', 'GitHub', '프로세스와 지식영역', 'ISO 21500', '조정'] },
        ],
      },
    ],
  },
  software: {
    title: '소프트웨어',
    lead: '개발 방법을 고르고, 요구·설계·구현·테스트·품질로 소프트웨어를 만들고 운영하는 영역.',
    sheets: [
      {
        title: '구성',
        summary: '① 공정·방법론 → ② 요구 → ③ 설계 → ④ 구현·배포 → ⑤ 테스트 → ⑥ 품질·운영',
        groups: [
          { title: '① 공정·방법론', lead: '소프트웨어를 어떤 순서와 방식으로 개발할 것인가?', tone: 'amber', items: ['폭포수 모델', '프로토타이핑 모델', 'Spiral 모델', '증분형 개발 모델', '반복적 개발 모델', 'RAD', '구조적 개발방법론', '정보공학(IE) 방법론', '객체지향 개발방법론', 'CBD', 'Agile', 'XP', 'SCRUM', 'Product Line'] },
          { title: '② 요구', lead: '사용자가 무엇을 원하는지 파악하고 명확하게 정의하는 단계', tone: 'blue', items: ['SRS', '비기능 요구사항', '요구사항추적표', '추적성'] },
          { title: '③ 설계', lead: '요구사항을 시스템 구조와 구성요소로 구체화하는 단계', tone: 'green', items: ['UML', 'SOA', 'MSA', 'DDD(Domain Driven Design)', '모듈화(Modularity)', 'Monolithic', 'Service Mesh'] },
          { title: '④ 구현·배포', lead: '설계한 내용을 코드로 만들고 실제 서비스 환경에 적용하는 단계', tone: 'slate', items: ['CI', 'CD', '데브옵스', 'DevSecOps', '기술부채(Technical Debt)', 'SBOM', '노코드'] },
          { title: '⑤ 테스트', lead: '요구사항대로 동작하는지 오류와 결함을 검증하는 단계', tone: 'rose', items: ['V-Diagram', 'Black Box 테스트 기법(명세)', 'White Box 테스트 기법(구조)', '회귀 테스트(Regression Test)', 'BMT(성능 평가 시험)'] },
          { title: '⑥ 품질·운영', lead: '소프트웨어의 품질을 측정하고 안정적으로 유지·개선하는 단계', tone: 'amber', items: ['SW 유지보수', 'Function Point(기능점수)', 'ISO/IEC 25010', 'CMMI', 'SPICE', 'ITIL'] },
        ],
      },
    ],
  },
  'digital-service': {
    title: '디지털서비스',
    lead: '화면과 API, 클라우드를 거쳐 산업 현장 서비스와 신뢰 기술을 제공하는 영역.',
    sheets: [
      {
        title: '구성',
        summary: '① 접점 → ② 연결 → ③ 클라우드 → ④ 산업 현장 → ⑤ 신뢰',
        groups: [
          { title: '① 접점', lead: '사용자가 서비스를 만나고 조작하는 화면과 경험을 설계하는 단계', tone: 'amber', items: ['UX', 'UI', '웹 접근성', '반응형 웹', 'HTML5', 'AJAX'] },
          { title: '② 연결', lead: '시스템끼리 데이터와 기능을 주고받는 방식을 정하는 단계', tone: 'blue', items: ['REST', 'API', 'Open API', 'SOAP', 'Mashup', 'Ontology'] },
          { title: '③ 클라우드', lead: '서버를 직접 두지 않고, 필요한 만큼 빌려 서비스를 올리는 단계', tone: 'green', items: ['Public Cloud', 'Private Cloud', 'Hybrid Cloud', '도커', '쿠버네티스', 'XaaS'] },
          { title: '④ 산업 현장', lead: '도시·이동·건강·제조 현장에 디지털 서비스를 붙이는 단계', tone: 'slate', items: ['스마트 홈', 'u-City', '스마트시티', 'ITS', 'C-ITS', 'GIS', '스마트카', 'ADAS', 'V2X', 'AUTOSAR', 'UAM', 'Telematics', 'EMR', 'HIS', 'PACS', 'PHR', 'u-Health', 'HL7', 'Healthcare', '스마트공장', '인더스트리 4.0', 'SCADA', 'AMI', 'ESS', '디지털 트윈', 'CPS'] },
          { title: '⑤ 신뢰', lead: '거래와 신원을 기록하고, 새 기술의 윤리와 책임을 다루는 단계', tone: 'rose', items: ['블록체인', 'NFT', 'DID', 'CBDC', 'Metaverse 윤리', 'Agentic AI'] },
        ],
      },
    ],
  },
  'digital-network': {
    title: '디지털네트워크',
    lead: '링크·주소·전송을 바탕으로 무선·사물·소프트웨어 정의 망까지 정보를 잇는 영역.',
    sheets: [
      {
        title: '구성',
        summary: '① 링크 → ② 네트워크 → ③ 전송 → ④ 품질·이름 → ⑤ 응용 → ⑥ 무선·사물 → ⑦ 소프트웨어 정의',
        groups: [
          { title: '① 링크', lead: '같은 망 안에서 기기를 구분하고 프레임을 주고받는 단계', tone: 'amber', items: ['L2', 'Ethernet', 'MAC 주소', 'CSMA/CD', 'CSMA/CA', '스위치'] },
          { title: '② 네트워크', lead: '다른 망까지 주소를 잡고 길을 찾아 패킷을 보내는 단계', tone: 'blue', items: ['L3', 'IPv4', 'IPv6', 'CIDR', '정적 라우팅', '동적 라우팅'] },
          { title: '③ 전송', lead: '끝과 끝 사이에서 흐름·오류·혼잡을 다루는 단계', tone: 'green', items: ['L4', 'TCP 흐름제어', 'TCP 혼잡제어', 'TCP 오류제어', 'SCTP', '포트번호', 'FEC', 'ARQ', 'CRC', 'Hamming code'] },
          { title: '④ 품질·이름', lead: '트래픽 품질을 지키고, 이름과 가까운 위치로 접속을 돕는 단계', tone: 'slate', items: ['QoS', 'DiffServ', 'IntServ', 'Traffic Shaping', 'DNS', 'CDN'] },
          { title: '⑤ 응용', lead: '웹·메일·음성·사물 메시지가 실제로 오가는 단계', tone: 'rose', items: ['HTTP/2', 'HTTP/3', 'MQTT', 'CoAP', '전자메일', 'VoIP'] },
          { title: '⑥ 무선·사물', lead: '선 없이 연결하고, 이동·저전력 기기까지 망을 넓히는 단계', tone: 'blue', items: ['WLAN', 'Wi-Fi 6', 'Wi-Fi 7', 'LTE', '5G', 'NR', 'FDD', 'TDD', 'IoT', 'NB-IoT', 'LoRa', 'Matter', 'LwM2M', 'V2V', 'C-V2X', 'WAVE'] },
          { title: '⑦ 소프트웨어 정의', lead: '장비를 소프트웨어로 제어하고 기능을 가상으로 나누는 단계', tone: 'amber', items: ['SDN', 'OpenFlow', 'NFV', 'SD-WAN', 'ORAN', 'NaaS'] },
        ],
      },
    ],
  },
  'digital-security': {
    title: '디지털시큐리티',
    lead: '암호와 신원으로 확인하고, 경계를 나눈 뒤 탐지·대응하며 제도와 체계로 지키는 영역.',
    sheets: [
      {
        title: '구성',
        summary: '① 암호 → ② 신원 → ③ 경계 → ④ 대응 → ⑤ 체계 → ⑥ 적용 영역',
        groups: [
          { title: '① 암호', lead: '정보를 숨기고, 바꿔치기를 막기 위한 계산 원리를 세우는 단계', tone: 'amber', items: ['DES', 'AES', 'SEED', 'RSA', 'ECC', '디피헬만', '해시', '양자암호화', 'PQC', "Shor's algorithm", '동형암호화', 'Zero knowledge proof'] },
          { title: '② 신원', lead: '누구인지 확인하고, 권한을 증명하는 단계', tone: 'blue', items: ['전자 서명', '인증서', 'PKI', 'SSO', 'FIDO 2.0', 'Oauth'] },
          { title: '③ 경계', lead: '안과 밖을 나누고, 허용된 통신만 통과시키는 단계', tone: 'green', items: ['Firewall', 'DMZ', 'VPN', 'IPSec', 'WAF', '망분리'] },
          { title: '④ 대응', lead: '침입을 찾고, 막고, 유출을 줄이는 단계', tone: 'rose', items: ['IDS', 'IPS', 'SIEM', 'SOAR', 'DLP', '취약점'] },
          { title: '⑤ 체계', lead: '보안과 개인정보를 제도와 관리 체계로 남기는 단계', tone: 'slate', items: ['ISMS-P', 'ISO 27001', 'CC', '제로 트러스트', 'PbD', 'GDPR', '개인정보보호법', '가명처리', '익명처리', '데이터 3법', 'Mydata'] },
          { title: '⑥ 적용 영역', lead: '웹·제어·단말처럼 실제 시스템이 뚫리는 지점을 막는 단계', tone: 'amber', items: ['OWASP Top 10', 'Secure Coding', 'XSS', 'CSRF', 'SQL-Injection', 'Web Shell', 'ICS', 'Stuxnet', 'IoT', 'TEE', 'VDI', 'End Point 보안'] },
        ],
      },
    ],
  },
  'data-analysis': {
    title: '데이터분석',
    lead: '데이터를 모델링·정규화하고, 거래를 지키며, 확장·분석·빅데이터·거버넌스로 다루는 영역.',
    sheets: [
      {
        title: '구성',
        summary: '① 모델 → ② 정규화 → ③ 거래 → ④ 확장 → ⑤ 분석 → ⑥ 빅데이터 → ⑦ 거버넌스',
        groups: [
          { title: '① 모델', lead: '현실을 엔티티와 관계로 그려 데이터베이스의 뼈대를 잡는 단계', tone: 'amber', items: ['개논물', '외개내', 'ER 모델', '엔티티', '식별관계', 'CRUD Matrix'] },
          { title: '② 정규화', lead: '중복과 이상 현상을 줄이도록 테이블을 나누는 단계', tone: 'blue', items: ['함수 종속', '1차 정규화', '2차 정규화', '3차 정규화', 'BCNF', '반정규화'] },
          { title: '③ 거래', lead: '여러 작업이 겹쳐도 데이터가 깨지지 않게 지키는 단계', tone: 'green', items: ['ACID', 'Lock', '2PL', 'MVCC', 'Isolation Level', 'ARIES'] },
          { title: '④ 확장', lead: '조회를 빠르게 하고, 커진 데이터를 나누어 담는 단계', tone: 'slate', items: ['Index', '샤딩', 'Replication', 'NoSQL', 'CAP Theorem', 'PACELC'] },
          { title: '⑤ 분석', lead: '거래를 처리하는 저장과, 의사결정을 위한 조회를 가르는 단계', tone: 'rose', items: ['OLTP', '로우 기반 DBMS', 'OLAP', '칼럼 기반 DBMS', 'Star Schema', 'Snowflake Schema', 'Data Mining'] },
          { title: '⑥ 빅데이터', lead: '크고 빠른 데이터를 나누어 저장·처리하고 패턴을 찾는 단계', tone: 'blue', items: ['3V', 'HDFS', 'Hadoop', 'Apache Spark', 'Storm', '카프카', 'Data Lake', 'Apriori', 'K-평균', 'Bagging', 'Boosting', 'Random Forest', 'Lambda', 'Kappa'] },
          { title: '⑦ 거버넌스', lead: '데이터의 표준·품질·책임을 조직 차원에서 관리하는 단계', tone: 'amber', items: ['Data Governance', '메타데이터', '데이터 품질', 'DA', 'DBA', '데이터 표준화', 'MDM', 'CKAN', '데이터 산업법'] },
        ],
      },
    ],
  },
  ai: {
    title: '인공지능',
    lead: '학습 방식을 고르고 모델을 맞춘 뒤 평가하며, 서비스로 올리고 책임을 지는 영역.',
    sheets: [
      {
        title: '구성',
        summary: '① 학습 → ② 모델 → ③ 맞추기 → ④ 평가 → ⑤ 서비스·책임',
        groups: [
          { title: '① 학습', lead: '정답을 줄지, 데이터가 스스로 배우게 할지 방식을 고르는 단계', tone: 'amber', items: ['감독학습', '무감독학습', '강화학습', '자기지도학습', '데이터 레이블링'] },
          { title: '② 모델', lead: '문제에 맞는 학습 구조와 알고리즘을 고르는 단계', tone: 'blue', items: ['Perceptron', 'CNN', 'RNN', 'LSTM', 'GRU', '트랜스포머', 'GAN', 'DCGAN', 'SVM', 'KNN', 'Clustering', 'DBSCAN', 'PCA', '차원 축소', '어텐션', '오토인코더'] },
          { title: '③ 맞추기', lead: '오차를 줄이며 모델을 학습시키고, 과하게 외우지 않게 조절하는 단계', tone: 'green', items: ['손실 함수', '경사하강법', 'SGD', '드롭아웃', '과적합', 'Underfitting'] },
          { title: '④ 평가', lead: '모델이 얼마나 잘 맞히는지 숫자로 재는 단계', tone: 'slate', items: ['정밀도', '재현율', 'F1 Score', 'ROC', '벤치마크 데이터셋'] },
          { title: '⑤ 서비스·책임', lead: '모델을 서비스에 올리고, 윤리·법·신뢰로 쓰는 방식을 정하는 단계', tone: 'rose', items: ['PLM', 'LLM', 'sLLM', 'RAG', 'MoE', 'TEXT2SQL', 'MCP', 'Prompt Engineering', 'MLOps', 'AI 윤리', 'CAT', 'AI 기본법', 'AI Act', '인공지능 신뢰성', '딥페이크', '연합학습', 'AI Goverance'] },
        ],
      },
    ],
  },
  'ca-system': {
    title: 'CA·시스템',
    lead: '명령 실행과 제어, 메모리·저장, 병렬 처리와 실행 환경으로 컴퓨터가 일하는 영역.',
    sheets: [
      {
        title: '구성',
        summary: '① 구조 → ② 제어 → ③ 메모리 → ④ 저장 → ⑤ 병렬·가용 → ⑥ 성능 법칙 → ⑦ 실행 환경',
        groups: [
          { title: '① 구조', lead: '명령이 어디서 오고 어떻게 실행되는지 컴퓨터의 뼈대를 보는 단계', tone: 'amber', items: ['Von Neumann', '하바드 아키텍처', 'CPU', '명령어', '인출', '실행'] },
          { title: '② 제어', lead: 'CPU가 명령을 받아 실행하는 방식과 속도를 정하는 단계', tone: 'blue', items: ['고정배선', '마이크로 프로그래밍', 'Pipeline', 'Pipeline 해저드', 'CISC', 'RISC'] },
          { title: '③ 메모리', lead: '자주 쓰는 데이터를 가까운 곳에 두고, 주소를 가상으로 다루는 단계', tone: 'green', items: ['Cache Memory', 'MESI', '주기억장치', 'DDR', 'DDR2', 'SDRAM', '가상기억장치', 'HBM', 'MRAM', 'FeRAM', 'PIM', 'CXL'] },
          { title: '④ 저장', lead: '전원이 꺼져도 남는 디스크와 공유 저장 방식을 고르는 단계', tone: 'slate', items: ['SSD', 'SLC', 'TLC', 'RAID', 'DAS', 'NAS', 'SAN'] },
          { title: '⑤ 병렬·가용', lead: '여러 처리기가 함께 일하고, 고장에도 멈추지 않게 하는 단계', tone: 'rose', items: ['Flynn', 'SMP', 'GPU', 'CUDA', 'Clustering', 'HA', '결함허용 컴퓨터', 'DMA'] },
          { title: '⑥ 성능 법칙', lead: '성능이 얼마나 늘고 어디서 막히는지 법칙으로 가늠하는 단계', tone: 'amber', items: ['무어의 법칙', '암달의 법칙', '구스타프슨의 법칙', '멧칼프 법칙', '리드의 법칙'] },
          { title: '⑦ 실행 환경', lead: '응용 프로그램이 돌아가도록 받쳐 주는 프레임워크와 실행기', tone: 'blue', items: ['Spring Framework', 'DI', 'IoC', '전자정부프레임워크', 'Android Architecture', 'JVM(GC)'] },
        ],
      },
    ],
  },
  algorithm: {
    title: '알고리즘',
    lead: '풀이 비용을 재고, 정렬하며, 그래프에서 길과 최소 그물을 찾는 영역.',
    sheets: [
      {
        title: '구성',
        summary: '① 평가·전략 → ② 정렬 → ③ 그래프 길 → ④ 그물 → ⑤ 압축·해시',
        groups: [
          { title: '① 평가·전략', lead: '풀이의 비용을 재고, 문제를 어떤 방식으로 쪼갤지 고르는 단계', tone: 'amber', items: ['알고리즘', 'O-Notation', '분할 정복', '탐욕법', '동적계획법', '백트래킹'] },
          { title: '② 정렬', lead: '데이터를 정해진 순서로 다시 늘어놓는 단계', tone: 'blue', items: ['Bubble Sort', 'Selection Sort', 'Insertion Sort', 'Shell Sort', 'Quick sort'] },
          { title: '③ 그래프 길', lead: '점과 선으로 된 망에서 목표까지 가는 길을 찾는 단계', tone: 'green', items: ['Depth First Search', 'Breadth First Search', 'Dijkstra', 'Bellman-Ford', 'A* 알고리즘'] },
          { title: '④ 그물', lead: '모든 점을 최소 비용으로 잇거나, 모든 쌍의 거리를 구하는 단계', tone: 'slate', items: ['최소 신장 트리', 'Prim', 'Kruskal', 'Floyd-Warshall'] },
          { title: '⑤ 압축·해시', lead: '데이터를 줄여 저장·전송하고, 빠른 조회의 충돌을 다루는 단계', tone: 'rose', items: ['Huffman Coding', 'RLE', 'H.264', 'HEVC', '해시 충돌 해결방안'] },
        ],
      },
    ],
  },
  os: {
    title: '운영체제',
    lead: 'CPU 순서를 정하고, 동기화를 지키며, 메모리·디스크·입출력을 나누어 프로그램을 돌리는 영역.',
    sheets: [
      {
        title: '구성',
        summary: '① 시작 → ② 스케줄 → ③ 동기화 → ④ 메모리 → ⑤ 디스크·입출력',
        groups: [
          { title: '① 시작', lead: '컴퓨터를 켜고, 커널이 프로그램과 자원을 다루기 시작하는 단계', tone: 'amber', items: ['부트로더', '부트스트래핑', '커널', '시스템 호출', '인터럽트', 'PCB', 'Thread', 'IPC'] },
          { title: '② 스케줄', lead: '누가 CPU를 언제 쓸지 순서를 정하는 단계', tone: 'blue', items: ['FCFS', 'SJF', 'Round Robin', '선점', '비선점', 'HRN', 'RM', 'Rate Monotonic', 'EDF', 'Earliest Deadline First', 'RTOS', 'Embedded OS'] },
          { title: '③ 동기화', lead: '여러 실행이 같은 자원을 쓸 때 꼬이지 않게 맞추는 단계', tone: 'rose', items: ['임계영역', 'Semaphore', '모니터', 'Deadlock', '은행가 알고리즘', '우선순위 역전', '상호배제', '점유 대기', '환형 대기', 'Wait-die', 'Wound-wait'] },
          { title: '④ 메모리', lead: '자주 쓰는 페이지를 유지하고, 너무 많이 바꾸지 않게 하는 단계', tone: 'green', items: ['Locality', 'Working-Set 모델', 'Thrashing', 'PFF(Page Fault Frequency)'] },
          { title: '⑤ 디스크·입출력', lead: '디스크 헤드를 효율적으로 움직이고, 파일과 입출력을 다루는 단계', tone: 'slate', items: ['스캔(scan)', 'Look', 'C-SCAN', 'C-Look', 'N-step SCAN', 'SSTF', 'SLTF', 'Inode', '파일접근제어', 'Synchronous blocking I/O', 'Asynchronous non-blocking I/O', 'DMA'] },
        ],
      },
    ],
  },
  'data-structure': {
    title: '자료구조',
    lead: '데이터를 선형·트리·공간 구조에 담고, 찾고 순회하는 규칙을 정하는 영역.',
    sheets: [
      {
        title: '구성',
        summary: '① 선형 → ② 트리 → ③ 디스크 트리 → ④ 공간 → ⑤ 수식·순회',
        groups: [
          { title: '① 선형', lead: '데이터를 한 줄로 담고, 넣고 빼는 규칙을 정하는 단계', tone: 'amber', items: ['배열', 'Linked List', 'Stack', 'Queue', 'MLL'] },
          { title: '② 트리', lead: '계층으로 나누어 찾고, 균형을 유지하는 단계', tone: 'blue', items: ['Binary Tree', 'Binary Search Tree', 'AVL Tree', 'Heap'] },
          { title: '③ 디스크 트리', lead: '디스크에서 블록 단위로 읽고 찾도록 가지를 넓히는 단계', tone: 'green', items: ['B-Tree', 'B+ Tree', 'B* Tree', 'T-Tree'] },
          { title: '④ 공간', lead: '위치와 범위를 가진 데이터를 빠르게 찾는 단계', tone: 'slate', items: ['R-Tree', 'R* Tree', 'R+ Tree', 'Hilbert R-Tree'] },
          { title: '⑤ 수식·순회', lead: '식을 계산 순서로 바꾸고, 트리를 어떤 순서로 읽을지 정하는 단계', tone: 'rose', items: ['중위표기법', '후위표기법', '순회 방법', 'Priority Queue'] },
        ],
      },
    ],
  },
};
