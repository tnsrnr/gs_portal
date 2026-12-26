'use client';

import { ArrowDown, B, Bullets, Divider, Figure, GtpDialog, P, Table, Title } from './gtp-datastructure';

const IMG = '/images/gpt-net';

const SRC = {
  1: 'https://www.slideserve.com/tallis/ip-qos-principles-powerpoint-ppt-presentation',
  2: 'https://itdualism.wordpress.com/2010/04/18/ont-intserv-diffserv/',
  3: 'https://www.euronics.it/informatica/reti-e-connettivita/modem-router/?prefn1=brand&prefv1=TP-LINK',
  4: 'https://www.tp-link.com/us/home-networking/wifi-router/archer-axe5400/',
  5: 'https://www.tp-link.com/us/home-networking/wifi-router/archer-be670/',
  6: 'https://www.researchgate.net/figure/Publish-subscribe-architecture-in-MQTT-protocol_fig2_370917393',
  7: 'https://devopedia.org/constrained-application-protocol',
  8: 'https://www.slideserve.com/pia/ls-and-dv-algorithms',
  9: 'https://www.informit.com/articles/article.aspx?p=2451956&seqNum=2',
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

function LayerRow({ bg, color, name, en, detail }: { bg: string; color: string; name: string; en: string; detail: string }) {
  return (
    <div className="rounded-lg p-3" style={{ background: bg }}>
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-[16px] font-semibold leading-7 text-[#0d0d0d]">{name}</p>
        <p className="text-[12px] font-medium leading-5" style={{ color }}>
          {en}
        </p>
      </div>
      <p className="text-[13px] leading-5" style={{ color }}>
        {detail}
      </p>
    </div>
  );
}

function WifiRow({ src, alt, source, title, detail }: { src: string; alt: string; source: string; title: string; detail: string }) {
  const host = new URL(source).hostname.replace(/^www\./, '');
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#e5e5e5] bg-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} className="h-full w-full object-contain" />
      </div>
      <div className="min-w-0">
        <p className="text-[16px] font-semibold leading-7 text-[#0d0d0d]">{title}</p>
        <p className="text-[15px] leading-6 text-[#0d0d0d]">{detail}</p>
        <a href={source} target="_blank" rel="noreferrer" className="text-[12px] text-[#8f8f8f] hover:underline">
          {host}
        </a>
      </div>
    </div>
  );
}

export function GptNetDialog({ onClose }: { onClose: () => void }) {
  return (
    <GtpDialog label="gpt 디지털네트워크 흐름 설명" onClose={onClose}>
      <Title size="xl">5. 디지털네트워크</Title>
      <P>디지털네트워크는 컴퓨터, 서버, 스마트폰, IoT 기기 등 서로 다른 장치들이 데이터를 주고받을 수 있도록 네트워크를 구성하고 운영하는 기술을 학습하는 영역이다.</P>
      <P>
        정보관리기술사 관점에서는 개별 통신 프로토콜을 암기하는 것보다{' '}
        <B>데이터가 어떻게 생성되고, 어떤 경로를 통해 이동하며, 어떻게 전달 품질을 보장하고, 다양한 네트워크가 어떻게 연결되는가</B>를 이해하는 것이 중요하다.
      </P>
      <Bullets
        items={[
          '135개 · 5칸',
          '핵심 목표: 연결성(Connectivity), 전송 효율(Efficiency), 신뢰성(Reliability), 확장성(Scalability)',
          '핵심 관점: 네트워크 계층 구조 + 데이터 전달 + 통신 품질 + 무선 연결 + 네트워크 가상화',
        ]}
      />

      <Title size="lg">1. 디지털네트워크 전체 학습 흐름</Title>
      <P>디지털네트워크는 다음과 같은 질문의 흐름으로 이해하면 된다.</P>
      <Bullets
        ordered
        items={[
          '데이터는 어떤 규칙과 주소를 이용해 전달되는가?',
          '데이터는 어떤 경로와 프로토콜로 목적지에 도달하는가?',
          '통신 품질과 속도는 어떻게 보장하는가?',
          '이동 중이거나 무선 환경에서도 어떻게 연결하는가?',
          '다양한 네트워크를 어떻게 유연하게 연결하고 제어하는가?',
        ]}
      />
      <div className="flex flex-col gap-3 rounded-xl border border-[#e5e5e5] p-3">
        <p className="text-center text-[16px] font-semibold leading-7 text-[#0d0d0d]">디지털네트워크 전체 구조</p>
        <FlowStep bg="#E7F0FC" color="#244C79" title="① 망의 층과 주소 — 데이터를 전달할 기본 구조" detail="OSI 7계층 · TCP/IP · Ethernet · IP · Subnetting · Routing · TCP" />
        <ArrowDown />
        <FlowStep bg="#E8F3EB" color="#285C3B" title="② 품질·이름·응용 — 빠르고 정확하게 전달" detail="QoS · 혼잡제어 · DNS · HTTP · CDN · VoIP · SNMP" />
        <ArrowDown />
        <FlowStep bg="#F2ECFA" color="#63448B" title="③ 무선·이동통신 — 어디서나 연결" detail="Wi-Fi · LTE · 5G · 6G · OFDM · QAM · Bluetooth · NFC" />
        <ArrowDown />
        <FlowStep bg="#FCF0E5" color="#80501D" title="④ 사물인터넷 — 모든 사물을 연결" detail="IoT · MQTT · CoAP · LPWAN · LoRa · Zigbee · V2X" />
        <ArrowDown />
        <FlowStep bg="#FCEBEC" color="#873C42" title="⑤ 소프트웨어 정의·변조 — 네트워크를 유연하게 제어" detail="SDN · NFV · SD-WAN · ORAN · MPLS · Overlay · CRC · FEC" />
        <FlowStep bg="#f4f4f4" title="최종 목표" detail="안정적이고 빠르며 확장 가능한 통신 네트워크 구축" />
      </div>
      <P>이 다섯 영역은 네트워크의 발전 과정과도 연결된다.</P>
      <Bullets
        items={[
          '먼저 통신을 위한 기본 규칙과 주소 체계가 필요하다.',
          '다음으로 데이터를 효율적으로 전달하고 품질을 관리해야 한다.',
          '유선 중심의 통신에서 무선 및 이동통신으로 확장된다.',
          '연결 대상이 사람에서 사물로 확대된다.',
          '마지막으로 네트워크 자체를 소프트웨어로 제어하고 가상화한다.',
        ]}
      />
      <Divider />

      <Title size="lg">2. 영역별 상세 학습</Title>

      <Title size="md">① 망의 층과 주소 — 데이터를 전달할 기본 구조</Title>
      <P>
        <B>핵심 질문: 서로 다른 컴퓨터와 네트워크가 데이터를 주고받으려면 어떤 규칙과 주소가 필요한가?</B>
      </P>
      <P>네트워크의 가장 기본적인 영역이다.</P>
      <P>컴퓨터 A에서 컴퓨터 B로 데이터를 전송한다고 생각해 보자.</P>
      <P>데이터를 단순히 전기 신호로 보내는 것만으로는 통신할 수 없다. 데이터를 어떤 형태로 만들고, 상대방을 어떻게 식별하며, 어느 경로로 전달할지에 대한 공통 규칙이 필요하다.</P>
      <P>이러한 규칙과 구조를 정의한 것이 네트워크 계층 모델이다.</P>

      <Title size="md">1) OSI 7계층</Title>
      <P>네트워크를 이해하는 가장 기본적인 참조 모델이다.</P>
      <div className="flex flex-col gap-2 rounded-xl border border-[#e5e5e5] p-3">
        <p className="text-[16px] font-semibold leading-7 text-[#0d0d0d]">OSI 7계층 통신 구조</p>
        <LayerRow bg="#E7F0FC" color="#244C79" name="7. 응용 계층" en="Application" detail="HTTP · DNS · SMTP" />
        <LayerRow bg="#E8F3EB" color="#285C3B" name="6. 표현 계층" en="Presentation" detail="암호화 · 압축 · 데이터 형식" />
        <LayerRow bg="#F2ECFA" color="#63448B" name="5. 세션 계층" en="Session" detail="세션 설정 · 유지 · 종료" />
        <LayerRow bg="#FCF0E5" color="#80501D" name="4. 전송 계층" en="Transport" detail="TCP · UDP · 포트번호" />
        <LayerRow bg="#FCEBEC" color="#873C42" name="3. 네트워크 계층" en="Network" detail="IP · 라우터 · 라우팅" />
        <LayerRow bg="#EAF2F3" color="#315C61" name="2. 데이터링크 계층" en="Data Link" detail="Ethernet · MAC · Switch" />
        <LayerRow bg="#F1F0E9" color="#625C3C" name="1. 물리 계층" en="Physical" detail="케이블 · 전파 · 전기 신호" />
      </div>
      <P>각 계층은 서로 다른 역할을 수행한다.</P>
      <Table
        head={['계층', '핵심 역할', '대표 장비·기술']}
        rows={[
          ['L1 물리', '비트를 전기·광·무선 신호로 전달', '케이블, 허브'],
          ['L2 데이터링크', '같은 링크 내 프레임 전달', '스위치, MAC'],
          ['L3 네트워크', '다른 네트워크로 패킷 전달', '라우터, IP'],
          ['L4 전송', '종단 간 데이터 전송 및 제어', 'TCP, UDP'],
          ['L5 세션', '통신 세션 관리', '세션 제어'],
          ['L6 표현', '데이터 형식 변환 및 암호화', '인코딩, 압축'],
          ['L7 응용', '사용자 서비스 제공', 'HTTP, DNS, SMTP'],
        ]}
      />
      <P>여기서 중요한 것은 L2, L3, L4의 차이다.</P>
      <Bullets
        items={[
          'L2: 같은 네트워크 안에서 MAC 주소를 이용해 전달',
          'L3: 서로 다른 네트워크 사이에서 IP 주소를 이용해 전달',
          'L4: 목적지 컴퓨터에서 어떤 애플리케이션으로 전달할지 포트번호로 구분',
        ]}
      />

      <Title size="md">2) 실제 데이터 전송 과정</Title>
      <P>예를 들어 회사 직원이 웹 브라우저에서 ERP 서버에 접속한다고 가정하자.</P>
      <div className="flex flex-col gap-2 rounded-xl border border-[#e5e5e5] p-3">
        <p className="text-[16px] font-semibold leading-7 text-[#0d0d0d]">송신 측: 데이터 캡슐화</p>
        <FlowStep bg="#E7F0FC" color="#244C79" title="응용 계층" detail="HTTP 요청 데이터 생성" />
        <ArrowDown />
        <FlowStep bg="#E8F3EB" color="#285C3B" title="전송 계층" detail="TCP 헤더 추가 → Segment" />
        <ArrowDown />
        <FlowStep bg="#F2ECFA" color="#63448B" title="네트워크 계층" detail="IP 헤더 추가 → Packet" />
        <ArrowDown />
        <FlowStep bg="#FCF0E5" color="#80501D" title="데이터링크 계층" detail="MAC 헤더 추가 → Frame" />
        <ArrowDown />
        <FlowStep bg="#f4f4f4" title="물리 계층" detail="전기·광·무선 신호 전송" />
        <Divider subtle />
        <p className="text-[16px] font-semibold leading-7 text-[#0d0d0d]">수신 측: 역캡슐화</p>
        <p className="text-[13px] leading-5 text-[#5d5d5d]">각 계층에서 해당 헤더를 해석하고 상위 계층으로 전달하여 최종적으로 HTTP 데이터를 복원한다.</p>
      </div>
      <P>이것이 캡슐화(Encapsulation)와 역캡슐화(Decapsulation)다.</P>

      <Title size="md">3) 이더넷과 MAC 주소</Title>
      <P>같은 LAN 안에서 데이터를 전달하는 대표 기술이 Ethernet이다.</P>
      <Bullets
        items={[
          'Ethernet: 유선 LAN의 대표적인 통신 기술',
          'IEEE 802.3: 이더넷 표준',
          'MAC 주소: 네트워크 인터페이스를 식별하는 링크 계층 주소',
          'Ethernet Switch: MAC 주소를 학습하고 프레임을 해당 포트로 전달',
        ]}
      />
      <P>스위치는 MAC 주소 테이블을 통해 목적지 장치가 연결된 포트를 찾는다.</P>
      <P>이때 CSMA/CD는 과거 공유 이더넷에서 충돌을 감지하는 방식이고, CSMA/CA는 무선 LAN에서 충돌을 피하기 위한 방식이다. 현대의 전이중 스위치 이더넷에서는 일반적으로 CSMA/CD가 사용되지 않는다.</P>

      <Title size="md">4) IP 주소와 서브넷팅</Title>
      <P>이더넷이 같은 링크 안의 장치를 연결한다면 IP는 서로 다른 네트워크를 연결한다.</P>
      <Table
        head={['개념', '핵심 역할']}
        rows={[
          ['IPv4', '32비트 주소'],
          ['IPv6', '128비트 주소'],
          ['CIDR', '접두 길이로 주소와 경로를 표현'],
          ['Subnetting', '하나의 네트워크를 여러 서브넷으로 분할'],
          ['Supernetting', '여러 네트워크를 하나의 경로로 집약'],
          ['VLSM', '서브넷별로 서로 다른 마스크 적용'],
        ]}
      />
      <P>예를 들어 192.168.1.0/24 네트워크를 /26으로 나누면 4개의 서브넷을 만들 수 있다.</P>
      <P>이러한 주소 분할은 네트워크 규모에 맞게 IP를 효율적으로 배분하기 위한 기술이다.</P>

      <Title size="md">5) 라우팅</Title>
      <P>IP 패킷이 다른 네트워크로 이동하려면 목적지까지의 경로가 필요하다.</P>
      <P>이 경로를 결정하는 것이 라우팅이다.</P>
      <Bullets
        items={[
          '정적 라우팅: 관리자가 직접 경로 설정',
          '동적 라우팅: 라우팅 프로토콜을 통해 경로 자동 교환',
          '내부 라우팅: 하나의 자율시스템 내부에서 경로 결정',
          '외부 라우팅: 자율시스템 사이에서 경로 교환',
        ]}
      />
      <P>대표 프로토콜은 다음과 같다.</P>
      <Table
        head={['프로토콜', '특징']}
        rows={[
          ['RIP', '홉 수 기반 거리벡터'],
          ['OSPF', '링크 상태 기반 내부 라우팅'],
          ['BGP', '자율시스템 간 정책 기반 경로 교환'],
        ]}
      />

      <Title size="md">6) TCP와 전송 제어</Title>
      <P>IP는 목적지까지 패킷을 전달하는 역할을 하지만, 패킷이 반드시 순서대로 도착하거나 손실 없이 전달된다는 보장은 하지 않는다.</P>
      <P>이러한 신뢰성 있는 전송을 담당하는 대표 기술이 TCP다.</P>
      <P>TCP의 주요 제어 기능은 세 가지다.</P>
      <Bullets
        items={[
          '흐름제어: 수신자의 처리 능력에 맞춰 전송량 조절',
          '혼잡제어: 네트워크 혼잡에 맞춰 송신량 조절',
          '오류제어: 순서 번호, ACK, 재전송으로 데이터 손실과 오류 처리',
        ]}
      />
      <P>여기서 Sliding Window는 확인 응답을 기다리는 동안에도 일정량의 데이터를 전송할 수 있게 하는 방식이다.</P>
      <P>ARQ는 오류나 손실이 발생했을 때 재전송을 요청하는 방식이다.</P>
      <P>
        <B>기술사 핵심:</B> OSI 7계층을 중심으로 이더넷 → MAC → IP → 라우팅 → TCP의 관계를 이해해야 한다. 네트워크의 가장 기본이 되는 영역이므로 우선순위가 높다.
      </P>
      <Divider />

      <Title size="md">② 품질·이름·응용 — 빠르고 정확하게 전달한다</Title>
      <P>
        <B>핵심 질문: 데이터를 목적지까지 전달하는 것뿐 아니라 빠르고 안정적으로 전달하려면 어떻게 해야 하는가?</B>
      </P>
      <P>앞의 영역에서 데이터가 어떻게 전달되는지 배웠다.</P>
      <P>하지만 실제 네트워크에서는 모든 데이터가 동일한 중요도를 갖지 않는다.</P>
      <P>예를 들어 다음과 같은 상황을 생각해 보자.</P>
      <Bullets
        items={[
          'ERP 데이터베이스 조회: 응답 속도가 중요',
          '화상회의: 지연과 지터가 중요',
          '파일 다운로드: 전송 속도와 전체 처리량이 중요',
          '이메일: 실시간성보다는 전달의 신뢰성이 중요',
        ]}
      />
      <P>따라서 네트워크는 트래픽의 특성에 따라 전송 품질을 다르게 관리해야 한다.</P>

      <Title size="md">1) QoS와 트래픽 제어</Title>
      <P>QoS(Quality of Service)는 네트워크 서비스의 품질을 관리하는 기술이다.</P>
      <P>대표적으로 네 가지 지표를 이해해야 한다.</P>
      <Table
        head={['지표', '의미']}
        rows={[
          ['대역폭', '일정 시간 동안 전송할 수 있는 데이터 용량'],
          ['지연시간', '데이터가 목적지까지 도달하는 데 걸리는 시간'],
          ['지터', '패킷 도착 지연시간의 변동'],
          ['패킷 손실률', '전송 과정에서 손실되는 패킷 비율'],
        ]}
      />
      <P>QoS는 이러한 지표를 기준으로 트래픽을 차등 처리한다.</P>

      <Title size="md">2) QoS 구현 방식</Title>
      <Table
        head={['기술', '핵심 개념']}
        rows={[
          ['IntServ', '개별 흐름별 자원 예약'],
          ['DiffServ', '패킷을 서비스 등급으로 구분해 차등 처리'],
          ['Traffic Shaping', '트래픽 전송 속도를 일정하게 조절'],
          ['Traffic Policing', '약정된 트래픽 초과 여부를 감시하고 제한'],
          ['Queue Management', '대기열 및 패킷 폐기 관리'],
        ]}
      />
      <P>IntServ와 DiffServ는 비교해서 이해해야 한다.</P>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="flex flex-col gap-2 rounded-xl border border-[#e5e5e5] p-3">
          <p className="text-[16px] font-semibold leading-7 text-[#0d0d0d]">IntServ</p>
          <span className="w-fit rounded-full bg-[#dbeafe] px-2 py-0.5 text-[12px] font-medium text-[#1e40af]">개별 흐름 중심</span>
          <Figure src={`${IMG}/1.jpg`} ratio="5 / 4" alt="IntServ RSVP 자원 예약" source={SRC[1]} />
          <p className="text-[14px] leading-6 text-[#0d0d0d]">통신 흐름별로 자원을 예약하여 품질을 보장하려는 방식</p>
        </div>
        <div className="flex flex-col gap-2 rounded-xl border border-[#e5e5e5] p-3">
          <p className="text-[16px] font-semibold leading-7 text-[#0d0d0d]">DiffServ</p>
          <span className="w-fit rounded-full bg-[#dcfce7] px-2 py-0.5 text-[12px] font-medium text-[#166534]">등급별 처리</span>
          <Figure src={`${IMG}/2.jpg`} ratio="5 / 4" alt="DiffServ 등급별 패킷 처리" source={SRC[2]} />
          <p className="text-[14px] leading-6 text-[#0d0d0d]">패킷을 등급별로 분류하여 차등적으로 전달하는 방식</p>
        </div>
      </div>

      <Title size="md">3) DNS와 CDN</Title>
      <P>네트워크에서 목적지에 도달하려면 주소가 필요하다.</P>
      <P>하지만 사용자가 IP 주소를 직접 기억하는 것은 어렵다.</P>
      <P>이 문제를 해결하는 것이 DNS다.</P>
      <Bullets items={['DNS: 도메인 이름을 IP 주소로 변환', 'CDN: 사용자와 가까운 서버에서 콘텐츠 전달', 'GSLB: 여러 지역의 서버 상태와 위치 등을 고려해 접속 대상 선택']} />
      <P>예를 들어 사용자가 erp.company.com에 접속하면 DNS가 해당 도메인에 대응하는 IP 주소를 찾아준다.</P>
      <P>CDN은 이미지나 동영상 같은 콘텐츠를 사용자와 가까운 곳에서 제공하여 전송 지연을 줄인다.</P>
      <P>GSLB는 여러 지역에 분산된 서버 중 적절한 서버로 사용자를 유도한다.</P>

      <Title size="md">4) HTTP의 발전</Title>
      <P>웹 서비스가 발전하면서 HTTP도 지속적으로 개선되고 있다.</P>
      <Table
        head={['구분', '주요 특징']}
        rows={[
          ['HTTP/1.1', '지속 연결 지원'],
          ['HTTP/2', '다중 스트림, 헤더 압축'],
          ['HTTP/3', 'QUIC 기반 UDP 통신'],
        ]}
      />
      <P>HTTP/2는 하나의 TCP 연결에서 여러 스트림을 다중화한다.</P>
      <P>HTTP/3는 QUIC을 사용하여 연결 설정 지연을 줄이고 스트림 간 전송 간섭을 완화한다.</P>

      <Title size="md">5) 기타 응용 프로토콜</Title>
      <Table
        head={['기술', '역할']}
        rows={[
          ['SMTP', '이메일 발송 및 서버 간 전달'],
          ['POP3', '이메일을 클라이언트로 가져오는 프로토콜'],
          ['IMAP', '서버에 메일을 유지하며 동기화'],
          ['VoIP', 'IP 네트워크를 이용한 음성 통신'],
          ['IMS', '이동통신의 멀티미디어 서비스 제어 구조'],
          ['SDP', '미디어 종류, 포트, 코덱 등 세션 정보 기술'],
          ['SNMP', '네트워크 장비 관리 및 상태 정보 수집'],
          ['NMS', '네트워크 장비의 구성·장애·성능 관리'],
          ['NDN', 'IP 주소 대신 콘텐츠 이름 중심으로 데이터를 전달하는 구조'],
        ]}
      />
      <P>
        <B>기술사 핵심:</B> 네트워크는 단순한 연결을 넘어 서비스별 품질을 보장하는 방향으로 발전했다. QoS, CDN, GSLB, HTTP 발전을 연결해 이해한다.
      </P>
      <Divider />

      <Title size="md">③ 무선·이동통신 — 어디서나 연결한다</Title>
      <P>
        <B>핵심 질문: 유선 케이블 없이 이동하면서도 안정적이고 빠른 통신을 제공하려면 어떻게 해야 하는가?</B>
      </P>
      <P>초기 네트워크는 주로 케이블을 이용한 유선 통신이었다.</P>
      <P>하지만 스마트폰과 모바일 서비스가 확산되면서 무선 통신의 중요성이 커졌다.</P>
      <P>무선 통신은 전파를 이용해 데이터를 전달하므로 주파수, 변조, 다중접속, 이동성 관리 등의 기술이 필요하다.</P>

      <Title size="md">1) 무선통신의 기본 원리</Title>
      <div className="flex flex-col gap-2 rounded-xl border border-[#e5e5e5] p-3">
        <p className="text-[16px] font-semibold leading-7 text-[#0d0d0d]">무선 데이터 통신 과정</p>
        <FlowStep bg="#f4f4f4" title="송신 데이터" />
        <ArrowDown />
        <FlowStep bg="#E7F0FC" color="#244C79" title="변조 및 부호화" detail="OFDM · QAM · Channel Coding" />
        <ArrowDown />
        <FlowStep bg="#E8F3EB" color="#285C3B" title="무선 송신" detail="안테나 · 전파 · 주파수 대역" />
        <ArrowDown />
        <FlowStep bg="#F2ECFA" color="#63448B" title="무선 수신 및 복조" detail="수신 신호 복원 · 오류 보정" />
        <ArrowDown />
        <FlowStep bg="#f4f4f4" title="원본 데이터 복원" />
      </div>

      <Title size="md">2) 변조와 부호화</Title>
      <P>디지털 데이터를 전파에 실어 보내려면 신호의 형태를 변환해야 한다.</P>
      <P>여기서 변조와 부호화는 서로 다른 역할을 수행한다.</P>
      <Table
        head={['기술', '역할']}
        rows={[
          ['디지털 변조', '디지털 데이터를 반송파에 표현'],
          ['아날로그 변조', '아날로그 정보에 맞게 반송파 변경'],
          ['QAM', '진폭과 위상을 조합하여 정보 전달'],
          ['OFDM', '여러 직교 부반송파로 데이터를 나누어 전송'],
          ['OFDMA', 'OFDM 자원을 여러 사용자에게 분배'],
          ['PCM', '아날로그 신호를 디지털 데이터로 변환'],
          ['Source Coding', '불필요한 중복을 줄여 데이터 압축'],
          ['Channel Coding', '오류에 견디도록 여분의 정보 추가'],
          ['Line Coding', '비트를 전송로에 적합한 신호로 변환'],
          ['DSSS', '확산 코드를 이용해 대역을 넓혀 전송'],
        ]}
      />
      <P>특히 OFDM과 OFDMA를 구분해야 한다.</P>
      <Bullets items={['OFDM: 여러 부반송파를 이용하는 전송 방식', 'OFDMA: 여러 사용자에게 부반송파 자원을 나누어 주는 다중접속 방식']} />

      <Title size="md">3) Wi-Fi와 근거리 무선통신</Title>
      <P>무선 LAN의 대표 기술은 Wi-Fi다.</P>
      <div className="flex flex-col gap-3 rounded-xl border border-[#e5e5e5] p-3">
        <WifiRow src={`${IMG}/3.jpg`} alt="Wi-Fi 6 무선 공유기" source={SRC[3]} title="Wi-Fi 6" detail="OFDMA 등을 활용해 다수 단말의 통신 효율을 높인 무선랜 기술." />
        <Divider subtle />
        <WifiRow src={`${IMG}/4.jpg`} alt="Wi-Fi 6E 무선 공유기" source={SRC[4]} title="Wi-Fi 6E" detail="Wi-Fi 6 기술을 6GHz 주파수 대역으로 확장." />
        <Divider subtle />
        <WifiRow src={`${IMG}/5.jpg`} alt="Wi-Fi 7 무선 공유기" source={SRC[5]} title="Wi-Fi 7" detail="더 넓은 채널과 다중 링크 동작(MLO)으로 처리량과 지연 개선." />
      </div>
      <P>근거리 무선통신도 중요하다.</P>
      <Table
        head={['기술', '특징']}
        rows={[
          ['Bluetooth', '단거리 기기 연결'],
          ['NFC', '수 cm 이내 근거리 통신'],
          ['UWB', '정밀 거리 측정 및 위치 인식'],
          ['WPAN', '개인 주변의 무선 네트워크'],
          ['WBAN', '인체 주변 센서 네트워크'],
        ]}
      />

      <Title size="md">4) 이동통신의 발전</Title>
      <P>이동통신은 1세대부터 5세대까지 데이터 전송 속도와 서비스 범위를 지속적으로 발전시켜 왔다.</P>
      <div className="flex flex-col gap-2 rounded-xl border border-[#e5e5e5] p-3">
        <p className="text-[16px] font-semibold leading-7 text-[#0d0d0d]">이동통신 세대별 발전</p>
        <Bullets
          ordered
          items={[
            <>
              <B>1G — 아날로그 음성</B>
              <br />
              아날로그 기반 이동전화
            </>,
            <>
              <B>2G — 디지털 음성</B>
              <br />
              디지털 음성 및 문자 서비스
            </>,
            <>
              <B>3G — 모바일 데이터</B>
              <br />
              인터넷 접속 및 멀티미디어 서비스 확대
            </>,
            <>
              <B>4G LTE — 고속 IP 통신</B>
              <br />
              OFDMA 기반 무선 접속과 All-IP 구조
            </>,
            <>
              <B>5G — 초연결·초저지연</B>
              <br />
              eMBB · URLLC · mMTC
            </>,
            <>
              <B>6G — 지능형 초연결</B>
              <br />
              AI 네이티브 네트워크, 통신·센싱 융합 등 연구 및 표준화
            </>,
          ]}
        />
      </div>
      <P>5G의 세 가지 대표 서비스 유형은 반드시 기억해야 한다.</P>
      <Table
        head={['구분', '의미', '활용']}
        rows={[
          ['eMBB', '초고속 대용량 통신', '고화질 영상'],
          ['URLLC', '초저지연·고신뢰 통신', '산업제어, 원격제어'],
          ['mMTC', '대규모 사물 연결', 'IoT 센서'],
        ]}
      />
      <P>추가로 다음 기술을 연결해서 공부한다.</P>
      <Bullets items={['NR: 5G New Radio', 'FDD: 상·하향 주파수 분리', 'MC: 다중 반송파 기술', 'SON: 네트워크 자동 최적화', 'LEO: 저궤도 위성통신', 'LTE-R: 철도 통신', 'PS-LTE: 재난안전 통신', 'LTE-U: 비면허 대역 활용 LTE 기술']} />
      <P>
        <B>기술사 핵심:</B> 무선통신의 기본 원리인 변조·다중화·다중접속에서 출발해 Wi-Fi, LTE, 5G, 6G로 발전하는 흐름을 이해한다.
      </P>
      <Divider />

      <Title size="md">④ 사물인터넷 — 모든 사물을 연결한다</Title>
      <P>
        <B>핵심 질문: 사람뿐 아니라 센서, 기계, 차량, 가전제품까지 네트워크에 연결하려면 어떻게 해야 하는가?</B>
      </P>
      <P>기존 네트워크는 주로 컴퓨터와 사람이 사용하는 장치를 연결하는 데 초점을 맞췄다.</P>
      <P>하지만 IoT가 등장하면서 연결 대상이 사물로 확대되었다.</P>
      <P>센서가 데이터를 수집하고, 네트워크를 통해 서버로 전송하며, 서버가 분석한 결과를 다시 장치에 전달하는 구조다.</P>

      <Title size="md">1) IoT 전체 구조</Title>
      <div className="flex flex-col gap-2 rounded-xl border border-[#e5e5e5] p-3">
        <p className="text-[16px] font-semibold leading-7 text-[#0d0d0d]">IoT 통신 구조</p>
        <FlowStep bg="#E8F3EB" color="#285C3B" title="① 디바이스 계층" detail="센서 · 액추에이터 · 스마트 기기" />
        <ArrowDown />
        <FlowStep bg="#E7F0FC" color="#244C79" title="② 네트워크 계층" detail="Wi-Fi · Bluetooth · Zigbee · LoRa · NB-IoT" />
        <ArrowDown />
        <FlowStep bg="#F2ECFA" color="#63448B" title="③ 플랫폼 계층" detail="데이터 수집 · 저장 · 분석 · 장치 관리" />
        <ArrowDown />
        <FlowStep bg="#FCF0E5" color="#80501D" title="④ 서비스 계층" detail="스마트홈 · 스마트팩토리 · 스마트팜 · 물류" />
      </div>
      <P>IoT는 단순히 사물을 인터넷에 연결하는 것이 아니다.</P>
      <P>사물에서 데이터를 수집하고, 데이터를 분석하여 실제 업무와 서비스에 활용하는 것이 핵심이다.</P>

      <Title size="md">2) IoT 통신 프로토콜</Title>
      <P>IoT 기기는 일반 컴퓨터보다 처리 능력, 메모리, 배터리 등의 자원이 제한적인 경우가 많다.</P>
      <P>따라서 가볍고 효율적인 통신 프로토콜이 필요하다.</P>
      <Table
        head={['프로토콜', '핵심 개념']}
        rows={[
          ['MQTT', '브로커 기반 발행·구독'],
          ['CoAP', '제한된 장치를 위한 경량 REST 방식'],
          ['XMPP', 'XML 기반 메시징'],
          ['LwM2M', 'IoT 장치 등록 및 관리'],
          ['Matter', '스마트홈 기기 간 상호운용성 표준'],
        ]}
      />
      <P>여기서는 MQTT와 CoAP의 차이를 반드시 이해해야 한다.</P>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="flex flex-col gap-2 rounded-xl border border-[#e5e5e5] p-3">
          <p className="text-[16px] font-semibold leading-7 text-[#0d0d0d]">MQTT</p>
          <Figure src={`${IMG}/6.jpg`} ratio="5 / 4" alt="MQTT 발행 구독 브로커 구조" source={SRC[6]} />
          <p className="text-[14px] leading-6 text-[#0d0d0d]">발행자와 구독자가 브로커를 통해 메시지를 주고받는 구조.</p>
        </div>
        <div className="flex flex-col gap-2 rounded-xl border border-[#e5e5e5] p-3">
          <p className="text-[16px] font-semibold leading-7 text-[#0d0d0d]">CoAP</p>
          <Figure src={`${IMG}/7.jpg`} ratio="5 / 4" alt="CoAP 클라이언트 서버 요청 응답" source={SRC[7]} />
          <p className="text-[14px] leading-6 text-[#0d0d0d]">클라이언트와 서버가 경량 요청·응답 방식으로 통신하는 구조.</p>
        </div>
      </div>

      <Title size="md">3) IoT 저전력 통신</Title>
      <P>IoT 센서는 배터리로 장기간 동작해야 하는 경우가 많다.</P>
      <P>따라서 적은 전력으로 먼 거리까지 데이터를 전송할 수 있는 기술이 중요하다.</P>
      <Table
        head={['기술', '특징']}
        rows={[
          ['LPWAN', '저전력·장거리 통신망의 총칭'],
          ['LoRa', '비면허 주파수 기반 장거리 저전력 통신'],
          ['NB-IoT', '면허 대역 기반 셀룰러 IoT'],
          ['Zigbee', '저전력 근거리 메시 네트워크'],
          ['WPAN', '개인 주변의 무선 연결망'],
          ['WBAN', '인체 주변의 센서 통신망'],
        ]}
      />

      <Title size="md">4) IoT의 확장</Title>
      <P>IoT는 다양한 산업으로 확장되고 있다.</P>
      <Bullets
        items={[
          'IoE: 사람, 프로세스, 데이터, 사물까지 연결하는 개념',
          'WoT: 웹 기술을 활용해 사물을 웹 자원으로 다루는 구조',
          'M2M: 기계 간 자동 통신',
          'Smart Home: 가전제품과 주거 환경 연결',
          'Smart Fish Farm: 양식장의 수질·생육 상태 자동 관리',
          'V2V: 차량 간 직접 통신',
          'C-V2X: 셀룰러 네트워크 기반 차량 통신',
          'WAVE: 차량 환경을 위한 무선 접속 기술',
        ]}
      />

      <Title size="md">5) 차량 통신의 발전</Title>
      <P>차량이 네트워크에 연결되면 차량끼리 위험 정보를 주고받거나 도로 인프라와 통신할 수 있다.</P>
      <div className="flex flex-col gap-2 rounded-xl border border-[#e5e5e5] p-3">
        <p className="text-[16px] font-semibold leading-7 text-[#0d0d0d]">V2X 통신 구조</p>
        <div className="grid grid-cols-2 gap-2">
          <FlowStep bg="#f4f4f4" title="V2V" detail="차량 ↔ 차량" />
          <FlowStep bg="#f4f4f4" title="V2I" detail="차량 ↔ 인프라" />
          <FlowStep bg="#f4f4f4" title="V2P" detail="차량 ↔ 보행자" />
          <FlowStep bg="#f4f4f4" title="V2N" detail="차량 ↔ 네트워크" />
        </div>
        <FlowStep bg="#E7F0FC" color="#244C79" title="V2X" detail="차량과 주변 환경의 종합적인 통신" />
      </div>
      <P>
        <B>기술사 핵심:</B> IoT는 연결 자체보다 센서 데이터 수집, 저전력 통신, 플랫폼 연계, 서비스 활용으로 이어지는 전체 구조를 이해해야 한다.
      </P>
      <Divider />

      <Title size="md">⑤ 소프트웨어 정의·변조 — 네트워크를 유연하게 제어한다</Title>
      <P>
        <B>핵심 질문: 네트워크 장비를 일일이 설정하지 않고 소프트웨어로 제어하며, 변화하는 서비스 요구에 맞춰 네트워크를 유연하게 구성하려면 어떻게 해야 하는가?</B>
      </P>
      <P>기존 네트워크는 라우터와 스위치 등 개별 장비가 자체적으로 제어 기능과 데이터 전달 기능을 수행했다.</P>
      <P>네트워크 규모가 커지고 클라우드, 데이터센터, 모바일 서비스가 확산되면서 기존 방식에는 한계가 생겼다.</P>
      <P>장비마다 설정을 변경해야 하고, 새로운 서비스를 도입할 때 네트워크를 유연하게 구성하기 어려웠다.</P>
      <P>이러한 문제를 해결하기 위해 SDN과 NFV 같은 기술이 등장했다.</P>

      <Title size="md">1) 기존 네트워크와 SDN의 차이</Title>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="flex flex-col gap-2 rounded-xl border border-[#e5e5e5] p-3">
          <p className="text-[16px] font-semibold leading-7 text-[#0d0d0d]">기존 네트워크</p>
          <Figure src={`${IMG}/8.jpg`} ratio="5 / 4" alt="라우터마다 분산된 제어 평면" source={SRC[8]} />
          <p className="text-[14px] leading-6 text-[#0d0d0d]">각 네트워크 장비가 제어와 데이터 전달 기능을 함께 수행.</p>
        </div>
        <div className="flex flex-col gap-2 rounded-xl border border-[#e5e5e5] p-3">
          <p className="text-[16px] font-semibold leading-7 text-[#0d0d0d]">SDN 네트워크</p>
          <Figure src={`${IMG}/9.jpg`} ratio="5 / 4" alt="SDN 응용, 제어, 데이터 평면" source={SRC[9]} />
          <p className="text-[14px] leading-6 text-[#0d0d0d]">제어 평면과 데이터 전달 평면을 분리하고 컨트롤러에서 정책을 관리.</p>
        </div>
      </div>
      <P>SDN의 핵심은 다음과 같다.</P>
      <Bullets
        items={[
          'Control Plane: 경로 및 전달 정책 결정',
          'Data Plane: 실제 패킷 전달',
          'SDN Controller: 네트워크의 중앙 제어 및 정책 관리',
          'OpenFlow: 컨트롤러와 스위치 사이에서 플로우 규칙을 제어하는 대표적인 프로토콜',
        ]}
      />

      <Title size="md">2) NFV와 네트워크 가상화</Title>
      <P>SDN이 네트워크 제어 방식을 바꾸는 기술이라면 NFV는 네트워크 기능을 구현하는 방식을 바꾼다.</P>
      <P>기존에는 방화벽, 라우터, 로드밸런서 등의 기능을 전용 하드웨어 장비로 구현하는 경우가 많았다.</P>
      <P>NFV는 이러한 기능을 범용 서버의 소프트웨어 형태로 구현한다.</P>
      <Table
        head={['기술', '핵심 역할']}
        rows={[
          ['SDN', '제어 평면과 데이터 평면 분리'],
          ['NFV', '네트워크 기능의 소프트웨어화'],
          ['SD-WAN', '소프트웨어 정책 기반 광역망 관리'],
          ['ORAN', '개방형 인터페이스 기반 무선 접속망 구조'],
          ['OpenFlow', 'SDN 제어 프로토콜'],
        ]}
      />
      <P>SDN과 NFV는 서로 보완적인 관계다.</P>
      <Bullets items={['SDN: 네트워크를 어떻게 제어할 것인가?', 'NFV: 네트워크 기능을 어떻게 구현할 것인가?']} />

      <Title size="md">3) 네트워크 가상화와 오버레이</Title>
      <P>클라우드와 데이터센터에서는 물리 네트워크 위에 여러 개의 논리적 네트워크를 구성할 필요가 있다.</P>
      <P>이때 활용하는 것이 네트워크 가상화와 오버레이다.</P>
      <Table
        head={['기술', '핵심 개념']}
        rows={[
          ['MPLS', '패킷에 부여된 레이블을 기반으로 전달'],
          ['Overlay Network', '기존 네트워크 위에 논리적인 네트워크 구성'],
          ['Tor Network', '여러 중계 노드와 다중 암호화로 익명성 강화'],
          ['Ad-hoc Network', '고정 인프라 없이 단말끼리 임시 네트워크 구성'],
        ]}
      />
      <P>예를 들어 기업의 클라우드 환경에서 물리적인 네트워크 장비를 공유하면서도 서로 다른 고객에게 독립적인 논리 네트워크를 제공할 수 있다.</P>
      <P>이것이 오버레이 네트워크의 대표적인 활용 사례다.</P>

      <Title size="md">4) 오류 검출과 오류 정정</Title>
      <P>네트워크는 데이터를 전송하는 과정에서 잡음, 간섭, 신호 감쇠 등으로 오류가 발생할 수 있다.</P>
      <P>따라서 수신 측에서 데이터가 정상적으로 전달되었는지 확인하는 기술이 필요하다.</P>
      <P>여기서는 오류 검출과 오류 정정을 구분해야 한다.</P>
      <div className="flex flex-col gap-2 rounded-xl border border-[#e5e5e5] p-3">
        <p className="text-[16px] font-semibold leading-7 text-[#0d0d0d]">오류 제어 방식</p>
        <FlowStep bg="#E7F0FC" color="#244C79" title="데이터 전송 중 오류 발생" />
        <ArrowDown />
        <div className="grid gap-2 sm:grid-cols-2">
          <div className="flex flex-col gap-1 rounded-lg bg-[#E8F3EB] p-3">
            <p className="text-[16px] font-semibold leading-7 text-[#0d0d0d]">① BEC / ARQ</p>
            <p className="text-[13px] leading-5 text-[#285C3B]">오류를 검출하고 송신 측에 재전송 요청</p>
            <span className="w-fit rounded-full bg-[#dcfce7] px-2 py-0.5 text-[12px] font-medium text-[#166534]">재전송 기반</span>
          </div>
          <div className="flex flex-col gap-1 rounded-lg bg-[#F2ECFA] p-3">
            <p className="text-[16px] font-semibold leading-7 text-[#0d0d0d]">② FEC</p>
            <p className="text-[13px] leading-5 text-[#63448B]">추가 부호를 이용해 수신 측에서 자체 복구</p>
            <span className="w-fit rounded-full bg-[#dbeafe] px-2 py-0.5 text-[12px] font-medium text-[#1e40af]">자체 정정 기반</span>
          </div>
        </div>
      </div>
      <P>대표적인 오류 제어 기술은 다음과 같다.</P>
      <Table
        head={['기술', '역할']}
        rows={[
          ['CRC', '다항식 나눗셈 기반 오류 검출'],
          ['Hamming Code', '패리티 비트를 이용한 오류 검출 및 정정'],
          ['ARQ', '오류 발생 시 재전송 요청'],
          ['FEC', '여분의 부호로 오류 자체 정정'],
          ['BEC', '오류 검출 후 재전송하는 방식의 분류'],
        ]}
      />
      <P>특히 CRC는 오류 검출 기술이고, Hamming Code는 대표적인 오류 정정 기술이라는 점을 구분한다.</P>

      <Title size="md">5) 네트워크의 발전 방향</Title>
      <P>네트워크는 단순한 물리적 연결에서 점점 지능적이고 유연한 구조로 발전하고 있다.</P>
      <div className="flex flex-col gap-2 rounded-xl border border-[#e5e5e5] p-3">
        <p className="text-[16px] font-semibold leading-7 text-[#0d0d0d]">네트워크 기술 발전 방향</p>
        <FlowStep bg="#f4f4f4" title="전용 네트워크 장비 중심" />
        <ArrowDown />
        <FlowStep bg="#E7F0FC" color="#244C79" title="SDN · NFV" detail="소프트웨어 기반 제어 및 가상화" />
        <ArrowDown />
        <FlowStep bg="#E8F3EB" color="#285C3B" title="SD-WAN · ORAN" detail="개방형·정책 기반 네트워크 운영" />
        <ArrowDown />
        <FlowStep bg="#F2ECFA" color="#63448B" title="AI 기반 네트워크" detail="자동 최적화 · 장애 예측 · 자율 운영" />
      </div>
      <P>
        <B>기술사 핵심:</B> SDN과 NFV의 차이, 제어 평면과 데이터 평면의 분리, 네트워크 가상화, 오류 제어를 연결해 이해한다.
      </P>
      <Divider />

      <Title size="lg">3. 5개 영역의 상호 관계</Title>
      <P>지금까지 배운 내용을 하나의 물류회사 네트워크에 적용해 보자.</P>
      <P>본사, 해외 지사, 물류센터, 외부 화주, 스마트 물류 장비가 서로 연결되는 환경이다.</P>
      <Table
        head={['영역', '실제 적용 사례']}
        rows={[
          ['① 망의 층과 주소', 'IP 주소, 라우터, 스위치, TCP 통신'],
          ['② 품질·이름·응용', 'DNS, CDN, QoS, ERP 웹서비스'],
          ['③ 무선·이동통신', 'Wi-Fi, 5G, 물류센터 무선망'],
          ['④ 사물인터넷', '컨테이너 센서, GPS, 차량 통신'],
          ['⑤ 소프트웨어 정의·변조', 'SD-WAN, SDN, 네트워크 가상화'],
        ]}
      />
      <P>전체적으로 보면 다음과 같다.</P>
      <div className="flex flex-col gap-2 rounded-xl border border-[#e5e5e5] p-3">
        <p className="text-[16px] font-semibold leading-7 text-[#0d0d0d]">물류회사 디지털네트워크 구성 예시</p>
        <FlowStep bg="#f4f4f4" title="본사 · 해외 지사 · 물류센터" />
        <ArrowDown />
        <FlowStep bg="#E7F0FC" color="#244C79" title="유무선 네트워크" detail="Ethernet · Wi-Fi · LTE · 5G" />
        <ArrowDown />
        <FlowStep bg="#E8F3EB" color="#285C3B" title="네트워크 연결 및 경로 제어" detail="IP · Routing · TCP · SD-WAN" />
        <ArrowDown />
        <FlowStep bg="#F2ECFA" color="#63448B" title="응용 및 데이터 서비스" detail="DNS · HTTP · ERP · WMS · CDN" />
        <ArrowDown />
        <FlowStep bg="#FCF0E5" color="#80501D" title="IoT 및 물류 데이터" detail="GPS · 차량 · 컨테이너 센서 · MQTT" />
        <ArrowDown />
        <FlowStep bg="#f4f4f4" title="통합 물류 서비스" />
      </div>
      <Divider />

      <Title size="lg">4. 기술사 시험 관점에서 반드시 연결할 주제</Title>
      <P>135개 키워드를 모두 같은 비중으로 공부할 필요는 없다.</P>
      <P>먼저 네트워크의 기본 원리를 이해하고, 주요 기술 간의 차이와 발전 방향을 연결하는 것이 중요하다.</P>
      <Table
        head={['핵심 주제', '함께 연결할 키워드']}
        rows={[
          ['네트워크 기본 구조', 'OSI 7계층, TCP/IP, Ethernet, MAC, IP'],
          ['IP 주소 체계', 'IPv4, IPv6, CIDR, Subnetting, VLSM'],
          ['라우팅', '정적·동적 라우팅, OSPF, BGP'],
          ['전송 제어', 'TCP, UDP, 흐름제어, 혼잡제어, ARQ'],
          ['서비스 품질', 'QoS, IntServ, DiffServ, Traffic Shaping'],
          ['웹 및 응용', 'DNS, HTTP/2, HTTP/3, CDN, GSLB'],
          ['무선통신', 'Wi-Fi, OFDM, OFDMA, QAM'],
          ['이동통신', 'LTE, 5G, 6G, NR, eMBB, URLLC, mMTC'],
          ['IoT', 'MQTT, CoAP, LPWAN, LoRa, NB-IoT'],
          ['네트워크 가상화', 'SDN, NFV, SD-WAN, ORAN, Overlay'],
          ['오류 제어', 'CRC, Hamming Code, ARQ, FEC'],
        ]}
      />
      <P>특히 다음 다섯 가지는 비교형 문제에 대비해야 한다.</P>
      <Bullets ordered items={['OSI 7계층과 TCP/IP 모델', 'TCP와 UDP', 'IPv4와 IPv6', 'IntServ와 DiffServ', 'SDN과 NFV']} />

      <Title size="lg">5. 최종적으로 기억할 학습 구조</Title>
      <div className="flex flex-col gap-3 rounded-xl border border-[#e5e5e5] p-3">
        <p className="text-[16px] font-semibold leading-7 text-[#0d0d0d]">디지털네트워크 핵심 요약</p>
        <Table
          head={['번호', '영역', '역할']}
          rows={[
            ['①', '망의 층과 주소', '데이터를 전달할 기본 규칙을 만든다'],
            ['②', '품질·이름·응용', '빠르고 정확하게 전달한다'],
            ['③', '무선·이동통신', '이동하면서도 연결한다'],
            ['④', '사물인터넷', '모든 사물을 연결한다'],
            ['⑤', '소프트웨어 정의·변조', '네트워크를 유연하게 제어한다'],
          ]}
        />
        <Divider subtle />
        <p className="text-[16px] font-semibold leading-7 text-[#0d0d0d]">최종 목적</p>
        <div className="grid grid-cols-3 gap-2">
          <FlowStep bg="#E7F0FC" color="#244C79" title="연결성" detail="Connectivity" />
          <FlowStep bg="#E8F3EB" color="#285C3B" title="신뢰성" detail="Reliability" />
          <FlowStep bg="#FCF0E5" color="#80501D" title="효율성" detail="Efficiency" />
        </div>
      </div>

      <Title size="md">6. 학습 우선순위</Title>
      <P>정보관리기술사 관점에서 다음 순서로 학습하는 것을 권장한다.</P>
      <Table
        head={['우선순위', '영역', '학습 방향']}
        rows={[
          ['1순위', '망의 층과 주소', 'OSI, TCP/IP, IP, 라우팅, TCP 원리'],
          ['2순위', '무선·이동통신', 'Wi-Fi, LTE, 5G, OFDM'],
          ['3순위', '소프트웨어 정의', 'SDN, NFV, SD-WAN'],
          ['4순위', '품질·이름·응용', 'QoS, DNS, HTTP, CDN'],
          ['5순위', '사물인터넷', 'IoT 구조, MQTT, LPWAN, V2X'],
        ]}
      />
      <P>
        <B>학습할 때 주의할 점</B>
      </P>
      <Bullets
        items={[
          '①은 네트워크의 기초이므로 가장 깊이 있게 이해해야 한다.',
          '②는 주요 프로토콜과 품질 보장 기술의 차이를 이해한다.',
          '③은 통신 원리와 세대별 발전 방향을 중심으로 공부한다.',
          '④는 IoT 전체 구조와 대표 프로토콜의 특징을 이해한다.',
          '⑤는 SDN과 NFV의 차이 및 네트워크 가상화의 등장 배경을 이해한다.',
        ]}
      />
      <P>또한 현재 목차에는 일부 용어의 분류가 혼재되어 있다. 예를 들어 CRC와 Hamming Code는 오류 제어 영역이지만 SDN과 동일한 기술 계열은 아니다. 목차의 학습 위치는 유지하더라도 실제 개념의 상위 분류는 구분해서 이해하는 것이 좋다.</P>
      <P>
        <B>가장 중요한 것은 네트워크를 하나의 연결 구조로 이해하는 것이다.</B>
      </P>
      <P>데이터가 만들어지고 → 주소를 부여받고 → 경로를 선택하고 → 유선·무선으로 전달되고 → 전송 품질을 관리하고 → 최종 서비스에 도달한다.</P>
      <P>이 전체 흐름을 이해하면 135개 개별 키워드가 각각 어떤 역할을 하는지 자연스럽게 연결된다.</P>
    </GtpDialog>
  );
}
