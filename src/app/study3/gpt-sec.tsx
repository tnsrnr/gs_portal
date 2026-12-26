'use client';

import { ArrowDown, B, Bullets, Divider, GtpDialog, P, Table, Title } from './gtp-datastructure';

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

function Pipe({ steps }: { steps: { bg: string; color?: string; title: string; detail?: string; note?: string }[] }) {
  return (
    <div className="flex flex-col gap-2 rounded-xl border border-[#e5e5e5] p-3">
      {steps.map((step, index) => (
        <div key={step.title} className="flex flex-col gap-2">
          {index > 0 && (
            <div className="flex flex-col items-center gap-1">
              <ArrowDown />
              {steps[index - 1].note && <p className="text-[12px] leading-5 text-[#5d5d5d]">{steps[index - 1].note}</p>}
            </div>
          )}
          <FlowStep bg={step.bg} color={step.color || '#5d5d5d'} title={step.title} detail={step.detail} />
        </div>
      ))}
    </div>
  );
}

export function GptSecDialog({ onClose }: { onClose: () => void }) {
  return (
    <GtpDialog label="gpt 디지털시큐리티 흐름 설명" onClose={onClose}>
      <Title size="xl">6. 디지털시큐리티</Title>
      <P>디지털시큐리티는 정보자산과 정보시스템을 외부의 공격, 내부의 오남용, 정보 유출 및 데이터 변조로부터 보호하는 기술과 관리 체계를 학습하는 영역이다.</P>
      <P>
        정보관리기술사 관점에서는 단순히 암호 알고리즘이나 해킹 기법을 암기하는 것이 아니라,{' '}
        <B>무엇을 보호하고, 누구를 신뢰하며, 어떻게 접근을 통제하고, 공격을 어떻게 탐지·대응하며, 최종적으로 어떤 관리체계로 보호할 것인가</B>를 이해해야 한다.
      </P>
      <Bullets
        items={[
          '163개 · 7칸',
          '핵심 목표: 기밀성(Confidentiality), 무결성(Integrity), 가용성(Availability)',
          '핵심 관점: 기술적 보안 + 관리적 보안 + 물리적 보안',
        ]}
      />

      <Title size="lg">1. 디지털시큐리티 전체 학습 흐름</Title>
      <P>디지털시큐리티는 다음과 같은 순서로 이해하면 된다.</P>
      <div className="flex flex-col gap-3 rounded-xl border border-[#e5e5e5] p-3">
        <p className="text-center text-[16px] font-semibold leading-7 text-[#0d0d0d]">정보보호 전체 흐름</p>
        <FlowStep bg="#E7F0FC" color="#244C79" title="① 암호 — 데이터를 보호한다" detail="암호화 · 해시 · 전자서명 · 양자내성암호" />
        <ArrowDown />
        <FlowStep bg="#E8F3EB" color="#285C3B" title="② 신원·인증 — 사용자를 확인한다" detail="인증 · PKI · IAM · SSO · MFA · FIDO" />
        <ArrowDown />
        <FlowStep bg="#F2ECFA" color="#63448B" title="③ 웹·앱 위협 — 소프트웨어를 보호한다" detail="OWASP · SQL Injection · XSS · CSRF · Secure Coding" />
        <ArrowDown />
        <FlowStep bg="#FCF0E5" color="#80501D" title="④ 경계와 방어 — 네트워크를 보호한다" detail="Firewall · VPN · IPSec · WAF · 망분리 · DMZ" />
        <ArrowDown />
        <FlowStep bg="#FCEBEC" color="#873C42" title="⑤ 탐지와 대응 — 공격을 찾아 차단한다" detail="IDS · IPS · SIEM · SOAR · APT · DDoS · 랜섬웨어" />
        <ArrowDown />
        <FlowStep bg="#EAF2F3" color="#315C61" title="⑥ 포렌식·특수위협 — 사고를 조사하고 새로운 위협에 대응한다" detail="Digital Forensic · IoT · 드론 · 자율주행차 · ATT&CK" />
        <ArrowDown />
        <FlowStep bg="#F1F0E9" color="#625C3C" title="⑦ 개인정보와 체계 — 조직 전체의 보안을 관리한다" detail="ISMS-P · ISO 27001 · 개인정보보호법 · GDPR · Zero Trust" />
        <FlowStep bg="#f4f4f4" color="#5d5d5d" title="최종 목표" detail="정보자산의 기밀성 · 무결성 · 가용성 확보" />
      </div>
      <P>이 흐름은 다음과 같은 질문으로 연결된다.</P>
      <Bullets
        ordered
        items={[
          '데이터를 어떻게 안전하게 만들 것인가?',
          '데이터를 사용하는 사람이 누구인지 어떻게 확인할 것인가?',
          '시스템 자체의 취약점은 어떻게 막을 것인가?',
          '외부 네트워크의 침입을 어떻게 차단할 것인가?',
          '침입이 발생하면 어떻게 탐지하고 대응할 것인가?',
          '사고가 발생한 이후 증거를 어떻게 확보하고 분석할 것인가?',
          '이러한 모든 활동을 조직 차원에서 어떻게 관리할 것인가?',
        ]}
      />
      <Divider />

      <Title size="lg">2. 영역별 상세 학습</Title>

      <Title size="md">① 암호 — 데이터를 보호한다</Title>
      <P>
        <B>핵심 질문: 데이터가 유출되더라도 내용을 알아볼 수 없게 하려면 어떻게 해야 하는가?</B>
      </P>
      <P>암호는 정보보호의 가장 기본적인 기술이다.</P>
      <P>데이터를 암호화해 외부인이 내용을 읽지 못하게 하고, 해시와 전자서명을 이용해 데이터의 위변조 및 송신자의 진위를 확인한다.</P>

      <Title size="md">1) 암호의 기본 구조</Title>
      <Pipe
        steps={[
          { bg: '#f4f4f4', title: '평문 (Plaintext)', detail: '원본 데이터', note: '암호화 + 암호키' },
          { bg: '#E7F0FC', color: '#244C79', title: '암호문 (Ciphertext)', detail: '외부인이 읽을 수 없는 데이터', note: '복호화 + 복호키' },
          { bg: '#f4f4f4', title: '평문 복원' },
        ]}
      />

      <Title size="md">2) 암호화의 종류</Title>
      <Table
        head={['구분', '핵심 개념', '대표 기술']}
        rows={[
          ['대칭키', '암호화·복호화에 같은 키 사용', 'AES, DES, SEED'],
          ['공개키', '공개키와 개인키를 사용', 'RSA, ECC'],
          ['해시', '단방향으로 고정 길이 값 생성', 'SHA-256'],
          ['MAC', '비밀키로 무결성과 인증 확인', 'HMAC'],
          ['전자서명', '개인키로 서명, 공개키로 검증', 'RSA, ECDSA'],
        ]}
      />
      <P>이 다섯 가지는 역할을 구분해야 한다.</P>
      <Bullets
        items={[
          '대칭키: 빠른 데이터 암호화',
          '공개키: 키 교환, 암호화, 전자서명',
          '해시: 데이터 변경 여부 확인의 기초',
          'MAC: 키를 공유한 주체 간 메시지 인증',
          '전자서명: 서명자 확인과 무결성 및 부인방지 지원',
        ]}
      />

      <Title size="md">3) 주요 암호 알고리즘</Title>
      <Table
        head={['기술', '이해해야 할 핵심']}
        rows={[
          ['DES', '56비트 키, 16라운드, 현재는 안전하지 않음'],
          ['3DES', 'DES를 세 번 적용, 현재는 사용 중단 방향'],
          ['AES', '128비트 블록, 128·192·256비트 키'],
          ['SEED', '국내 표준 대칭키 블록암호'],
          ['RSA', '소인수분해의 계산적 어려움'],
          ['ECC', '타원곡선 이산로그 문제'],
          ['Diffie-Hellman', '공유 비밀키 합의'],
          ['동형암호', '암호문 상태에서 연산 수행'],
          ['PQC', '양자컴퓨터 공격에 대비한 암호'],
        ]}
      />
      <P>특히 암기할 것은 다음과 같다.</P>
      <Bullets
        items={[
          'AES: 대칭키 암호의 대표',
          'RSA: 소인수분해',
          'ECC: 타원곡선',
          'Diffie-Hellman: 키 합의',
          'Shor 알고리즘: RSA 등 기존 공개키 암호 위협',
          'PQC: 양자컴퓨터 시대의 암호 대응',
        ]}
      />

      <Title size="md">4) 암호의 발전 방향</Title>
      <P>기존 암호 기술은 양자컴퓨터의 등장으로 새로운 위협을 받고 있다.</P>
      <div className="flex flex-col gap-2 rounded-xl border border-[#e5e5e5] p-3">
        <p className="text-[16px] font-semibold leading-7 text-[#0d0d0d]">기존 암호의 한계와 발전</p>
        <FlowStep bg="#f4f4f4" color="#5d5d5d" title="RSA · ECC" detail="소인수분해 및 이산로그 문제에 기반" />
        <ArrowDown />
        <FlowStep bg="#FCEBEC" color="#873C42" title="양자컴퓨터 등장" detail="Shor 알고리즘으로 기존 공개키 암호 위협" />
        <ArrowDown />
        <FlowStep bg="#E8F3EB" color="#285C3B" title="PQC 및 양자보안 기술" detail="양자내성암호 · 양자키분배 · 암호 민첩성" />
      </div>
      <P>여기서 양자암호와 양자내성암호는 다르다.</P>
      <Bullets
        items={[
          'PQC: 일반적인 컴퓨터 환경에서도 실행할 수 있는 양자내성 수학 기반 암호',
          'QKD: 양자역학적 특성을 이용해 암호키를 안전하게 분배하는 기술',
        ]}
      />
      <P>
        <B>기술사 핵심:</B> 암호 알고리즘의 종류를 외우는 것보다 암호화, 키 관리, 인증, 무결성, 양자컴퓨터 대응의 관계를 이해해야 한다.
      </P>
      <Divider />

      <Title size="md">② 신원·인증 — 사용자를 확인한다</Title>
      <P>
        <B>핵심 질문: 시스템에 접근하려는 사용자가 실제로 주장하는 본인이 맞는가?</B>
      </P>
      <P>암호가 데이터를 보호한다면 인증은 데이터에 접근하려는 주체를 확인한다.</P>
      <P>회사 ERP를 예로 들어보자.</P>
      <Bullets
        items={[
          '로그인한 사람이 실제 직원인지 확인',
          '해당 직원이 회계 업무 담당자인지 확인',
          '회계 담당자라도 특정 법인의 전표만 조회하도록 제한',
        ]}
      />
      <P>이것이 신원 확인과 권한 관리의 기본이다.</P>

      <Title size="md">1) 인증과 권한 관리의 흐름</Title>
      <div className="flex flex-col gap-2 rounded-xl border border-[#e5e5e5] p-3">
        <FlowStep bg="#f4f4f4" title="사용자 로그인" />
        <ArrowDown />
        <FlowStep bg="#E7F0FC" color="#244C79" title="인증(Authentication)" detail="ID/PW · OTP · 생체인증 · FIDO" />
        <ArrowDown />
        <FlowStep bg="#E8F3EB" color="#285C3B" title="권한 부여(Authorization)" detail="IAM · RBAC · 접근통제" />
        <ArrowDown />
        <FlowStep bg="#f4f4f4" title="업무 시스템 접근" />
        <ArrowDown />
        <FlowStep bg="#F2ECFA" color="#63448B" title="사용 기록 및 감사(Accounting)" detail="접속 기록 · 사용 이력 · 감사 로그" />
      </div>

      <Title size="md">2) 주요 인증 기술</Title>
      <Table
        head={['기술', '핵심 개념']}
        rows={[
          ['PKI', '공개키 인증서 기반 신뢰 체계'],
          ['PMI', '속성 인증서 기반 권한 관리'],
          ['인증서', '공개키와 소유자 정보를 묶은 전자 문서'],
          ['전자서명', '개인키로 서명하고 공개키로 검증'],
          ['LDAP', '사용자 및 조직 정보 디렉터리 조회'],
          ['SSO', '한 번의 인증으로 여러 서비스 이용'],
          ['OAuth', '외부 서비스에 제한된 권한 위임'],
          ['AAA', '인증·인가·계정관리'],
          ['IAM', '계정과 권한의 전체 수명주기 관리'],
          ['EAM', '기업 내 여러 시스템의 접근권한 통합 관리'],
          ['FIDO2', '공개키 기반 비밀번호 없는 인증'],
          ['생체인식', '지문·얼굴 등 생체 특징으로 인증'],
        ]}
      />

      <Title size="md">3) 반드시 구분할 개념</Title>
      <Bullets items={['인증(Authentication): 누구인가?', '인가(Authorization): 무엇을 할 수 있는가?', '회계(Accounting): 무엇을 했는가?']} />
      <P>또한 OAuth와 SSO는 같은 개념이 아니다.</P>
      <Bullets
        items={[
          'OAuth: 권한 위임',
          'OIDC: OAuth 2.0 기반 사용자 인증',
          'SSO: 여러 서비스에 한 번의 인증으로 접근하는 사용자 경험 및 체계',
        ]}
      />
      <P>
        <B>기술사 핵심:</B> 인증 수단의 발전, PKI의 신뢰 구조, IAM의 권한 관리, SSO와 연계 인증을 하나의 흐름으로 이해한다.
      </P>
      <Divider />

      <Title size="md">③ 웹·앱 위협 — 소프트웨어를 보호한다</Title>
      <P>
        <B>핵심 질문: 정상적인 사용자가 아닌 공격자가 웹사이트와 애플리케이션의 취약점을 이용하면 어떻게 되는가?</B>
      </P>
      <P>아무리 강력한 암호화와 인증 체계를 구축해도 애플리케이션 자체에 취약점이 존재하면 공격당할 수 있다.</P>
      <P>예를 들어 ERP 로그인 화면에 입력값 검증이 없다면 SQL Injection을 통해 데이터베이스에 비정상적인 질의를 전달할 수 있다.</P>

      <Title size="md">1) 주요 웹 공격</Title>
      <Table
        head={['공격', '핵심 원리']}
        rows={[
          ['SQL Injection', 'SQL 구문에 악의적인 입력 삽입'],
          ['XSS', '사용자 브라우저에서 악성 스크립트 실행'],
          ['CSRF', '인증된 사용자의 의도하지 않은 요청 유도'],
          ['SSRF', '서버가 공격자가 지정한 주소로 요청하도록 유도'],
          ['Buffer Overflow', '버퍼 경계를 넘어 메모리 침범'],
          ['Web Shell', '웹 서버에서 원격 명령을 수행하는 악성 스크립트'],
        ]}
      />

      <Title size="md">2) 공격에 대응하는 방법</Title>
      <Table
        head={['대응', '역할']}
        rows={[
          ['OWASP', '웹 보안 지침 및 위험 분류'],
          ['OWASP Top 10', '주요 웹 애플리케이션 위험'],
          ['Secure Coding', '개발 단계에서 취약점 방지'],
          ['CWE', '소프트웨어 약점 분류'],
          ['입력값 검증', '비정상적인 입력 차단'],
          ['Prepared Statement', 'SQL Injection 방지'],
          ['출력값 인코딩', 'XSS 방지'],
          ['CSRF Token', '위조 요청 방지'],
        ]}
      />

      <Title size="md">3) 생성형 AI 보안</Title>
      <P>최근에는 기존 웹 애플리케이션뿐 아니라 LLM을 활용한 서비스도 새로운 공격 대상이 되고 있다.</P>
      <P>대표적인 위협은 다음과 같다.</P>
      <Bullets
        items={[
          'Prompt Injection: 악의적인 프롬프트로 AI의 지시를 왜곡',
          'Sensitive Information Disclosure: 민감정보 노출',
          'Excessive Agency: AI에 과도한 실행 권한 부여',
          'Insecure Output Handling: AI 결과를 검증하지 않고 시스템에서 실행',
          'RAG 데이터 오염: 검색 지식베이스에 악성 데이터를 삽입',
        ]}
      />
      <P>대응은 프롬프트 필터링, 데이터 접근통제, 출력 검증, 도구 실행 권한 제한, 사용자 승인 절차 등이다.</P>
      <P>
        <B>기술사 핵심:</B> 개발 이전의 보안 설계부터 개발 단계의 시큐어코딩, 운영 단계의 취약점 진단까지 SSDLC 관점으로 연결한다.
      </P>
      <Divider />

      <Title size="md">④ 경계와 방어 — 네트워크를 보호한다</Title>
      <P>
        <B>핵심 질문: 외부 인터넷과 내부 업무망 사이에서 비정상적인 접근을 어떻게 차단할 것인가?</B>
      </P>
      <P>인터넷과 내부 업무망을 연결하면 외부에서 내부 시스템으로 침입할 수 있는 경로가 생긴다.</P>
      <P>이를 방어하기 위해 네트워크 경계를 구성하고 접근을 통제한다.</P>

      <Title size="md">1) 네트워크 보안 구조</Title>
      <div className="flex flex-col gap-2 rounded-xl border border-[#e5e5e5] p-3">
        <FlowStep bg="#f4f4f4" title="외부 인터넷" />
        <ArrowDown />
        <FlowStep bg="#FCEBEC" color="#873C42" title="Firewall / IPS" detail="비정상 트래픽 차단 및 침입 방지" />
        <ArrowDown />
        <FlowStep bg="#FCF0E5" color="#80501D" title="DMZ" detail="외부에 공개할 웹 서버 및 서비스 배치" />
        <ArrowDown />
        <FlowStep bg="#E7F0FC" color="#244C79" title="내부 방화벽 및 접근통제" detail="내부 업무망 접근 제한" />
        <ArrowDown />
        <FlowStep bg="#E8F3EB" color="#285C3B" title="내부 업무망" detail="ERP · DB · 내부 업무 시스템" />
      </div>

      <Title size="md">2) 주요 네트워크 보안 기술</Title>
      <Table
        head={['기술', '핵심 개념']}
        rows={[
          ['Firewall', '네트워크 접근 허용·차단'],
          ['DMZ', '외부 공개 서버를 배치하는 완충 구간'],
          ['NAT', 'IP 주소 변환'],
          ['VPN', '암호화 터널을 이용한 사설망 연결'],
          ['IPSec', 'IP 계층의 인증 및 암호화'],
          ['SSL/TLS', '전송 구간 암호화'],
          ['WAF', '웹 애플리케이션 공격 차단'],
          ['망분리', '업무망과 인터넷망 분리'],
          ['VDI', '서버 기반 가상 데스크톱 제공'],
          ['UTM', '여러 보안 기능을 하나로 통합한 장비'],
        ]}
      />
      <P>여기서 중요한 차이가 있다.</P>
      <Bullets
        items={[
          'Firewall: 네트워크 접근을 통제',
          'IDS: 침입을 탐지',
          'IPS: 침입을 탐지하고 차단',
          'WAF: 웹 애플리케이션 공격을 탐지하고 차단',
        ]}
      />
      <P>
        <B>기술사 핵심:</B> 네트워크 보안은 방화벽 하나로 해결되지 않는다. 경계 보안, 암호화 통신, 망분리, 응용계층 보안 등을 계층적으로 구성해야 한다.
      </P>
      <Divider />

      <Title size="md">⑤ 탐지와 대응 — 공격을 찾아 차단한다</Title>
      <P>
        <B>핵심 질문: 방어벽을 통과한 공격을 어떻게 발견하고 피해를 최소화할 것인가?</B>
      </P>
      <P>경계 보안을 아무리 강화해도 모든 공격을 차단할 수는 없다.</P>
      <P>따라서 공격 징후를 지속적으로 탐지하고, 침해가 발생하면 신속하게 대응해야 한다.</P>

      <Title size="md">1) 보안 탐지 체계</Title>
      <Table
        head={['기술', '역할']}
        rows={[
          ['IDS', '침입 탐지'],
          ['IPS', '침입 탐지 및 차단'],
          ['WIPS', '무선 네트워크 침입 탐지 및 차단'],
          ['SIEM', '보안 로그 통합 및 상관분석'],
          ['ESM', '보안 장비 통합 관리'],
          ['SOAR', '보안 대응 업무 자동화'],
          ['Sandbox', '의심 파일 격리 실행 및 분석'],
          ['DLP', '중요 정보 유출 방지'],
          ['FDS', '금융거래 이상 징후 탐지'],
          ['EDR', '단말의 위협 탐지 및 대응'],
        ]}
      />

      <Title size="md">2) 주요 사이버 공격</Title>
      <Table
        head={['공격', '핵심 원리']}
        rows={[
          ['DoS', '단일 또는 제한된 출발지에서 서비스 방해'],
          ['DDoS', '다수의 출발지에서 서비스 자원 고갈'],
          ['APT', '특정 대상을 장기간 정교하게 공격'],
          ['Ransomware', '데이터를 암호화하거나 접근을 차단하고 금전 요구'],
          ['Phishing', '신뢰 관계를 악용해 정보 탈취'],
          ['Pharming', '가짜 사이트로 사용자를 유도'],
          ['Spoofing', '발신자나 주소 위조'],
          ['Sniffing', '네트워크 트래픽 도청'],
          ['ARP Spoofing', 'ARP 정보를 위조해 통신 가로채기'],
          ['Rainbow Table', '미리 계산한 해시 대응표로 비밀번호 추정'],
        ]}
      />

      <Title size="md">3) 공격 탐지부터 대응까지</Title>
      <div className="flex flex-col gap-2 rounded-xl border border-[#e5e5e5] p-3">
        <FlowStep bg="#f4f4f4" color="#5d5d5d" title="공격 발생" detail="DDoS · APT · 랜섬웨어 · 피싱" />
        <ArrowDown />
        <FlowStep bg="#E7F0FC" color="#244C79" title="탐지" detail="IDS · EDR · SIEM" />
        <ArrowDown />
        <FlowStep bg="#FCEBEC" color="#873C42" title="분석 및 차단" detail="IPS · Sandbox · 악성코드 분석" />
        <ArrowDown />
        <FlowStep bg="#FCF0E5" color="#80501D" title="대응 자동화" detail="SOAR · 사고 대응 프로세스" />
        <ArrowDown />
        <FlowStep bg="#E8F3EB" color="#285C3B" title="복구 및 재발 방지" detail="백업 복원 · 취약점 제거 · 보안 정책 개선" />
      </div>
      <P>이 영역에서는 단순한 공격 유형 암기뿐 아니라 보안관제센터(SOC)의 운영, 위협 인텔리전스, 사고 대응 절차까지 연결해야 한다.</P>
      <P>
        <B>기술사 핵심:</B> 예방 중심의 보안에서 탐지·대응·복구를 포함하는 지속적인 보안 운영으로 발전하고 있다는 점을 이해한다.
      </P>
      <Divider />

      <Title size="md">⑥ 포렌식·특수위협 — 사고를 조사하고 새로운 위협에 대응한다</Title>
      <P>
        <B>핵심 질문: 보안 사고가 발생한 이후 누가, 언제, 어떤 방법으로 침입했는지 어떻게 증명할 것인가?</B>
      </P>
      <P>침해 사고가 발생하면 단순히 시스템을 복구하는 것으로 끝나지 않는다.</P>
      <P>공격 경로를 분석하고 디지털 증거를 확보해 사고 원인을 규명해야 한다.</P>

      <Title size="md">1) 디지털 포렌식 절차</Title>
      <div className="flex flex-col gap-2 rounded-xl border border-[#e5e5e5] p-3">
        <FlowStep bg="#f4f4f4" color="#5d5d5d" title="① 식별" detail="조사 대상 시스템과 증거 확인" />
        <FlowStep bg="#f4f4f4" color="#5d5d5d" title="② 수집" detail="메모리·로그·저장매체 등 증거 확보" />
        <FlowStep bg="#f4f4f4" color="#5d5d5d" title="③ 보존" detail="해시값 등을 이용해 증거 무결성 유지" />
        <FlowStep bg="#f4f4f4" color="#5d5d5d" title="④ 분석" detail="파일·로그·네트워크 흔적 분석" />
        <FlowStep bg="#f4f4f4" color="#5d5d5d" title="⑤ 보고" detail="사고 원인 및 공격 경로 정리" />
      </div>
      <P>주요 용어:</P>
      <Bullets
        items={[
          'Artifact: 디지털 행위가 남긴 흔적',
          'Anti-Forensic: 디지털 증거를 은폐하거나 훼손하는 행위',
          'Chain of Custody: 증거의 수집부터 보관·이관까지 관리하는 절차',
          'Hash: 증거 파일의 무결성 확인',
        ]}
      />

      <Title size="md">2) 새로운 기술의 보안 위협</Title>
      <P>기존 PC와 서버 중심의 보안에서 IoT, 드론, 자동차, 메타버스 등으로 보호 대상이 확대되고 있다.</P>
      <Table
        head={['영역', '주요 위협']}
        rows={[
          ['IoT·홈네트워크', '취약한 인증 및 펌웨어'],
          ['드론', '제어 링크 및 위치정보 탈취'],
          ['스마트카', '차량 통신 및 제어 시스템 침해'],
          ['메타버스', '가상 신원 및 디지털 자산 탈취'],
          ['산업제어시스템', '제어망 침입 및 생산 중단'],
          ['모바일', '기기 탈취 및 개인정보 유출'],
        ]}
      />

      <Title size="md">3) 공격 분석 지식 체계</Title>
      <P>여기서 중요한 것이 MITRE ATT&CK이다.</P>
      <P>공격자가 사용하는 전술(Tactics)과 기술(Techniques)을 체계적으로 분류하여 공격 흐름을 분석하는 지식 체계다.</P>
      <P>예를 들어 공격자의 침투, 권한 상승, 내부 이동, 정보 유출 등의 행위를 단계별로 분석할 수 있다.</P>
      <P>
        <B>기술사 핵심:</B> 디지털 포렌식은 사고 이후의 증거 확보와 원인 규명, ATT&CK는 공격자의 행위를 분석하는 지식 체계라는 차이를 이해한다.
      </P>
      <Divider />

      <Title size="md">⑦ 개인정보와 체계 — 조직 전체의 보안을 관리한다</Title>
      <P>
        <B>핵심 질문: 개별 기술을 넘어 조직 전체의 정보보호 수준을 어떻게 관리하고 법적 책임을 준수할 것인가?</B>
      </P>
      <P>앞의 6개 영역이 주로 기술적인 보호 방법이라면 마지막 영역은 조직 전체의 보안 운영과 관리에 해당한다.</P>
      <P>회사의 보안 정책, 내부 통제, 개인정보 처리, 위험 평가, 법률 준수 등을 포괄한다.</P>

      <Title size="md">1) 정보보호 관리체계</Title>
      <Table
        head={['체계', '핵심 개념']}
        rows={[
          ['ISMS', '정보보호 관리체계'],
          ['ISMS-P', '정보보호 및 개인정보보호 관리체계'],
          ['ISO 27001', '정보보호 경영시스템 국제표준'],
          ['ISO 27017', '클라우드 보안 통제'],
          ['ISO 27018', '공용 클라우드 개인정보 보호'],
          ['CC', '정보보호 제품의 기능 및 보증 평가'],
          ['Zero Trust', '어떤 접근도 기본적으로 신뢰하지 않고 지속 검증'],
        ]}
      />
      <P>특히 ISMS와 ISMS-P는 조직 차원의 정보보호 관리체계를 이해하는 핵심 주제다.</P>

      <Title size="md">2) 개인정보 보호</Title>
      <P>개인정보는 단순히 암호화한다고 완벽하게 보호되는 것이 아니다.</P>
      <P>수집부터 이용, 제공, 보관, 파기까지 전체 생명주기를 관리해야 한다.</P>
      <div className="flex flex-col gap-2 rounded-xl border border-[#e5e5e5] p-3">
        <p className="text-[16px] font-semibold leading-7 text-[#0d0d0d]">개인정보 생명주기</p>
        <FlowStep bg="#f4f4f4" title="① 수집" />
        <ArrowDown />
        <FlowStep bg="#f4f4f4" title="② 이용 및 처리" />
        <ArrowDown />
        <FlowStep bg="#f4f4f4" title="③ 제공 및 활용" />
        <ArrowDown />
        <FlowStep bg="#f4f4f4" title="④ 보관 및 보호" />
        <ArrowDown />
        <FlowStep bg="#E8F3EB" color="#285C3B" title="⑤ 파기" detail="목적 달성 및 보유기간 종료 시 안전한 파기" />
      </div>

      <Title size="md">3) 개인정보 보호 기술</Title>
      <Table
        head={['기술', '핵심 개념']}
        rows={[
          ['가명처리', '추가 정보 없이는 개인을 식별하기 어렵게 처리'],
          ['익명처리', '개인을 더 이상 식별할 수 없게 처리'],
          ['k-익명성', '동일한 준식별자 집단에 최소 k명 포함'],
          ['차분 프라이버시', '통계적 정보 공개 과정에서 개인 노출 위험 제한'],
          ['개인정보 영향평가', '개인정보 처리의 위험을 사전에 평가'],
          ['MyData', '정보주체 중심의 개인정보 전송 및 활용'],
          ['데이터 안심구역', '통제된 환경에서 민감 데이터 분석'],
        ]}
      />
      <P>가명처리와 익명처리는 반드시 구분해야 한다.</P>
      <Bullets items={['가명정보: 추가 정보와 결합하면 개인을 식별할 가능성이 있음.', '익명정보: 합리적으로 가능한 방법을 고려해도 개인을 식별할 수 없음.']} />

      <Title size="md">4) 관련 법률과 발전 방향</Title>
      <Bullets
        items={[
          '개인정보보호법(PIPA): 국내 개인정보 처리와 정보주체 권리',
          'GDPR: EU 개인정보 보호 규정',
          '데이터 3법: 개인정보보호법·정보통신망법·신용정보법 관련 개정 묶음',
          'PbD(Privacy by Design): 설계 단계부터 개인정보 보호 반영',
        ]}
      />
      <P>
        <B>기술사 핵심:</B> 기술적 보안과 관리적 보안, 법률적 보호를 결합하여 전사적 정보보호 거버넌스를 구축하는 관점으로 이해한다.
      </P>
      <Divider />

      <Title size="lg">3. 7개 영역의 상호 관계</Title>
      <P>지금까지의 내용을 하나의 기업 시스템에 적용해 보자.</P>
      <P>예를 들어 회사의 디지털 포워딩 ERP를 외부 화주에게 개방한다고 가정하면 다음과 같이 적용된다.</P>
      <Table
        head={['영역', '실제 적용 사례']}
        rows={[
          ['① 암호', '화주 정보와 거래 데이터 암호화'],
          ['② 신원·인증', '화주별 로그인, MFA, 권한 관리'],
          ['③ 웹·앱 위협', 'SQL Injection, XSS 방지'],
          ['④ 경계와 방어', '방화벽, WAF, DMZ, VPN'],
          ['⑤ 탐지와 대응', '비정상 로그인 및 데이터 대량 조회 탐지'],
          ['⑥ 포렌식·특수위협', '침해 사고 발생 시 로그와 증거 분석'],
          ['⑦ 개인정보와 체계', '개인정보보호법 준수, ISMS-P, 개인정보 처리 관리'],
        ]}
      />
      <P>이것이 디지털시큐리티의 전체 구조다.</P>
      <P>각 영역은 독립된 기술이 아니라 서로 보완하는 관계다.</P>
      <Divider />

      <Title size="lg">4. 기술사 시험 관점에서 반드시 연결할 주제</Title>
      <P>163개 키워드를 모두 동일한 비중으로 학습할 필요는 없다. 우선 주요 기술의 원리와 서로의 관계를 이해해야 한다.</P>
      <P>다음은 특히 연결해서 공부해야 하는 주제다.</P>
      <Table
        head={['핵심 주제', '함께 연결할 키워드']}
        rows={[
          ['암호 기술', '대칭키, 공개키, 해시, MAC, 전자서명, PKI'],
          ['양자 보안', '양자컴퓨터, Shor, PQC, QKD'],
          ['인증 및 접근통제', 'IAM, SSO, OAuth, FIDO, AAA'],
          ['웹 애플리케이션 보안', 'OWASP, SQL Injection, XSS, CSRF, Secure Coding'],
          ['네트워크 보안', 'Firewall, IDS, IPS, VPN, IPSec, WAF'],
          ['보안관제', 'SOC, SIEM, SOAR, EDR, ATT&CK'],
          ['사이버 공격', 'APT, DDoS, 랜섬웨어, 피싱, 사회공학'],
          ['정보보호 관리', 'ISMS-P, ISO 27001, Zero Trust'],
          ['개인정보 보호', 'GDPR, 가명처리, 익명처리, 차분 프라이버시'],
          ['디지털 포렌식', '증거 수집, 무결성, 아티팩트, Chain of Custody'],
        ]}
      />

      <Title size="md">5. 기술사 답안 작성에 필요한 기본 프레임</Title>
      <P>디지털시큐리티 문제는 다음 구조로 답안을 전개하면 좋다.</P>
      <div className="flex flex-col gap-3 rounded-xl border border-[#e5e5e5] p-3">
        <p className="text-[16px] font-semibold leading-7 text-[#0d0d0d]">정보보호 기술사 답안 구성</p>
        <Bullets
          ordered
          items={[
            <>
              <B>개념 및 정의</B>
              <br />
              해당 기술의 목적과 등장 배경
            </>,
            <>
              <B>필요성 및 보안 위협</B>
              <br />
              보호해야 하는 대상과 기존 기술의 한계
            </>,
            <>
              <B>구성 및 핵심 원리</B>
              <br />
              주요 구성요소, 동작 과정, 기술적 특징
            </>,
            <>
              <B>비교 및 장단점</B>
              <br />
              유사 기술과의 차이, 적용상 한계
            </>,
            <>
              <B>적용 사례 및 활용</B>
              <br />
              기업 ERP, 클라우드, 금융, 공공기관 등의 사례
            </>,
            <>
              <B>발전 방향</B>
              <br />
              AI 보안, 양자내성암호, 제로트러스트, 자동화 대응 등
            </>,
          ]}
        />
      </div>
      <Divider />

      <Title size="lg">6. 최종적으로 기억할 학습 구조</Title>
      <div className="flex flex-col gap-3 rounded-xl border border-[#e5e5e5] p-3">
        <p className="text-[16px] font-semibold leading-7 text-[#0d0d0d]">디지털시큐리티 핵심 요약</p>
        <Table
          head={['번호', '영역', '역할']}
          rows={[
            ['①', '암호', '데이터를 지킨다'],
            ['②', '신원·인증', '사용자를 확인한다'],
            ['③', '웹·앱 위협', '소프트웨어를 지킨다'],
            ['④', '경계와 방어', '네트워크를 지킨다'],
            ['⑤', '탐지와 대응', '공격을 찾아 막는다'],
            ['⑥', '포렌식·특수위협', '사고를 조사한다'],
            ['⑦', '개인정보와 체계', '조직 전체를 관리한다'],
          ]}
        />
        <Divider subtle />
        <p className="text-[16px] font-semibold leading-7 text-[#0d0d0d]">최종 목적</p>
        <div className="grid grid-cols-3 gap-2">
          <FlowStep bg="#E7F0FC" color="#244C79" title="기밀성" detail="Confidentiality" />
          <FlowStep bg="#E8F3EB" color="#285C3B" title="무결성" detail="Integrity" />
          <FlowStep bg="#FCF0E5" color="#80501D" title="가용성" detail="Availability" />
        </div>
      </div>
      <P>
        <B>학습 우선순위에 대한 판단</B>
      </P>
      <P>디지털시큐리티는 기술사에서 단순 기술 암기보다 개념 간의 관계를 묻기 좋은 분야다.</P>
      <P>특히 다음 네 가지는 깊이 있게 공부하는 것이 좋다.</P>
      <Bullets
        ordered
        items={[
          '암호와 인증: 암호화·전자서명·PKI·인증 체계의 원리',
          '네트워크 및 애플리케이션 보안: 공격 원리와 방어 기술의 대응 관계',
          '침해 탐지 및 대응: IDS·IPS·SIEM·SOAR를 연결한 보안관제 구조',
          '정보보호 관리체계: ISMS-P·ISO 27001·Zero Trust·개인정보보호법',
        ]}
      />
      <P>나머지 개별 공격 유형, 알고리즘, 특수 보안기술은 각각의 상세 원리와 대표 특징을 구분해 암기하면 된다.</P>
      <P>
        현재 163개 키워드의 학습 목적은 <B>7개 영역의 전체 구조를 먼저 이해하고, 각 키워드를 해당 영역의 역할과 연결한 다음, 핵심 주제를 기술사 답안 수준으로 확장하는 것</B>이다.
      </P>
    </GtpDialog>
  );
}
