import { study3Skim, type SkimLine, type SkimPart } from './skim';

export type SkimChunk = { title: string; lines: SkimLine[] };
export type SkimPieceGroup = { title: string; chunks: SkimChunk[] };
export type SkimPiecePart = { title: string; groups: SkimPieceGroup[] };

/** 13번 칸(group) 안을 외우기 쉬운 작은 구역으로 나눈다. 순서는 학습 흐름. */
const CHUNKS: Record<string, { title: string; heads: string[] }[]> = {
  '전략 틀': [
    { title: '방향·도구', heads: ['경영전략', '전략수립도구', 'MECE', 'LISS', '백캐스팅'] },
    { title: '환경 분석', heads: ['SWOT', '5Forces', 'PEST', '7S Model', '3C', '4C', 'VRIO'] },
    { title: '선택·포지션', heads: ['BCG', 'STP', '선도자', '추격자', '병행자', 'TAM-SAM-SOM'] },
    { title: '성장·시장', heads: ['캐즘 이론', 'Lean Startup', 'Growth Hacking', 'SOS랩', 'Crowd Funding', 'Darwinian Sea', 'Death Valley', "Devil's river"] },
    { title: '표준', heads: ['De-facto standard', 'De-jure standard'] },
  ],
  '성과와 투자': [
    { title: '성과표', heads: ['BSC', 'IT BSC', 'SEM', 'OKR', 'VBM'] },
    { title: '투자·경제성', heads: ['IT ROI', '투자 성과평가', 'IT경제성 분석 기법', 'IT Productivity Paradox', 'Val IT'] },
    { title: '기술 가치', heads: ['기술 가치 평가', '지식재산권(IP)', '표준특허', 'FRAND 특허', 'DeepTech'] },
  ],
  '기획·거버넌스·규제': [
    { title: 'IT 기획', heads: ['ISP', 'ISMP', 'EA', '범정부 EA', 'ITA', 'ALM', 'IRM', 'ILM', 'IT 컨설팅 경영분석'] },
    { title: '거버넌스', heads: ['IT-Governance', 'Governance', 'ISO/IEC 38500', 'COBIT', 'IT-Compliance', 'ISO 31000'] },
    { title: 'ESG·규제', heads: ['ESG', 'CSR', 'ISO/IEC 26000', 'ISO 14000', 'ISO 14001', 'ISO 42001', 'RegTech', 'CTech', '규제 샌드박스', '지능정보화기본법'] },
  ],
  '프로세스와 업무시스템': [
    { title: '프로세스 혁신', heads: ['BPR', 'PI', 'BPM', 'BAM', 'BRE', 'WorkFlow', 'RPA', 'PDCA', 'ToC', '프로세스 마이닝', 'Lean 프로세스', '린경영'] },
    { title: 'ERP·생산', heads: ['ERP', 'ERP II', 'Composable ERP', 'MES', 'PLM', 'POP'] },
    { title: '통합·실시간', heads: ['RTE', 'EDA', 'EAI', 'ESB', 'EIP', 'EP', 'CRM', 'PRM'] },
  ],
  '운영과 연속성': [
    { title: 'ITSM·아웃소싱', heads: ['ITSM', 'ITIL 2', 'ITIL 3', 'ITIL 4.0', 'ITIL SVS', 'SLA', 'SLM', 'ISO 20000', 'CoE', 'eSCM', 'IT Outsourcing'] },
    { title: '연속성 계획', heads: ['BCP', 'BCM', 'BIA', 'RTO', 'RPO', 'RSO', 'RCO', 'DRP', 'ISO 22301'] },
    { title: '복구·가용', heads: ['DR(S)', 'DRaaS', 'HA', 'MTTF', 'MTBF', 'MTTR', '후향복구', '전향 복구'] },
  ],
  '조달과 제안': [
    { title: '제안 문서', heads: ['조달관리', 'RFI', 'RFP', 'SoW', 'Proposal', 'BABOK'] },
    { title: '공공·대가', heads: ['공공SW사업 과업변경 가이드라인', '소프트웨어사업 영향평가', '상용 소프트웨어 직접구매 제도', 'SW 분할 발주 중', '민간투자형 SW 사업 PPP'] },
    { title: '원가·기간', heads: ['Function Point', 'SW사업 대가산정 가이드', 'LOC 방법 하', '프로젝트 원가산정', 'SW 비용 산정 일반', '소프트웨어 개발사업의 적정 사업기간 산정 가이드', '인공지능(AI) 도입 방식에 의한 소프트웨어 개발비', '요율제 방식에 의한 소프트웨어 유지관리비'] },
  ],
  '거래·플랫폼·혁신': [
    { title: '금융·테크', heads: ['핀테크', '테크핀', '오픈 뱅킹', 'SWIFT Pay Later API', 'InsurTech', '인터넷전문은행', '간편결제', 'Xtech', '프롭테크', '에이블테크'] },
    { title: '거래·커머스', heads: ['Commerce', '소셜 커머스', 'Ambient Commerce', 'Data Commerce', 'e-Marketplace', 'MRO', '구독경제', '서비타이제이션', '공유경제', 'Gig Economy'] },
    { title: '플랫폼·전환', heads: ['비즈니스 플랫폼', '다면 플랫폼', 'Super App', 'MSP', 'xSP', 'ASP', 'Digital Transformation', 'CPND', 'Untact 정책', 'Digital Convergence', '디지털 카르텔', 'Big Blur', 'IT Ecosystem', '기술 수명 주기', '가트너 전략기술', 'LBS'] },
  ],
  '고객과 여론': [
    { title: '미디어·광고', heads: ['SNS', '광고', 'Programmatic Buying', '오피니언 마이닝', '다크패턴'] },
    { title: '참여·혁신', heads: ['디지털 리터러시', '라이프 해킹', '개방형 혁신', 'Crowdsourcing', '리빙랩', '시빅 해킹'] },
  ],
  '프로젝트로 끝낸다': [
    { title: '착수·조직', heads: ['프로젝트 관리', '프로그램 관리', '포트폴리오 관리', 'Stakeholder Management', 'PMO', '조직유형'] },
    { title: '범위·일정·원가', heads: ['Scope Management', 'WBS', 'Schedule Management', 'CPM', '일정단축기법', 'CCM', '원가관리', 'EVA', 'Resource Leveling'] },
    { title: '실행·사람', heads: ['품질관리', 'Resource Management', 'Communication Management', 'Procurement Management', 'Tuckman Ladder Model', '원격지 개발', 'Risk Management'] },
    { title: '통합·형상', heads: ['통합관리', '조정', 'SW 형상관리', '버전관리', 'Git', 'GitHub', '프로세스와 지식영역', 'ISO 21500', '프로젝트관리 6/7판'] },
  ],
  '공정과 방법론': [
    { title: '공정 모델', heads: ['SDLC', 'SW 공학', '폭포수 모델', '프로토타이핑 모델', 'MVP', '진화형 개발 모델', 'Spiral 모델', '증분형 개발 모델', '반복적 개발 모델', 'RAD'] },
    { title: '개발방법론', heads: ['구조적 개발방법론', '정보공학(IE) 방법론', 'SW 개발방법론', '객체지향 개발방법론', '객체지향 기법(특징)', '컴포넌트', 'CBD', 'Reuse', 'Reverse Engineering', 'Reengineering', 'Product Line', '함수형 언어', 'Python(파이썬) 언어'] },
  ],
  '애자일과 배포': [
    { title: '애자일 실천', heads: ['Agile', 'XP', 'SCRUM', 'Kanban', 'TDD', 'BDD', '핑퐁 프로그래밍', '페어 프로그래밍'] },
    { title: '배포·운영', heads: ['CI', 'CD', '배포', '무중단 배포', '데브옵스', 'DevSecOps', '노코드', 'Low Code', '리팩토링', '기술부채', 'SBOM', 'OSS', 'License', 'SSPL'] },
  ],
  '요구를 고정한다': [{ title: '요구·추적', heads: ['요구 공학', 'SRS', '비기능 요구사항', '요구사항추적표', '추적성', 'OCL'] }],
  '구조와 설계': [
    { title: 'UML 다이어그램', heads: ['UML', 'Class Diagram', 'Use Case Diagram', 'Activity Diagram', 'Sequence Diagram', 'Collaboration Diagram', 'State Diagram', 'Component Diagram', 'Stereotype'] },
    { title: '아키텍처', heads: ['SW Architecture', '아키텍트', 'Architecture 평가', 'SW Architecture Style', '모듈화', 'DDD', '도메인 공학', 'SOLID', 'AOP', '스프링', '스프링 부트', 'Monolithic', 'MSA', 'SOA', 'Service Mesh', 'SAGA 패턴', 'V-Diagram'] },
    { title: '디자인 패턴', heads: ['디자인패턴(생구행)', '생성 Pattern', '구조 Pattern', '행위 Pattern', 'Singleton Pattern', 'Factory Method Pattern', 'Abstract Factory Pattern', 'Adapter Pattern', 'Facade Pattern', 'Template Method Pattern', 'Strategy Pattern', 'Memento Pattern', 'MVC Pattern', 'MVVM Pattern'] },
  ],
  테스트: [
    { title: '테스트 기초', heads: ['Test 일반', 'Test Case', 'Test Process', '성능테스트', '동적 테스트', '정적 테스트', 'Peer-review', '코드 커버리지', '테스트 커버리지', '테스트 자동화'] },
    { title: '기법·유형', heads: ['Black Box 테스트 기법', 'White Box 테스트 기법', 'Pairwise Testing', 'McCabe', '회귀 테스트', 'Back-to-back testing', 'BMT', 'Compliance Test', '탐색적 테스트', '경험기반 테스트 기법', 'Test Charter', '리스크 기반 테스트', '실증성 테스트', 'A/B Test', 'AI 소프트웨어 품질 보증을 위한 테스트 기법'] },
  ],
  '품질·표준·감리': [
    { title: '품질 경영', heads: ['QM(품질관리)', 'QA', 'QC', 'Six Sigma', '소프트웨어 (기능) 안정(성)', 'GS 인증 중', 'SW 유지보수', 'Lehman 소프트웨어 변화'] },
    { title: '프로세스 표준', heads: ['CMMI', 'SPICE', 'A-SPICE', 'SP(Software Process) 인증', 'TMMi', 'ISO/IEC 29119', 'ISO 12207', 'ISO/IEC 25010', 'ISO 25000', 'ISO 14598', 'ISO 25041', 'ISO 25051', 'ISO 9000', 'ISO 12119'] },
    { title: '감리·제도', heads: ['정보시스템 감리 전체', '지능정보기술 감리 실무 가이드', 'FTA', 'FEMA', 'HAZOP', 'STPA', 'IT직무제', 'SW산업 진흥법(개정안)', 'SW 육성 방안', '기타 SW중심사회'] },
  ],
  '화면과 연결': [
    { title: 'UX·화면', heads: ['UX', 'UI', '직감기술', '기술수용모델', '웹 접근성(WA)', '전자정부 웹사이트 품질관리지침', '반응형 웹', '성능 향상', '모바일 앱', '하이브리드 앱'] },
    { title: '웹 기술', heads: ['HTML5', 'DOM', 'SAX', 'XML', 'DTD', 'XML Schema', 'AJAX', 'JQuery', 'Cookie', '웹', 'Node.js'] },
    { title: 'API·시맨틱', heads: ['REST', 'RESTful 서비스', 'API', 'Open API', 'SOAP', 'Web Service', 'Mashup Service', 'Ontology', 'RDF', 'Semantic Web GPT', 'Folksonomy', 'Web 2.0', 'Web 3.0', 'Web 4.0', '검색서비스 구조', 'QR 코드', '인포그래픽스'] },
  ],
  '클라우드와 가상화': [
    { title: '클라우드 형태', heads: ['Cloud Computing', 'Public Cloud', 'Private Cloud', 'Hybrid Cloud', '멀티클라우드', '인터클라우드', '주권(Sovereign Cloud)', 'XaaS', 'CSP', 'CSB', 'Cloud native', '클라우드 전환'] },
    { title: '가상화·컨테이너', heads: ['가상화', 'Hypervisor', 'VM(M)', '컨테이너', '도커', '쿠버네티스', 'Container Orchestration', 'LXC', 'Open Stack', 'Converged Infrastructure', 'SDDC', 'SDx(SDE)', 'NaaS'] },
    { title: '분산·서버리스', heads: ['Serverless Computing', 'Fog Computing', 'Grid Computing', 'Utility Computing', 'Autonomic Computing', 'Intermittent Computing', 'In-Memory Data Grid', '가상화 취약점 및 대응방안', '클라우드 취약점 및 대응'] },
  ],
  '도시·이동': [
    { title: '도시·위치', heads: ['스마트시티', 'u-City', 'GIS', 'LBS', 'Geofencing', 'Context Aware Computing', 'Ubiquitous Computing', 'ITS', 'C-ITS'] },
    { title: '자동차·드론', heads: ['스마트카', 'ADAS', 'V2X', 'IoV(V2X)', 'AUTOSAR', 'CAN', 'Telematics', 'ASIL', 'ISO 26262', 'IEC 61508', 'RADAR', 'LIDAR', 'GPS', 'D-GPS', 'HUD', 'UAM', 'Drone'] },
    { title: '영상·XR', heads: ['영상처리', '컴퓨터 비전', '지능형 영상처리', 'AR', 'VR', 'MR', 'XR', 'HMD', 'Wearable Computer', '360도 카메라', 'HDR', 'OLED'] },
  ],
  '건강·제조·에너지': [
    { title: '헬스케어', heads: ['Healthcare', 'EMR', 'HIS', 'PACS', 'PHR', 'HL7', 'DICOM', 'u-Health', 'Smart Health', 'Mobile Health 플랫폼', 'OCS', 'LAS'] },
    { title: '공장·에너지', heads: ['스마트공장', '인더스트리 4.0', 'CPS', 'Digital Twin', '3D Printing', 'SCADA', 'ICS', 'DCS', '스마트 그리드', 'AMI', 'ESS', 'BEMS', 'FEMS'] },
  ],
  '블록체인·가상세계': [
    { title: '블록체인', heads: ['블록체인', '비트코인', 'XRP', 'Consensus Algorithm', '블록체인 트릴레마', '오라클 문제', 'HyperLedger', '디파이(DeFi)', 'NFT', 'DID', 'CBDC'] },
    { title: '에이전트·윤리', heads: ['Metaverse 윤리', 'Agentic AI', 'Agent'] },
  ],
  '생활·교육·미디어': [
    { title: '식별·미디어', heads: ['RFID', 'EPC', 'ONS', 'Mobile RFID', 'RFID 프라이버시', 'IPTV', 'Digital Signage', 'NLP', '음성데이터 처리', '음성데이터 마이닝'] },
    { title: '교육·정부', heads: ['MOOC', 'e-Learning', 'Flipped Learning', 'Blended Learning', 'PBL', '디지털 플랫폼 정부', '디지털 역기능'] },
  ],
  '망의 층과 주소': [
    { title: '링크·LAN', heads: ['L2', 'Data Link Layer', 'Ethernet', 'IEEE 802.3', 'MAC 주소', 'Ethernet Switch', 'CSMA/CD', 'CSMA/CA', 'CA', 'LAN', 'ADN', '스위치 이중화'] },
    { title: '네트워크·주소', heads: ['L3', 'OSI 7 Layer', 'ISO 7498', 'NW 프로토콜의 3가지 요소', 'Service Primitive', 'Network 개요', 'Zing', 'IPv4', 'IPv6', 'CIDR', 'Subnetting', 'Supernetting', 'VLSM', '정적 라우팅', '동적 라우팅', '라우팅 테이블 관리', '라우팅 프로토콜(컴)', 'Link State Algorithm', '내부 라우팅', '외부 라우팅'] },
    { title: '전송', heads: ['L4', '인터넷프로토콜(TCP/IP)', 'TCP 흐름제어', 'TCP 혼잡제어', 'TCP 오류제어', 'Sliding Window', 'ARQ', 'SCTP', '포트번호', 'TCP 소켓 통신', '패킷 교환', 'Circuit', '전용방식', '비전용방식'] },
  ],
  '품질·이름·응용': [
    { title: '품질·트래픽', heads: ['QoS', 'DiffServ', 'IntServ', 'Traffic Shaping', 'Traffic Policing', 'Queue 관리', '망중립성'] },
    { title: '이름·응용', heads: ['DNS', 'CDN', 'GSLB', 'HTTP/2', 'HTTP/3', '전자메일', 'VoIP', 'IMS', 'SDP', 'Named Data Networking', 'SNMP', 'NMS'] },
  ],
  '무선·이동통신': [
    { title: 'Wi-Fi·이동망', heads: ['WLAN', 'Wi-Fi 6', 'Wi-Fi 6E', 'Wi-Fi 7', 'OFDMA', '이동통신', 'LTE', 'LTE-X', 'LTE-R', 'LTE-U', 'PS-LTE', '5G', '6G', 'NR', 'FDD', 'MC', 'SON', 'LEO', 'e-Call'] },
    { title: '근거리·변조', heads: ['Bluetooth', 'NFC', 'UWB', '무선충전기술', 'OFDM', 'QAM', '디지털변조', '아날로그변조', 'PCM', '펄스변조', 'DSSS', 'Channel Coding', 'Source Coding', 'Line Coding', 'Types of communication(Multicast)'] },
  ],
  사물인터넷: [
    { title: 'IoT 프로토콜', heads: ['IoT', 'IoE', 'WoT', 'MQTT', 'CoAP', 'XMPP', 'LwM2M', 'M2M', '인터네트워킹', 'IoT 표준'] },
    { title: '저전력·차량', heads: ['NB-IoT', 'LPWAN', 'LoRa', 'Zigbee', 'WPAN', 'WBAN', 'Matter', '스마트 홈', 'Smart Fish Farm', 'V2V', 'C-V2X', 'WAVE'] },
  ],
  '소프트웨어 정의·변조': [
    { title: 'SDN·오버레이', heads: ['SDN', 'OpenFlow', 'NFV', 'SD-WAN', 'ORAN', 'MPLS', 'Overlay Network', '오버레이(네트워크)', '토르 네트워크(Tor NW)', 'Ad-hoc Network'] },
    { title: '오류 제어', heads: ['오류 제어(BEC)', '오류 제어(FEC)', 'CRC', 'Hamming code'] },
  ],
  암호: [
    { title: '대칭·공개키', heads: ['암호 공격기법', 'DES', 'Triple DES', 'D-DES', '블록암호화(운영방식)', 'AES', 'SEED', 'RSA', 'ECC', '디피헬만', '전자 봉투(디지털 봉투)', '암호화', '암호화 분류'] },
    { title: '해시·양자·모델', heads: ['해시 함수(암호학적)', 'MDC', 'MAC', '양자 특성', '양자 컴퓨팅', "Shor's algorithm", 'PQC', '양자암호화', '동형암호화', 'Zero knowledge proof', '큐비트', 'BLP', 'BIBA 모델'] },
  ],
  '신원·인증': [
    { title: '서명·인증서', heads: ['전자 서명', '이중 서명', '인증서', '공인인증서', '공동인증서', '사설인증서', '공인인증서 폐지법', '모바일 신분증', 'PKI', 'PMI'] },
    { title: 'SSO·생체', heads: ['인증', 'IAM', 'EAM', 'LDAP', 'SSO', 'Oauth', 'AAA', 'FIDO 2.0', 'FIDO UAF', 'FIDO U2F', '생체인식'] },
  ],
  '웹·앱 위협': [
    { title: 'OWASP·코딩', heads: ['OWASP', 'OWASP Top 10', 'Secure Coding', 'CWE', 'Buffer overflow', 'XSS', 'CSRF', 'SQL-Injection', 'Web Shell', 'SSRF', '생성형 언어모델 취약점/대응', 'OWASP LLM Top 10'] },
  ],
  '경계와 방어': [
    { title: '방화벽·망', heads: ['Firewall', 'DMZ', 'NAT', 'IP Masquerade', 'UTMS', 'VPN', 'SSL', 'Tunneling', 'IP', 'IPSec', 'WAF', '망분리', '인터넷 뱅킹', 'VDI', 'DaaS', 'AC'] },
  ],
  '탐지와 대응': [
    { title: '탐지·관제', heads: ['IDS', 'IPS', 'WIPS', 'SIEM', 'ESM', 'SOAR', '오미공패', '악성코드 탐지기술', '샌드박스', '화이트박스', 'DLP', 'End Point 보안', 'FDS'] },
    { title: '공격·악성', heads: ['APT', '대응방법', '취약점', 'CVE', 'Exploit 공격', '오픈소스 보안취약점', 'Hacking', 'Stuxnet', 'DDoS', 'DoS', 'Ransomware', 'RaaS', '악성프로그램', 'Phishing', 'Active Phishing', 'Pharming', 'Spoofing', '사회공학공격기법', 'Sniffing', 'ARP', 'Rainbow Table Attack', 'ML 적대적 공격', 'C&W', 'TEE', '프라이버시 보호모델', '사이버대피소', '데이터 안심구역', '소프트웨어 난독화', '산업제어시스템 취약점 및 대응', 'SRM', 'Digital Forensic'] },
  ],
  '포렌식·특수위협': [
    { title: '포렌식', heads: ['포렌식 데이터', '아티팩트', 'Anti-Forensic', '스마트폰 포렌식', 'BPF 백도어', 'DRM', 'Finger Printing', 'Water Marking'] },
    { title: '특수 영역', heads: ['홈네트워크의 보안 취약점', '바이오 보안토큰', '얼굴인식 알고리즘', '물리적 보안', '드론의 보안위협, 대응방안', '메타버스 취약점 및 대응방안', 'Smart Car', '사이버 테러', 'ATT&CK Matrix'] },
  ],
  '개인정보와 체계': [
    { title: '체계·인증', heads: ['보안 개요', 'ISMS', 'ISMS-P', 'PIMS', 'ISO 27000', 'ISO 27001', 'ISO 27017', 'ISO 27018', 'CC(ISO/IEC 15408)', '제로 트러스트 보안 모델', 'PbD'] },
    { title: '개인정보', heads: ['개인정보보호법', '개인정보 보호기술', '개인정보영향평가', 'GDPR', 'PIPL', '가명처리', '익명처리', '익명화 기법', '개인정보 비식별화조치 가이드라인', '개인정보의 안전성 확보조치기준', '개인정보 안심구역', '데이터 3법', 'Mydata', '개인정보 침해기술', 'INDECS', 'DOI'] },
  ],
  '데이터 모델': [
    { title: '개념·표기', heads: ['개논물', '외개내', 'ER 모델', '엔티티', '속성', 'Relationship', '식별관계', '비식별 관계', 'Chen Notation', 'Baker Notation', 'IE Notation', 'CRUD Matrix', '연결함정', '데이터 모델링', '데이터 독립성'] },
    { title: '정규화·제약', heads: ['정규화', '암스트롱 공리', 'Functional Dependency', '1차 정규화', '2차 정규화', '3차 정규화', 'BCNF', '4차 정규화', '5차 정규화', '반정규화', '키의 종류', '데이터 무결성', '데이터 무결성 제약 조건', '릴레이션 무결성 규칙/제약', 'Relation', 'Anomaly', 'Join 연산', '관계대수', 'OR(Object-Relational)Mapping'] },
  ],
  '거래와 회복': [
    { title: '트랜잭션', heads: ['ACID', 'Transaction', 'TCL', 'Isolation Level', '팬텀 충돌'] },
    { title: '동시성·회복', heads: ['Lock', '2PL', 'MVCC', 'Timestamp', 'Validation', '동시성 제어', '2PC', 'ARIES', '데이터 회복(회로체크)', '갱현모연(LDIC)'] },
  ],
  'BI·마이닝': [
    { title: 'BI·DW', heads: ['BI', 'BI 2.0', 'BI 3.0', 'DW', 'OLAP', '다차원모델링', 'Data Visualization', 'Data Science', '데이터 사이언티스트'] },
    { title: '마이닝', heads: ['Data Mining', 'CRISP-DM', 'SEMMA', '이상치 결측치', 'Text 마이닝', 'Web 마이닝', '연관규칙', '지지도', '신뢰도', '향상도', 'Apriori 알고리즘', 'K-평균 알고리즘', 'Ensemble', 'Bagging', 'Boosting', 'Random Forest'] },
  ],
  'DB 운영·확장': [
    { title: 'SQL·엔진', heads: ['DB 개요', 'DB 특징', 'SQL', 'DDL', 'DML', 'DCL', 'Data Language', '정적 SQL', '동적 SQL', 'SQL문의 처리 단계', 'Optimizer', 'RDBMS', 'ORDBMS', 'NewSQL', 'SQLite', 'Embedded DB', 'Web-DB 연동'] },
    { title: '인덱스·확장', heads: ['Index', '인덱스 종류', 'Bitmap Index', 'Table Partitioning', 'DB Partitioning', '샤딩', '카디넬러티', 'DB 리플리케이션', 'Query Offloading', 'DB 고가용성 (HA) 관리', 'DB 성능 개선 방안', 'Spatial DB', '병렬데이터베이스'] },
    { title: 'NoSQL·스키마', heads: ['NoSQL', 'NoSQL 유형(4)', 'Graph Database', '정형', '반정형', '비정형', '분산 DB', 'CAP Theorem', 'PACELC(파셀크) 이론', 'OLTP', 'TPC', 'SPEC', 'HW 용량산정', '로우 기반 DBMS', '칼럼 기반 DBMS', 'Star Schema', 'Snowflake Schema', '메인 메모리 DB', 'Hybrid MMDBMS'] },
  ],
  '빅데이터 처리': [
    { title: '특성·저장', heads: ['Big Data', '3V', '4V', '6V', '스마트 데이터', 'HDFS', 'Hadoop 2.0', 'Hadoop 3.0', 'Data Lake'] },
    { title: '처리·아키텍처', heads: ['Apache Spark', 'Storm', '아파치 카프카', 'Lambda 아키텍처', 'Kappa 아키텍처', 'Big Data 보안', '빅데이터 감리', '빅데이터 모델 모델 평가', '빅데이터 구축 로드맵'] },
  ],
  '데이터 거버넌스': [
    { title: '역할·표준', heads: ['Data Governance', 'DA', 'DBA', 'MDM', '메타데이터', '데이터 표준화', '데이터 품질 관리', 'Data Profiling', '데이터 이력관리', '기본 용어 정리'] },
    { title: '공공·법', heads: ['공공데이터', '공공데이터 품질인증', '공공데이터베이스 표준화 관리 매뉴얼', 'LOD', 'CKAN', '디지털 큐레이션', '데이터 산업법', '데이터베이스 보안', '다크 데이터/각 유형', 'R', 'DB 감리'] },
  ],
  '학습 종류와 고전 ML': [
    { title: '학습 종류', heads: ['AI', '기계 학습(ML)', '감독학습', '무감독학습', '자기지도학습', 'Reinforcement Learning', 'Q-learning', 'MCTS', '데이터 레이블링', '신경망 분석'] },
    { title: '고전 모델', heads: ['SVM', 'KNN', 'Clustering', 'Clustering Analysis', 'DBSCAN', 'PCA', '차원 축소', '오토인코더', 'Parameter', 'Dropout', 'ReLU', 'sigmoid', 'Overshooting'] },
  ],
  '신경망과 딥러닝': [
    { title: '신경망 기초', heads: ['Perceptron', 'XOR 문제', '활성화 함수', '인공신경망', '딥러닝', 'Feed Forward 모델', '다층 신경망 분석(MNN)', '기울기소실 문제', '기울기 폭주'] },
    { title: '대표 구조', heads: ['CNN', 'RNN', 'LSTM', 'GRU', '트랜스포머', 'MoE', 'GAN', 'DGAN', 'DCGAN', 'Experts system', 'Fuzzy Theory', '유전자 알고리즘(GA)'] },
  ],
  '맞추기와 평가': [
    { title: '학습 조절', heads: ['Hyperparameter', 'AutoML', 'No Code', '손실 함수', 'Optimization Algorithm', '역전파', '경사하강법', 'SGD', '드롭아웃', '과적합(Overfitting) 문제', 'Underfitting 문제'] },
    { title: '평가 지표', heads: ['정밀도', '재현율', 'F1 Score', 'ROC', '벤치마크 데이터셋'] },
  ],
  '말과 생성 서비스': [
    { title: '언어 모델', heads: ['LLM', 'sLLM', 'Multimodal LLM', 'ChatGPT', '챗봇', '자연어 모델', '임베딩(Embedding) 기술', 'NMT', 'TDM(단어 문서 행렬)', 'TF-IDF(단어 빈도수)'] },
    { title: '활용', heads: ['RAG', 'Prompt Engineering', 'TEXT2SQL', 'MCP', 'LLMOps', '추천시스템', '협업필터링', '유사도'] },
  ],
  '플랫폼·운영·책임': [
    { title: '하드웨어·운영', heads: ['TPU', '지능형 반도체', 'Blackwell', '튜링 테스트', 'TensorFlow', 'One-hot Encoding', 'Softmax', '기계학습 운영화', '모델옵스', 'AIOps', 'AI 플랫폼', '인공지능 소프트웨어 개발 프로세스', '지식 증류', '연합학습', '양자 머신러닝', '딥뷰', '인공지능 데이터 처리'] },
    { title: '책임·제도', heads: ['AI 윤리', '인공지능 신뢰성', '인공지능 신뢰성 인증', 'AI 기본법', 'AI 법', 'AI Act', 'AI Goverance', 'AI 지침', 'CAT', '범용 AI', '인공지능 파운데이션 모델', '초거대 AI', 'Technological singularit', '공공부문 초거대 AI 도입, 활용 가이드라인', 'Chapter XI. 인공지능과 사회 활용 미래전망', '딥페이크', '개인정보보호 자율점검표', '인공지능 학습용 데이터 품질관리 가이드라인'] },
  ],
  '성능 법칙': [{ title: '법칙 모음', heads: ['법칙 일반', '무어의 법칙', '길더 법칙', '코어스 법칙', '암달의 법칙', '구스타프슨의 법칙', '멧칼프 법칙', '사노프의 법칙', '리드의 법칙', '눈덩이 효과'] }],
  '프로세서와 병렬': [
    { title: '구조·명령', heads: ['Von Neumann 컴퓨터 구조', '하바드 아키텍처', 'CPU', '명령어', '인출', '실행', 'CPU Major State', '주소지정방식', '고정배선 방식', '마이크로 프로그래밍 방식', 'HW구현기법', 'CISC', 'RISC', 'EISC', '명령어 구성 방식에 따른 분류', 'Pipeline', 'Pipeline 해저드', 'Write-Cliff', 'MESI'] },
    { title: '병렬·가속', heads: ['병렬처리', '병렬 컴퓨터', '병렬 컴퓨터 분류', 'Flynn의 컴퓨터 분류', 'GPU', 'GPGPU', '멀티 GPU', 'CUDA', 'Neuromorphic Chip', 'In-Memory Computing', '결함허용 컴퓨터(FTS)', 'DMA', 'Mapping', 'IDC/TIA-942', '운영환경 장애 유형', '운영환경 장애 예방', '오토마타'] },
  ],
  메모리: [
    { title: '계층·캐시', heads: ['메모리 계층구조', '메모리 관리', '비메모리', 'Cache Memory', 'Cache Coherence', '주기억장치', '가상기억장치', '메모리 공유에 따른 분류'] },
    { title: '소자·확장', heads: ['SDRAM', 'DDR', 'DDR2', 'HBM', 'PIM', 'MRAM', 'FeRAM', 'CXL'] },
  ],
  저장장치: [
    { title: '플래시·RAID', heads: ['SSD', '보조기억장치', 'Flash Memory', 'FMD', 'SLC', 'MLC', 'TLC', 'QLC', 'RAID'] },
    { title: '연결', heads: ['DAS', 'NAS', 'SAN'] },
  ],
  '소프트웨어 뼈대': [{ title: '프레임워크', heads: ['Chapter VI. Framework', 'Spring Framework', '(전자정부프레임워크)', 'IoC', 'DI', 'Android Architecture', 'JVM(GC)'] }],
  '문제를 푸는 틀': [
    { title: '평가·전략', heads: ['알고리즘', 'O-Notation', '알고리즘 평가 방법', '분할 정복', '탐욕법(Greedy) 알고리즘', '동적계획법', '재귀 알고리즘', '백트래킹', 'Fibonacci(피보나치) 수열'] },
    { title: '대기', heads: ["Little's Law", 'Queuing Theory(사례)'] },
  ],
  '정렬과 그래프': [
    { title: '정렬', heads: ['정렬', 'Bubble Sort', 'Selection Sort', 'Insertion Sort', 'Shell Sort', 'Quick sort'] },
    { title: '탐색·최단', heads: ['그래프', 'Depth First Search', 'Breadth First Search', '최단 경로 탐색', 'Dijkstra 알고리즘', 'Bellman-Ford 알고리즘', 'A* 알고리즘', 'Floyd-Warshall 알고리즘'] },
    { title: '신장 트리', heads: ['최소 신장 트리(MST)', 'Prim 알고리즘', 'Kruskal 알고리즘'] },
  ],
  '압축과 해시': [
    { title: '압축', heads: ['압축기술', 'Huffman Coding', 'RLE', '정지 화상', '동영상 압축 표준', 'MPEG', 'H.264', 'HEVC', 'MPEG-H', 'ITU 표준'] },
    { title: '해시', heads: ['해시 종류', 'Hash Function 2개 구분', '해시 충돌 해결방안'] },
  ],
  '프로세스와 스케줄': [
    { title: '시작·커널', heads: ['OS', '커널', '부트로더', '부트스트래핑', '운영체제 특권레벨', 'System call', '시스템 호출', '인터럽트', 'ISR', 'IVT', '인터럽트의 종류', 'PCB', 'Five-State Model', '문맥교환', '문맥 교환 일부', 'Dispatch'] },
    { title: '스케줄', heads: ['선점', '비선점', 'FCFS', 'SJF', 'Shortest Remaining Time', 'Round Robin', 'HRN', 'Priority Scheduling', 'Multi-level Queue', 'Multi-level Feedback Queue'] },
    { title: '실시간·스레드', heads: ['RM', 'Rate Monotonic Scheduling', 'EDF', 'Earliest Deadline First', 'Deadline Scheduling', 'RTOS', 'Embedded OS', 'Embedded System', 'Thread', 'TCB', 'Multithreading', 'IPC', '비동기 프로세스', '타임 서버', '에션바흐', 'GC', 'Secure OS', 'Watchdog timer', 'Web OS'] },
  ],
  '잠금과 교착': [
    { title: '동기화', heads: ['임계영역', '상호배제', 'Semaphore', 'Counting Semaphore', 'Binary Semaphore', '모니터', 'Spin Lock', '우선순위 역전'] },
    { title: '교착', heads: ['Deadlock', 'Livelock', 'Wait-die', 'Wound-wait', '은행가 알고리즘'] },
  ],
  '운영체제 메모리': [{ title: '지역성·스래싱', heads: ['Locality', 'Working-Set) 모델', 'Thrashing', 'PFF'] }],
  '디스크와 파일': [
    { title: '디스크 스케줄', heads: ['디스크 스케줄링(추가)', '스캔(scan)', 'Look', 'C-SCAN', 'C-Look', 'N-step SCAN', 'SSTF', 'SLTF'] },
    { title: '파일·I/O', heads: ['Inode', '파일접근제어', 'umask', '/etc/passwd 파일', 'Synchronous blocking I/O', 'Asynchronous non-blocking I/O'] },
  ],
  '선형으로 담는다': [{ title: '선형 구조', heads: ['배열', 'Linked List', 'Stack', 'Queue', 'Priority Queue', 'MLL'] }],
  '트리로 찾는다': [
    { title: '이진·균형', heads: ['Binary Tree', 'Binary Search Tree', 'AVL Tree', 'Heap', 'T-Tree', '10 Tree'] },
    { title: '디스크·공간', heads: ['B-Tree', 'B+ Tree', 'B* Tree', '다차원 색인구조', 'R-Tree', 'R+ Tree', 'R* Tree', 'Hilbert R-Tree'] },
  ],
  '수식과 순회': [{ title: '표기·순회', heads: ['중위표기법', '후위표기법', '순회 방법'] }],
};

