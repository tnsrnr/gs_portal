import type { ChapterRoadmapData } from './chapter-roadmaps';

/** 학습 3 로드맵: 한 장 구성, 키워드마다 짧은 설명. */
export const study3Roadmaps: Record<string, ChapterRoadmapData> = {
  strategy: {
    title: '경영전략 로드맵',
    lead: '방향을 정하고, IT로 실행·운영하며, 새 사업과 고객 가치로 잇는다.',
    sheets: [
      {
        title: '구성',
        summary: '① 방향 → ② 성과·투자 → ③ IT 기획·통제 → ④ 업무·시스템 → ⑤ 운영·연속성 → ⑥ 조달 → ⑦ 사업 혁신 → ⑧ 고객 가치',
        groups: [
          { title: '① 방향', tone: 'amber', items: ['MECE', 'SWOT', '5Forces', 'BCG', 'STP', '캐즘', '린 스타트업'] },
          { title: '② 성과·투자', tone: 'blue', items: ['KPI', 'BSC', 'OKR', 'ROI', '생산성 역설', '기술 가치평가'] },
          { title: '③ IT 기획·통제', tone: 'green', items: ['ISP', 'ISMP', 'EA', 'COBIT', 'ISO/IEC 38500', '규제 샌드박스'] },
          { title: '④ 업무·시스템', tone: 'slate', items: ['BPR', 'BPM', 'RPA', 'ERP', 'SCM', 'CRM', 'MES', 'EAI', 'ESB'] },
          { title: '⑤ 운영·연속성', tone: 'rose', items: ['ITSM', 'ITIL', 'SLA', 'BIA', 'BCP', 'DR', 'RTO', 'RPO', 'HA'] },
          { title: '⑥ 조달', tone: 'amber', items: ['RFI', 'RFP', 'Proposal', 'FP', 'LOC'] },
          { title: '⑦ 사업 혁신', tone: 'blue', items: ['DX', '플랫폼', '핀테크', '전자상거래', '구독경제', '공유경제'] },
          { title: '⑧ 고객 가치', tone: 'green', items: ['CX', 'SNS 분석', '다크패턴', '개방형 혁신', '크라우드소싱', '리빙랩'] },
        ],
      },
    ],
  },
  project: {
    title: '프로젝트관리 로드맵',
    lead: '착수에서 종료까지, 범위·일정·원가와 사람·위험을 한 흐름으로 본다.',
    sheets: [
      {
        title: '구성',
        summary: '① 착수 → ② 계획 → ③ 실행 → ④ 감시 → ⑤ 종료',
        groups: [
          { title: '① 착수', tone: 'amber', items: ['프로젝트 관리', '프로그램 관리', '포트폴리오 관리', 'Stakeholder Management', 'PMO', '조직유형(3가지)'] },
          { title: '② 계획', tone: 'blue', items: ['Scope Management', 'WBS', 'Schedule Management(일정)', 'CPM', 'CCM(Critical Chain M.)', '원가관리(Cost Management)', '품질관리'] },
          { title: '③ 실행', tone: 'green', items: ['Resource Management', 'Communication Management', 'Procurement Management', 'Tuckman Ladder Model', '원격지 개발(가상팀)'] },
          { title: '④ 감시', tone: 'rose', items: ['EVA(원가 통제 프로세스)', 'Risk Management', '프로젝트 일정단축기법', 'Resource Leveling 기법'] },
          { title: '⑤ 종료', tone: 'slate', items: ['프로젝트 통합관리', 'SW 형상관리(기준선)', '버전관리(기준선)', 'Git', 'GitHub', '프로세스와 지식영역', 'ISO 21500', '조정'] },
        ],
      },
    ],
  },
  software: {
    title: '소프트웨어 공학 로드맵',
    lead: '만드는 순서를 고르고, 요구·설계·구현·테스트·품질로 이어 간다.',
    sheets: [
      {
        title: '구성',
        summary: '① 공정·방법론 → ② 요구 → ③ 설계 → ④ 구현·배포 → ⑤ 테스트 → ⑥ 품질·운영',
        groups: [
          { title: '① 공정·방법론', tone: 'amber', items: ['폭포수 모델', '프로토타이핑 모델', 'Spiral 모델', '증분형 개발 모델', '반복적 개발 모델', 'RAD', '구조적 개발방법론', '정보공학(IE) 방법론', '객체지향 개발방법론', 'CBD', 'Agile', 'XP', 'SCRUM', 'Product Line'] },
          { title: '② 요구', tone: 'blue', items: ['SRS', '비기능 요구사항', '요구사항추적표', '추적성'] },
          { title: '③ 설계', tone: 'green', items: ['UML', 'SOA', 'MSA', 'DDD(Domain Driven Design)', '모듈화(Modularity)', 'Monolithic', 'Service Mesh'] },
          { title: '④ 구현·배포', tone: 'slate', items: ['CI', 'CD', '데브옵스', 'DevSecOps', '기술부채(Technical Debt)', 'SBOM', '노코드'] },
          { title: '⑤ 테스트', tone: 'rose', items: ['V-Diagram', 'Black Box 테스트 기법(명세)', 'White Box 테스트 기법(구조)', '회귀 테스트(Regression Test)', 'BMT(성능 평가 시험)'] },
          { title: '⑥ 품질·운영', tone: 'amber', items: ['SW 유지보수', 'Function Point(기능점수)', 'ISO/IEC 25010', 'CMMI', 'SPICE', 'ITIL'] },
        ],
      },
    ],
  },
  'digital-service': {
    title: '디지털서비스 로드맵',
    lead: '화면과 API에서 클라우드를 거쳐, 산업 현장과 신뢰 장부까지 붙는다.',
    sheets: [
      {
        title: '구성',
        summary: '① 접점 → ② 연결 → ③ 클라우드 → ④ 산업 현장 → ⑤ 신뢰',
        groups: [
          { title: '① 접점', tone: 'amber', items: ['UX', 'UI', '웹 접근성', '반응형 웹', 'HTML5', 'AJAX'] },
          { title: '② 연결', tone: 'blue', items: ['REST', 'API', 'Open API', 'SOAP', 'Mashup', 'Ontology'] },
          { title: '③ 클라우드', tone: 'green', items: ['Public Cloud', 'Private Cloud', 'Hybrid Cloud', '도커', '쿠버네티스', 'XaaS'] },
          { title: '④ 산업 현장', tone: 'slate', items: ['스마트 홈', 'u-City', '스마트시티', 'ITS', 'C-ITS', 'GIS', '스마트카', 'ADAS', 'V2X', 'AUTOSAR', 'UAM', 'Telematics', 'EMR', 'HIS', 'PACS', 'PHR', 'u-Health', 'HL7', 'Healthcare', '스마트공장', '인더스트리 4.0', 'SCADA', 'AMI', 'ESS', '디지털 트윈', 'CPS'] },
          { title: '⑤ 신뢰', tone: 'rose', items: ['블록체인', 'NFT', 'DID', 'CBDC', 'Metaverse 윤리', 'Agentic AI'] },
        ],
      },
    ],
  },
  'digital-network': {
    title: '디지털네트워크 로드맵',
    lead: '층을 나누고 주소를 잡은 뒤, 무선·사물·소프트웨어 정의 망으로 넓힌다.',
    sheets: [
      {
        title: '구성',
        summary: '① 링크 → ② 네트워크 → ③ 전송 → ④ 품질·이름 → ⑤ 응용 → ⑥ 무선·사물 → ⑦ 소프트웨어 정의',
        groups: [
          { title: '① 링크', tone: 'amber', items: ['L2', 'Ethernet', 'MAC 주소', 'CSMA/CD', 'CSMA/CA', '스위치'] },
          { title: '② 네트워크', tone: 'blue', items: ['L3', 'IPv4', 'IPv6', 'CIDR', '정적 라우팅', '동적 라우팅'] },
          { title: '③ 전송', tone: 'green', items: ['L4', 'TCP 흐름제어', 'TCP 혼잡제어', 'TCP 오류제어', 'SCTP', '포트번호', 'FEC', 'ARQ', 'CRC', 'Hamming code'] },
          { title: '④ 품질·이름', tone: 'slate', items: ['QoS', 'DiffServ', 'IntServ', 'Traffic Shaping', 'DNS', 'CDN'] },
          { title: '⑤ 응용', tone: 'rose', items: ['HTTP/2', 'HTTP/3', 'MQTT', 'CoAP', '전자메일', 'VoIP'] },
          { title: '⑥ 무선·사물', tone: 'blue', items: ['WLAN', 'Wi-Fi 6', 'Wi-Fi 7', 'LTE', '5G', 'NR', 'FDD', 'TDD', 'IoT', 'NB-IoT', 'LoRa', 'Matter', 'LwM2M', 'V2V', 'C-V2X', 'WAVE'] },
          { title: '⑦ 소프트웨어 정의', tone: 'amber', items: ['SDN', 'OpenFlow', 'NFV', 'SD-WAN', 'ORAN', 'NaaS'] },
        ],
      },
    ],
  },
  'digital-security': {
    title: '디지털시큐리티 로드맵',
    lead: '암호와 신원으로 확인하고, 경계를 나눈 뒤, 탐지하고 체계로 남긴다.',
    sheets: [
      {
        title: '구성',
        summary: '① 암호 → ② 신원 → ③ 경계 → ④ 대응 → ⑤ 체계 → ⑥ 적용 영역',
        groups: [
          { title: '① 암호', tone: 'amber', items: ['DES', 'AES', 'SEED', 'RSA', 'ECC', '디피헬만', '해시', '양자암호화', 'PQC', "Shor's algorithm", '동형암호화', 'Zero knowledge proof'] },
          { title: '② 신원', tone: 'blue', items: ['전자 서명', '인증서', 'PKI', 'SSO', 'FIDO 2.0', 'Oauth'] },
          { title: '③ 경계', tone: 'green', items: ['Firewall', 'DMZ', 'VPN', 'IPSec', 'WAF', '망분리'] },
          { title: '④ 대응', tone: 'rose', items: ['IDS', 'IPS', 'SIEM', 'SOAR', 'DLP', '취약점'] },
          { title: '⑤ 체계', tone: 'slate', items: ['ISMS-P', 'ISO 27001', 'CC', '제로 트러스트', 'PbD', 'GDPR', '개인정보보호법', '가명처리', '익명처리', '데이터 3법', 'Mydata'] },
          { title: '⑥ 적용 영역', tone: 'amber', items: ['OWASP Top 10', 'Secure Coding', 'XSS', 'CSRF', 'SQL-Injection', 'Web Shell', 'ICS', 'Stuxnet', 'IoT', 'TEE', 'VDI', 'End Point 보안'] },
        ],
      },
    ],
  },
  'data-analysis': {
    title: '데이터분석 로드맵',
    lead: '모델을 세우고, 거래를 지키고, 커지면 나누며, 모아 본 뒤 맡긴다.',
    sheets: [
      {
        title: '구성',
        summary: '① 모델 → ② 정규화 → ③ 거래 → ④ 확장 → ⑤ 분석 → ⑥ 빅데이터 → ⑦ 거버넌스',
        groups: [
          { title: '① 모델', tone: 'amber', items: ['개논물', '외개내', 'ER 모델', '엔티티', '식별관계', 'CRUD Matrix'] },
          { title: '② 정규화', tone: 'blue', items: ['함수 종속', '1차 정규화', '2차 정규화', '3차 정규화', 'BCNF', '반정규화'] },
          { title: '③ 거래', tone: 'green', items: ['ACID', 'Lock', '2PL', 'MVCC', 'Isolation Level', 'ARIES'] },
          { title: '④ 확장', tone: 'slate', items: ['Index', '샤딩', 'Replication', 'NoSQL', 'CAP Theorem', 'PACELC'] },
          { title: '⑤ 분석', tone: 'rose', items: ['OLTP', '로우 기반 DBMS', 'OLAP', '칼럼 기반 DBMS', 'Star Schema', 'Snowflake Schema', 'Data Mining'] },
          { title: '⑥ 빅데이터', tone: 'blue', items: ['3V', 'HDFS', 'Hadoop', 'Apache Spark', 'Storm', '카프카', 'Data Lake', 'Apriori', 'K-평균', 'Bagging', 'Boosting', 'Random Forest', 'Lambda', 'Kappa'] },
          { title: '⑦ 거버넌스', tone: 'amber', items: ['Data Governance', '메타데이터', '데이터 품질', 'DA', 'DBA', '데이터 표준화', 'MDM', 'CKAN', '데이터 산업법'] },
        ],
      },
    ],
  },
  ai: {
    title: '인공지능 로드맵',
    lead: '배우고, 모델을 고르고, 맞춘 뒤 점수를 보고 서비스로 올린다.',
    sheets: [
      {
        title: '구성',
        summary: '① 학습 → ② 모델 → ③ 맞추기 → ④ 평가 → ⑤ 서비스·책임',
        groups: [
          { title: '① 학습', tone: 'amber', items: ['감독학습', '무감독학습', '강화학습', '자기지도학습', '데이터 레이블링'] },
          { title: '② 모델', tone: 'blue', items: ['Perceptron', 'CNN', 'RNN', 'LSTM', 'GRU', '트랜스포머', 'GAN', 'DCGAN', 'SVM', 'KNN', 'Clustering', 'DBSCAN', 'PCA', '차원 축소', '어텐션', '오토인코더'] },
          { title: '③ 맞추기', tone: 'green', items: ['손실 함수', '경사하강법', 'SGD', '드롭아웃', '과적합', 'Underfitting'] },
          { title: '④ 평가', tone: 'slate', items: ['정밀도', '재현율', 'F1 Score', 'ROC', '벤치마크 데이터셋'] },
          { title: '⑤ 서비스·책임', tone: 'rose', items: ['PLM', 'LLM', 'sLLM', 'RAG', 'MoE', 'TEXT2SQL', 'MCP', 'Prompt Engineering', 'MLOps', 'AI 윤리', 'CAT', 'AI 기본법', 'AI Act', '인공지능 신뢰성', '딥페이크', '연합학습', 'AI Goverance'] },
        ],
      },
    ],
  },
  'ca-system': {
    title: 'CA·시스템 로드맵',
    lead: '명령이 실행되고, 가까운 메모리에 두고, 저장과 병렬로 버틴다.',
    sheets: [
      {
        title: '구성',
        summary: '① 구조 → ② 제어 → ③ 메모리 → ④ 저장 → ⑤ 병렬·가용 → ⑥ 성능 법칙 → ⑦ 실행 환경',
        groups: [
          { title: '① 구조', tone: 'amber', items: ['Von Neumann', '하바드 아키텍처', 'CPU', '명령어', '인출', '실행'] },
          { title: '② 제어', tone: 'blue', items: ['고정배선', '마이크로 프로그래밍', 'Pipeline', 'Pipeline 해저드', 'CISC', 'RISC'] },
          { title: '③ 메모리', tone: 'green', items: ['Cache Memory', 'MESI', '주기억장치', 'DDR', 'DDR2', 'SDRAM', '가상기억장치', 'HBM', 'MRAM', 'FeRAM', 'PIM', 'CXL'] },
          { title: '④ 저장', tone: 'slate', items: ['SSD', 'SLC', 'TLC', 'RAID', 'DAS', 'NAS', 'SAN'] },
          { title: '⑤ 병렬·가용', tone: 'rose', items: ['Flynn', 'SMP', 'GPU', 'CUDA', 'Clustering', 'HA', '결함허용 컴퓨터', 'DMA'] },
          { title: '⑥ 성능 법칙', tone: 'amber', items: ['무어의 법칙', '암달의 법칙', '구스타프슨의 법칙', '멧칼프 법칙', '리드의 법칙'] },
          { title: '⑦ 실행 환경', tone: 'blue', items: ['Spring Framework', 'DI', 'IoC', '전자정부프레임워크', 'Android Architecture', 'JVM(GC)'] },
        ],
      },
    ],
  },
  algorithm: {
    title: '알고리즘 로드맵',
    lead: '비용을 보고, 줄을 세우고, 그래프에서 길과 그물을 가른다.',
    sheets: [
      {
        title: '구성',
        summary: '① 평가·전략 → ② 정렬 → ③ 그래프 길 → ④ 그물 → ⑤ 압축·해시',
        groups: [
          { title: '① 평가·전략', tone: 'amber', items: ['알고리즘', 'O-Notation', '분할 정복', '탐욕법', '동적계획법', '백트래킹'] },
          { title: '② 정렬', tone: 'blue', items: ['Bubble Sort', 'Selection Sort', 'Insertion Sort', 'Shell Sort', 'Quick sort'] },
          { title: '③ 그래프 길', tone: 'green', items: ['Depth First Search', 'Breadth First Search', 'Dijkstra', 'Bellman-Ford', 'A* 알고리즘'] },
          { title: '④ 그물', tone: 'slate', items: ['최소 신장 트리', 'Prim', 'Kruskal', 'Floyd-Warshall'] },
          { title: '⑤ 압축·해시', tone: 'rose', items: ['Huffman Coding', 'RLE', 'H.264', 'HEVC', '해시 충돌 해결방안'] },
        ],
      },
    ],
  },
  os: {
    title: '운영체제 로드맵',
    lead: '누가 CPU를 쓰고, 잠금을 지키며, 메모리와 디스크를 나눈다.',
    sheets: [
      {
        title: '구성',
        summary: '① 시작 → ② 스케줄 → ③ 동기화 → ④ 메모리 → ⑤ 디스크·입출력',
        groups: [
          { title: '① 시작', tone: 'amber', items: ['부트로더', '부트스트래핑', '커널', '시스템 호출', '인터럽트', 'PCB', 'Thread', 'IPC'] },
          { title: '② 스케줄', tone: 'blue', items: ['FCFS', 'SJF', 'Round Robin', '선점', '비선점', 'HRN', 'RM', 'Rate Monotonic', 'EDF', 'Earliest Deadline First', 'RTOS', 'Embedded OS'] },
          { title: '③ 동기화', tone: 'rose', items: ['임계영역', 'Semaphore', '모니터', 'Deadlock', '은행가 알고리즘', '우선순위 역전', '상호배제', '점유 대기', '환형 대기', 'Wait-die', 'Wound-wait'] },
          { title: '④ 메모리', tone: 'green', items: ['Locality', 'Working-Set 모델', 'Thrashing', 'PFF(Page Fault Frequency)'] },
          { title: '⑤ 디스크·입출력', tone: 'slate', items: ['스캔(scan)', 'Look', 'C-SCAN', 'C-Look', 'N-step SCAN', 'SSTF', 'SLTF', 'Inode', '파일접근제어', 'Synchronous blocking I/O', 'Asynchronous non-blocking I/O', 'DMA'] },
        ],
      },
    ],
  },
  'data-structure': {
    title: '자료구조 로드맵',
    lead: '한 줄로 담을지, 나무로 찾을지, 범위로 자를지 고른다.',
    sheets: [
      {
        title: '구성',
        summary: '① 선형 → ② 트리 → ③ 디스크 트리 → ④ 공간 → ⑤ 수식·순회',
        groups: [
          { title: '① 선형', tone: 'amber', items: ['배열', 'Linked List', 'Stack', 'Queue', 'MLL'] },
          { title: '② 트리', tone: 'blue', items: ['Binary Tree', 'Binary Search Tree', 'AVL Tree', 'Heap'] },
          { title: '③ 디스크 트리', tone: 'green', items: ['B-Tree', 'B+ Tree', 'B* Tree', 'T-Tree'] },
          { title: '④ 공간', tone: 'slate', items: ['R-Tree', 'R* Tree', 'R+ Tree', 'Hilbert R-Tree'] },
          { title: '⑤ 수식·순회', tone: 'rose', items: ['중위표기법', '후위표기법', '순회 방법', 'Priority Queue'] },
        ],
      },
    ],
  },
};
