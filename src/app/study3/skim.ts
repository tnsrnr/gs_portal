import { study3Cards } from './cards';

/** head는 짧은 이름, topic은 괄호 안 풀이까지 붙은 카드 제목. */
export type SkimLine = { head: string; topic: string; definition: string; why: string; related: string };
export type SkimGroup = { title: string; lines: SkimLine[] };
export type SkimPart = { title: string; groups: SkimGroup[] };

const CHAPTERS = [
  'strategy',
  'project',
  'software',
  'digital-service',
  'digital-network',
  'digital-security',
  'data-analysis',
  'ai',
  'ca-system',
  'algorithm',
  'os',
  'data-structure',
] as const;

const PARTS: { title: string; groups: string[] }[] = [
  {
    title: '방향을 정한다',
    groups: ['전략 틀', '성과와 투자', '기획·거버넌스·규제', '프로세스와 업무시스템', '운영과 연속성', '조달과 제안', '거래·플랫폼·혁신', '고객과 여론'],
  },
  {
    title: '일을 끝낸다',
    groups: ['프로젝트로 끝낸다', '공정과 방법론', '애자일과 배포', '요구를 고정한다', '구조와 설계', '테스트', '품질·표준·감리'],
  },
  {
    title: '서비스로 닿는다',
    groups: ['화면과 연결', '클라우드와 가상화', '도시·이동', '건강·제조·에너지', '블록체인·가상세계', '생활·교육·미디어'],
  },
  {
    title: '망으로 잇는다',
    groups: ['망의 층과 주소', '품질·이름·응용', '무선·이동통신', '사물인터넷', '소프트웨어 정의·변조'],
  },
  {
    title: '지킨다',
    groups: ['암호', '신원·인증', '웹·앱 위협', '경계와 방어', '탐지와 대응', '포렌식·특수위협', '개인정보와 체계'],
  },
  {
    title: '데이터로 본다',
    groups: ['데이터 모델', '거래와 회복', 'BI·마이닝', 'DB 운영·확장', '빅데이터 처리', '데이터 거버넌스'],
  },
  {
    title: '인공지능',
    groups: ['학습 종류와 고전 ML', '신경망과 딥러닝', '맞추기와 평가', '말과 생성 서비스', '플랫폼·운영·책임'],
  },
  {
    title: '기계가 계산한다',
    groups: ['성능 법칙', '프로세서와 병렬', '메모리', '저장장치', '소프트웨어 뼈대'],
  },
  {
    title: '풀이 방법',
    groups: ['문제를 푸는 틀', '정렬과 그래프', '압축과 해시'],
  },
  {
    title: '운영체제가 돌린다',
    groups: ['프로세스와 스케줄', '잠금과 교착', '운영체제 메모리', '디스크와 파일'],
  },
  {
    title: '자료에 담는다',
    groups: ['선형으로 담는다', '트리로 찾는다', '수식과 순회'],
  },
];

function headOf(topic: string) {
  if (!topic.endsWith(')')) return topic;
  const open = topic.lastIndexOf('(');
  if (open <= 0) return topic;
  return topic.slice(0, open).trim();
}

function has(list: string[], h: string) {
  return list.includes(h);
}