function keyOf(head: string) {
  return head.toLowerCase().replace(/\s+/g, '');
}

function splitGroup(title: string, lines: SkimLine[]): SkimChunk[] {
  const recipes = CHUNKS[title];
  if (!recipes?.length) {
    const size = 7;
    const chunks: SkimChunk[] = [];
    for (let i = 0; i < lines.length; i += size) {
      chunks.push({ title: `${i / size + 1}구역`, lines: lines.slice(i, i + size) });
    }
    return chunks;
  }

  const byKey = new Map(lines.map((line) => [keyOf(line.head), line]));
  const used = new Set<string>();
  const chunks: SkimChunk[] = [];

  for (const recipe of recipes) {
    const chunkLines: SkimLine[] = [];
    for (const head of recipe.heads) {
      const line = byKey.get(keyOf(head));
      if (!line || used.has(keyOf(head))) continue;
      used.add(keyOf(head));
      chunkLines.push(line);
    }
    if (chunkLines.length) chunks.push({ title: recipe.title, lines: chunkLines });
  }

  const rest = lines.filter((line) => !used.has(keyOf(line.head)));
  if (rest.length) chunks.push({ title: '그 밖의 말', lines: rest });
  return chunks;
}

function buildPieces(parts: SkimPart[]): SkimPiecePart[] {
  return parts.map((part) => ({
    title: part.title,
    groups: part.groups.map((group) => ({
      title: group.title,
      chunks: splitGroup(group.title, group.lines),
    })),
  }));
}

export const study3SkimPieces: SkimPiecePart[] = buildPieces(study3Skim);

export const study3SkimPieceCount = study3SkimPieces.reduce(
  (sum, part) => sum + part.groups.reduce((inner, group) => inner + group.chunks.reduce((n, chunk) => n + chunk.lines.length, 0), 0),
  0,
);