function groupOf(slug: string, h: string) {
  if (
    has(
      [
        '경영전략',
        'SWOT',
        '전략수립도구',
        '5Forces',
        'PEST',
        '7S Model',
        '3C',
        '4C',
        'VRIO',
        'BCG',
        'STP',
        '선도자',
        '추격자',
        '병행자',
        '캐즘 이론',
        'TAM-SAM-SOM',
        'Lean Startup',
        'Growth Hacking',
        'MECE',
        'LISS',
        'De-facto standard',
        'De-jure standard',
        'Darwinian Sea',
        "Devil's river",
        'Death Valley',
        'SOS랩',
        '백캐스팅',
        'Crowd Funding',
      ],
      h,
    )
  )
    return '전략 틀';

  if (
    has(
      [
        'BSC',
        'IT BSC',
        'SEM',
        'OKR',
        'IT ROI',
        'IT경제성 분석 기법',
        'IT Productivity Paradox',
        'VBM',
        '기술 가치 평가',
        '투자 성과평가',
        'Val IT',
        '지식재산권(IP)',
        '표준특허',
        'FRAND 특허',
        'DeepTech',
      ],
      h,
    )
  )
    return '성과와 투자';

  if (
    has(
      [
        'ISP',
        'ISMP',
        'EA',
        '범정부 EA',
        'ITA',
        'ALM',
        'IRM',
        'ILM',
        'IT 컨설팅 경영분석',
        'IT-Governance',
        'ISO/IEC 38500',
        'IT-Compliance',
        'ISO 31000',
        'COBIT',
        'ESG',
        'CSR',
        'ISO/IEC 26000',
        'ISO 14001',
        'ISO 14000',
        'ISO 42001',
        'RegTech',
        'CTech',
        '규제 샌드박스',
        '지능정보화기본법',
        '지능정보화 기본법',
        'Governance',
      ],
      h,
    )
  )
    return '기획·거버넌스·규제';

  if (
    has(
      [
        'BPR',
        'PI',
        'BPM',
        'BAM',
        'BRE',
        'WorkFlow',
        'RPA',
        'PDCA',
        'POP',
        'ERP',
        'ERP II',
        'Composable ERP',
        'MES',
        'PLM',
        'EAI',
        'ESB',
        'EIP',
        'EP',
        'CRM',
        'PRM',
        'RTE',
        'EDA',
        'ToC',
        '프로세스 마이닝',
        '린경영',
        'Lean 프로세스',
      ],
      h,
    )
  )
    return '프로세스와 업무시스템';

  if (
    has(
      [
        'ITSM',
        'ITIL 2',
        'ITIL 3',
        'ITIL 4.0',
        'ITIL SVS',
        'SLA',
        'SLM',
        'ISO 20000',
        'CoE',
        'eSCM',
        'IT Outsourcing',
        'BCP',
        'BCM',
        'BIA',
        'RTO',
        'RPO',
        'RSO',
        'RCO',
        'DRP',
        'DR(S)',
        'DRaaS',
        'ISO 22301',
        'HA',
        'MTTF',
        'MTBF',
        'MTTR',
        '후향복구',
        '전향 복구',
      ],
      h,
    )
  )
    return '운영과 연속성';

  if (slug === 'strategy' && has(['조달관리', 'RFI', 'RFP', 'SoW', 'Proposal', 'BABOK'], h)) return '조달과 제안';
  if (
    slug === 'software' &&
    has(
      [
        '조달관리',
        'RFI',
        'RFP',
        'Proposal',
        '공공SW사업 과업변경 가이드라인',
        '소프트웨어사업 영향평가',
        '상용 소프트웨어 직접구매 제도',
        'SW 분할 발주 중',
        '민간투자형 SW 사업 PPP',
        'SW사업 대가산정 가이드',
        'LOC 방법 하',
        '프로젝트 원가산정',
        'SW 비용 산정 일반',
        '소프트웨어 개발사업의 적정 사업기간 산정 가이드',
        '인공지능(AI) 도입 방식에 의한 소프트웨어 개발비',
        '요율제 방식에 의한 소프트웨어 유지관리비',
        'Function Point',
      ],
      h,
    )
  )
    return '조달과 제안';

  if (
    has(
      [
        '핀테크',
        '테크핀',
        '오픈 뱅킹',
        'SWIFT Pay Later API',
        'InsurTech',
        '인터넷전문은행',
        '간편결제',
        'Xtech',
        '프롭테크',
        '에이블테크',
        'Commerce',
        '소셜 커머스',
        'Ambient Commerce',
        'Data Commerce',
        'e-Marketplace',
        'MRO',
        '구독경제',
        '서비타이제이션',
        '공유경제',
        'Gig Economy',
        '비즈니스 플랫폼',
        'MSP',
        'xSP',
        'ASP',
        '디지털 카르텔',
        'Big Blur',
        'CPND',
        'Digital Transformation',
        'Untact 정책',
        'Digital Convergence',
        '다면 플랫폼',
        'Super App',
        '가트너 전략기술',
        'IT Ecosystem',
        '기술 수명 주기',
      ],
      h,
    )
  )
    return '거래·플랫폼·혁신';

  if (
    has(
      [
        'SNS',
        '광고',
        'Programmatic Buying',
        '다크패턴',
        '오피니언 마이닝',
        '디지털 리터러시',
        '라이프 해킹',
        '개방형 혁신',
        'Crowdsourcing',
        '리빙랩',
        '시빅 해킹',
      ],
      h,
    )
  )
    return '고객과 여론';

  if (slug === 'project' || h === '프로젝트 관리' || has(['Git', 'GitHub', 'SW 형상관리', '버전관리'], h)) return '프로젝트로 끝낸다';

  if (
    slug === 'software' &&
    /폭포수|프로토타이핑|Spiral|증분형|반복적|진화형|RAD|MVP|SDLC|SW 공학|SW 개발|구조적 개발|정보공학|객체지향|CBD|컴포넌트|Reuse|Reengineering|Reverse|Product Line|함수형|Python/.test(h)
  )
    return '공정과 방법론';

  if (
    slug === 'software' &&
    /Agile|XP|SCRUM|Kanban|TDD|BDD|핑퐁|페어 프로그래밍|CI$|CD$|데브옵스|DevSecOps|무중단|배포|노코드|Low Code|리팩토링|기술부채|OSS|SBOM|License|SSPL/.test(h)
  )
    return '애자일과 배포';
  if (has(['CI', 'CD'], h)) return '애자일과 배포';

  if (slug === 'software' && /요구|SRS|추적|OCL|비기능|BABOK/.test(h)) return '요구를 고정한다';
  if (has(['요구 공학', 'SRS', '비기능 요구사항', '요구사항추적표', '추적성', 'OCL'], h)) return '요구를 고정한다';

  if (
    slug === 'software' &&
    /Pattern|패턴|UML|Diagram|Architecture|아키텍트|DDD|도메인|모듈|AOP|SOLID|MSA|SOA|Monolithic|Service Mesh|SAGA|스프링|MVC|디자인|Stereotype|V-Diagram/.test(h)
  )
    return '구조와 설계';

  if (
    slug === 'software' &&
    /테스트|Test|Cover|커버리지|McCabe|BMT|Peer|Pairwise|탐색적|경험기반|리스크 기반|실증성|A\/B Test|Back-to-back/.test(h)
  )
    return '테스트';
  if (h === 'AI 소프트웨어 품질 보증을 위한 테스트 기법') return '테스트';

  if (
    slug === 'software' &&
    /QA|QC|QM|Sigma|CMMI|SPICE|TMMi|ISO|GS 인증|안정|감리|FTA|FEMA|HAZOP|STPA|Compliance|유지보수|Lehman|SW중심|SW 육성|IT직무|진흥법/.test(h)
  )
    return '품질·표준·감리';
  if (has(['SW 유지보수', 'Lehman 소프트웨어 변화', '기타 SW중심사회', 'SW 육성 방안', 'IT직무제', 'SW산업 진흥법(개정안)', '소프트웨어 (기능) 안정(성)', '정보시스템 감리 전체', '지능정보기술 감리 실무 가이드', 'SP(Software Process) 인증'], h))
    return '품질·표준·감리';

  if (
    has(
      [
        'UX',
        'UI',
        '웹 접근성(WA)',
        '반응형 웹',
        'HTML5',
        'AJAX',
        'JQuery',
        'DOM',
        'SAX',
        'XML',
        'DTD',
        'XML Schema',
        '모바일 앱',
        '하이브리드 앱',
        '웹',
        'Cookie',
        'Web 2.0',
        'Web 3.0',
        'Web 4.0',
        '직감기술',
        '기술수용모델',
        '전자정부 웹사이트 품질관리지침',
        '성능 향상',
        'Node.js',
        'REST',
        'RESTful 서비스',
        'API',
        'Open API',
        'SOAP',
        'Mashup Service',
        'Web Service',
        'Ontology',
        'RDF',
        'Semantic Web GPT',
        'Folksonomy',
        '검색서비스 구조',
        'QR 코드',
        '인포그래픽스',
      ],
      h,
    )
  )
    return '화면과 연결';

  if (/Cloud|클라우드|도커|쿠버네티스|컨테이너|Container|가상화|Hypervisor|VM\(M\)|Open Stack|Serverless|Fog|Grid|Utility|Autonomic|LXC|XaaS|CSP|CSB|Converged|SDDC|SDx|멀티클라우드|인터클라우드|주권|Cloud native|NaaS|Intermittent Computing/.test(h))
    return '클라우드와 가상화';

  if (
    slug === 'digital-service' &&
    /스마트시티|u-City|스마트카|ADAS|V2X|IoV|AUTOSAR|CAN|Telematics|UAM|Drone|ITS|C-ITS|GIS|GPS|LIDAR|RADAR|HUD|ASIL|ISO 26262|IEC 61508|Geofencing|Context Aware|Ubiquitous/.test(h)
  )
    return '도시·이동';
  if (has(['D-GPS', 'AR', 'VR', 'MR', 'XR', '360도 카메라', 'HDR', 'OLED', 'HMD', 'Wearable Computer', '지능형 영상처리', '영상처리', '컴퓨터 비전'], h) && slug === 'digital-service')
    return '도시·이동';

  if (
    slug === 'digital-service' &&
    /Healthcare|EMR|HIS|PACS|PHR|HL7|DICOM|스마트공장|인더스트리|SCADA|ICS|DCS|AMI|ESS|BEMS|FEMS|디지털 트윈|Digital Twin|3D Printing|스마트 그리드|OCS|LAS|Smart Health|u-Health|Mobile Health|CPS/.test(h)
  )
    return '건강·제조·에너지';

  if (/블록체인|비트코인|NFT|DID|CBDC|HyperLedger|Consensus|디파이|오라클 문제|XRP|Metaverse|Agentic|^Agent$|블록체인 트릴레마/.test(h)) return '블록체인·가상세계';
  if (has(['Agent', 'Web 4.0'], h) && slug === 'digital-service') return '블록체인·가상세계';

  if (
    has(
      [
        '디지털 플랫폼 정부',
        '디지털 역기능',
        'IPTV',
        'Digital Signage',
        'MOOC',
        'e-Learning',
        'Flipped Learning',
        'Blended Learning',
        'PBL',
        'RFID',
        'EPC',
        'ONS',
        'Mobile RFID',
        'RFID 프라이버시',
        '음성데이터 처리',
        '음성데이터 마이닝',
        'NLP',
      ],
      h,
    )
  )
    return '생활·교육·미디어';

  if (slug === 'digital-network' && /L2|L3|L4|Ethernet|MAC|CSMA|IPv|CIDR|라우팅|OSI|ISO 7498|TCP|UDP|포트|Sliding|SCTP|ARQ|소켓|인터넷프로토콜|Service Primitive|Network 개요|NW 프로토콜|Subnet|Super|VLSM|패킷|Circuit|전용|비전용|Zing|ADN|Link State|내부 라우팅|외부 라우팅|Data Link|IEEE 802\.3|^CA$|스위치 이중화|^LAN$/.test(h))
    return '망의 층과 주소';
  if (slug === 'digital-network' && /QoS|DiffServ|IntServ|Traffic|DNS|CDN|HTTP|GSLB|메일|VoIP|IMS|SDP|SNMP|NMS|망중립|Queue 관리|Named Data/.test(h))
    return '품질·이름·응용';
  if (slug === 'digital-network' && /WLAN|Wi-Fi|OFDMA|이동통신|LTE|MC|SON|5G|6G|LEO|NR|FDD|TDD|Bluetooth|NFC|UWB|OFDM|QAM|디지털변조|아날로그변조|PCM|펄스변조|DSSS|PS-LTE|LTE-R|LTE-U|LTE-X|e-Call|무선충전|Types of communication|Source Coding|Line Coding|Channel Coding/.test(h))
    return '무선·이동통신';
  if (slug === 'digital-network' && /IoT|IoE|MQTT|XMPP|WoT|Zigbee|WPAN|CoAP|M2M|LwM2M|인터네트워킹|NB-IoT|LPWAN|LoRa|스마트 홈|Matter|V2V|C-V2X|WAVE|WBAN|Smart Fish Farm/.test(h))
    return '사물인터넷';
  if (slug === 'digital-network') return '소프트웨어 정의·변조';

  if (slug === 'digital-security' && /DES|AES|SEED|RSA|ECC|암호|해시|MDC|MAC|디피|양자|PQC|Shor|봉투|Zero knowledge|동형|큐비트|BLP|BIBA|암호화|블록암호화/.test(h))
    return '암호';
  if (slug === 'digital-security' && /서명|인증서|PKI|PMI|FIDO|Oauth|SSO|IAM|EAM|LDAP|생체|모바일 신분증|^인증$|AAA/.test(h))
    return '신원·인증';
  if (slug === 'digital-security' && /개인정보|GDPR|PIPL|가명|익명|Mydata|데이터 3법|PbD|ISMS|ISO 270|CC\(|PIMS|INDECS|DOI|제로 트러스트|보안 개요/.test(h))
    return '개인정보와 체계';
  if (slug === 'digital-security' && /OWASP|XSS|CSRF|SQL-Injection|Web Shell|Buffer|Secure Coding|CWE|SSRF|난독화|생성형 언어모델 취약점|LLM Top/.test(h))
    return '웹·앱 위협';
  if (slug === 'digital-security' && /Firewall|NAT|DMZ|VPN|SSL|Tunneling|IPSec|WAF|망분리|UTMS|IP Masquerade|인터넷 뱅킹|VDI|DaaS|^AC$|^IP$/.test(h))
    return '경계와 방어';
  if (slug === 'digital-security' && /포렌식|아티팩트|Anti-Forensic|스마트폰 포렌식|BPF|Water Mark|Finger Print|DRM|드론의 보안|메타버스 취약점|Smart Car|사이버 테러|ATT&CK|홈네트워크의 보안|물리적 보안|바이오 보안토큰|얼굴인식/.test(h))
    return '포렌식·특수위협';
  if (slug === 'digital-security' || h === '소프트웨어 난독화') return '탐지와 대응';

  if (slug === 'data-analysis' && /정규|종속|ER |엔티티|관계|Relation|키의|무결성|개논물|외개내|모델링|독립|속성|표기|Chen|Baker|IE Notation|식별|CRUD|Anomaly|관계대수|Join|릴레이션|연결함정|암스트롱|Functional Dependency|BCNF/.test(h))
    return '데이터 모델';
  if (slug === 'data-analysis' && /ACID|Lock|2PL|2PC|MVCC|Isolation|ARIES|Transaction|동시성|회복|갱현|팬텀|Timestamp|Validation|TCL/.test(h))
    return '거래와 회복';
  if (
    has(
      [
        'BI',
        'BI 2.0',
        'BI 3.0',
        'DW',
        'OLAP',
        '다차원모델링',
        'Data Mining',
        'CRISP-DM',
        'SEMMA',
        'Text 마이닝',
        'Web 마이닝',
        '이상치 결측치',
        '연관규칙',
        '지지도',
        '신뢰도',
        '향상도',
        'Apriori 알고리즘',
        'K-평균 알고리즘',
        'Ensemble',
        'Bagging',
        'Boosting',
        'Random Forest',
        'Data Visualization',
        'Data Science',
        '데이터 사이언티스트',
      ],
      h,
    )
  )
    return 'BI·마이닝';
  if (
    slug === 'data-analysis' &&
    /Index|Optimizer|Partition|샤딩|리플리케이션|Query Offloading|HA|SQL|NoSQL|Graph Database|RDBMS|ORDBMS|SQLite|Embedded|NewSQL|Spatial|카디넬러티|성능|처리 단계|정적 SQL|동적 SQL|Data Language|DDL|DML|DCL|병렬데이터베이스|Web-DB|로우 기반|칼럼 기반|Star Schema|Snowflake|DB 특징|DB 개요|Hybrid MMDBMS|메인 메모리|인덱스|분산 DB|CAP|PACELC|OLTP|TPC|SPEC|HW 용량산정|반정형|정형|비정형/.test(h)
  )
    return 'DB 운영·확장';
  if (slug === 'data-analysis' && /3V|4V|6V|Big Data|HDFS|Hadoop|Spark|Storm|카프카|Data Lake|Lambda|Kappa|스마트 데이터|빅데이터/.test(h))
    return '빅데이터 처리';
  if (slug === 'data-analysis') return '데이터 거버넌스';

  if (slug === 'ai' && /LLM|RAG|Prompt|챗봇|ChatGPT|언어|NMT|TEXT2SQL|TF-IDF|TDM|임베딩|PLM|sLLM|MCP|자연어|추천|협업필터링|유사도/.test(h))
    return '말과 생성 서비스';
  if (slug === 'ai' && /윤리|AI 법|법률|Act|신뢰|Goverance|Governance|기본법|지침|사회|미래|개인정보|딥페이크|Technological|공공부문 초거대|품질관리 가이드라인/.test(h))
    return '플랫폼·운영·책임';
  if (slug === 'ai' && /손실|Optimization|역전파|경사|SGD|드롭아웃|과적합|Underfitting|정밀도|재현율|F1|ROC|벤치마크|파라미터|Hyperparameter|AutoML|No Code/.test(h))
    return '맞추기와 평가';
  if (slug === 'ai' && /Perceptron|XOR|활성화|신경망|CNN|딥러닝|Feed Forward|RNN|LSTM|GRU|트랜스포머|MoE|GAN|DGAN|DCGAN|기울기|인공신경망|다층 신경망|Experts system|Fuzzy|유전자/.test(h))
    return '신경망과 딥러닝';
  if (slug === 'ai' && /MLOps|모델옵스|기계학습 운영화|AI 플랫폼|AIOps|CAT|연합학습|TensorFlow|파운데이션|초거대|지식 증류|범용 AI|개발 프로세스|TPU|Blackwell|지능형 반도체|튜링|One-hot|Softmax|딥뷰|양자 머신러닝|데이터 처리/.test(h))
    return '플랫폼·운영·책임';
  if (slug === 'ai' || has(['AI', '신경망 분석'], h)) return '학습 종류와 고전 ML';

  if (slug === 'ca-system' && /Framework|스프링|전자정부|Android|JVM|IoC|DI/.test(h)) return '소프트웨어 뼈대';
  if (slug === 'ca-system' && /법칙|암달|구스타프|멧칼프|무어|길더|사노프|리드|코어스|눈덩이/.test(h)) return '성능 법칙';
  if (slug === 'ca-system' && /SSD|RAID|DAS|NAS|SAN|Flash|SLC|MLC|TLC|QLC|FMD|보조/.test(h)) return '저장장치';
  if (slug === 'ca-system' && /Cache|DDR|SDRAM|HBM|PIM|MRAM|FeRAM|CXL|메모리|주기억|가상/.test(h)) return '메모리';
  if (slug === 'ca-system') return '프로세서와 병렬';

  if (slug === 'algorithm' && /Huffman|RLE|MPEG|H\.264|HEVC|압축|화상|ITU|해시|Hash/.test(h)) return '압축과 해시';
  if (slug === 'algorithm' && /Sort|sort|정렬|그래프|Dijkstra|Bellman|Floyd|Prim|Kruskal|DFS|BFS|Depth|Breadth|신장|최단|A\*/.test(h))
    return '정렬과 그래프';
  if (slug === 'algorithm' || has(["Little's Law", '오토마타'], h)) return '문제를 푸는 틀';

  if (slug === 'os' && /Semaphore|Deadlock|임계|상호배제|모니터|Wait-die|Wound|은행가|Livelock|Spin|역전/.test(h)) return '잠금과 교착';
  if (slug === 'os' && /스캔|Look|SCAN|SSTF|SLTF|Inode|파일|umask|passwd|I\/O|DMA|디스크/.test(h)) return '디스크와 파일';
  if (slug === 'os' && /Locality|Working|Thrashing|PFF|페이지/.test(h)) return '운영체제 메모리';
  if (slug === 'os') return '프로세스와 스케줄';

  if (slug === 'data-structure' && /Tree|트리|Heap|색인/.test(h)) return '트리로 찾는다';
  if (slug === 'data-structure' && /표기|순회/.test(h)) return '수식과 순회';
  if (slug === 'data-structure') return '선형으로 담는다';

  return '거래·플랫폼·혁신';
}

function buildSkim(): SkimPart[] {
  const buckets = new Map<string, SkimLine[]>();
  const byKey = new Map<string, SkimLine>();

  for (const slug of CHAPTERS) {
    for (const card of study3Cards[slug] ?? []) {
      const head = headOf(card.topic);
      const key = head.toLowerCase().replace(/\s+/g, '');
      const prev = byKey.get(key);
      if (prev) {
        if (card.definition.length > prev.definition.length) {
          prev.topic = card.topic;
          prev.definition = card.definition;
          prev.why = card.why;
          prev.related = card.related;
        }
        continue;
      }
      const line: SkimLine = { head, topic: card.topic, definition: card.definition, why: card.why, related: card.related };
      byKey.set(key, line);
      const title = groupOf(slug, head);
      const lines = buckets.get(title) ?? [];
      lines.push(line);
      buckets.set(title, lines);
    }
  }

  return PARTS.map((part) => ({
    title: part.title,
    groups: part.groups.map((title) => ({ title, lines: buckets.get(title) ?? [] })),
  }));
}

export const study3Skim: SkimPart[] = buildSkim();

export const study3SkimCount = study3Skim.reduce(
  (sum, part) => sum + part.groups.reduce((inner, group) => inner + group.lines.length, 0),
  0,
);
