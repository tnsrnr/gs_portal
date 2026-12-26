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

function Flow({ steps, both }: { steps: { title: string; detail?: string }[]; both?: boolean }) {
  return (
    <div className="flex flex-col gap-2 rounded-xl border border-[#e5e5e5] p-3">
      {steps.map((step, index) => (
        <div key={step.title} className="flex flex-col gap-2">
          {index > 0 && (both ? <p className="text-center text-[18px] leading-none text-[#8f8f8f]">↕</p> : <ArrowDown />)}
          <FlowStep bg="#f4f4f4" title={step.title} detail={step.detail} />
        </div>
      ))}
    </div>
  );
}

export function GptSvcDialog({ onClose }: { onClose: () => void }) {
  return (
    <GtpDialog label="gpt 디지털서비스 흐름 설명" onClose={onClose}>
      <Title size="xl">4. 디지털서비스</Title>
      <P>
        디지털서비스는 네트워크, 클라우드, 인공지능, 데이터 등의 기술을 실제 사용자와 산업 현장에 적용하여 <B>새로운 가치를 제공하는 응용 기술 영역</B>이다.
      </P>
      <P>앞서 학습한 디지털네트워크가 데이터를 전달하는 기반이고, 디지털시큐리티가 정보와 시스템을 보호하는 기반이라면, 디지털서비스는 그 기반 위에서 사용자가 실제로 이용하는 서비스를 구현하는 영역이다.</P>
      <P>정보관리기술사 관점에서는 개별 기술의 정의를 외우는 것보다 다음 질문에 답할 수 있어야 한다.</P>
      <Bullets
        items={[
          '사용자가 서비스를 어떻게 이용하는가?',
          '서비스는 어떤 시스템 구조로 구현되는가?',
          '컴퓨팅 자원을 어떻게 효율적으로 제공하는가?',
          '디지털 기술은 도시·교통·의료·제조·에너지 산업을 어떻게 바꾸는가?',
          '새로운 디지털 서비스에서 신뢰와 윤리는 어떻게 확보하는가?',
        ]}
      />

      <Title size="lg">1. 전체 학습 흐름</Title>
      <P>디지털서비스의 6개 영역은 다음과 같은 순서로 이해하면 된다.</P>
      <div className="flex flex-col gap-3 rounded-xl border border-[#e5e5e5] p-3">
        <FlowStep bg="#E8F1FC" color="#244A70" title="① 화면과 연결" detail="사용자가 서비스를 이용하는 접점과 시스템 연계 · UI·UX → 웹 → API → 서비스 연계" />
        <ArrowDown />
        <FlowStep bg="#E8F1FC" color="#244A70" title="② 클라우드와 가상화" detail="서비스를 실행할 컴퓨팅 인프라 확보 · 가상화 → 컨테이너 → 클라우드 네이티브" />
        <ArrowDown />
        <FlowStep bg="#E8F1FC" color="#244A70" title="③ 도시·이동" detail="공간과 이동 수단에 디지털 기술 적용 · GIS·GPS → ITS → 자율주행·XR" />
        <ArrowDown />
        <FlowStep bg="#E8F1FC" color="#244A70" title="④ 건강·제조·에너지" detail="산업 현장의 데이터화와 지능화 · 의료정보 → 스마트공장 → 디지털 트윈 → 스마트그리드" />
        <ArrowDown />
        <FlowStep bg="#E8F1FC" color="#244A70" title="⑤ 블록체인·가상세계" detail="디지털 환경에서 신뢰와 새로운 경제·업무 방식 구현 · 분산원장 → 스마트컨트랙트 → 메타버스·AI 에이전트" />
        <ArrowDown />
        <FlowStep bg="#E8F1FC" color="#244A70" title="⑥ 생활·교육·미디어" detail="일상생활과 공공서비스로 디지털 기술 확산 · RFID → 미디어·교육 → 디지털 정부" />
      </div>
      <P>
        전체적으로 보면 <B>서비스 접점 → 서비스 실행 환경 → 산업 적용 → 신뢰 확보 → 생활 확산</B>이라는 흐름이다.
      </P>
      <Divider />

      <Title size="lg">2. 화면과 연결 — 사용자가 서비스를 이용하는 접점</Title>
      <p className="text-[13px] leading-5 text-[#5d5d5d]">38개 키워드 · 3개 조각</p>

      <Title size="md">2.1 왜 이 영역을 먼저 배울까?</Title>
      <P>아무리 좋은 시스템을 개발해도 사용자가 이용하기 어렵다면 서비스로서 가치가 떨어진다.</P>
      <P>예를 들어 물류 ERP를 개발했다고 가정하자.</P>
      <Bullets items={['사용자가 화면에서 업무를 입력한다.', '프론트엔드가 입력을 처리한다.', '백엔드가 업무 규칙을 수행한다.', 'API를 통해 다른 시스템과 데이터를 교환한다.', '결과를 다시 화면에 보여준다.']} />
      <P>이것이 디지털서비스의 기본적인 구조다.</P>

      <Title size="md">2.2 UX와 UI: 사용자가 서비스를 경험하는 방법</Title>
      <P>먼저 사용자 경험을 설계해야 한다.</P>
      <Table
        head={['구분', '핵심 개념', '기술사 관점']}
        rows={[
          ['UX', '서비스 이용 전 과정에서 느끼는 경험', '편의성, 만족도, 효율성'],
          ['UI', '사용자가 직접 보고 조작하는 화면', '화면 구성, 입력, 메뉴, 버튼'],
          ['직감기술', '별도 설명 없이 익숙한 감각과 동작으로 이용', '직관적 인터페이스'],
          ['기술수용모델(TAM)', '지각된 유용성과 사용 용이성이 기술 수용에 영향', '기술 도입과 사용자 수용성'],
          ['웹 접근성(WA)', '장애·환경과 관계없이 웹 이용', '인식 가능성, 운용 가능성, 이해 가능성, 견고성'],
          ['전자정부 웹사이트 품질관리지침', '공공 웹사이트의 품질 기준', '접근성, 호환성, 편의성, 성능 등'],
        ]}
      />
      <P>여기서 중요한 것은 UX와 UI의 차이다.</P>
      <Bullets items={['UI는 사용자가 조작하는 수단이다.', 'UX는 서비스를 이용하면서 느끼는 전체 경험이다.']} />
      <P>예를 들어 출퇴근 앱에서 출근 버튼이 잘 보이는 것은 UI이고, 앱을 켜서 출근 처리 결과를 확인하기까지 과정이 쉽고 빠른 것은 UX다.</P>
      <P>
        <B>기술사 핵심:</B> 사용자 중심 설계, 접근성, 사용성, 기술수용성은 디지털서비스의 품질을 평가하는 중요한 기준이다.
      </P>

      <Title size="md">2.3 웹과 모바일: 다양한 기기에서 서비스를 제공</Title>
      <P>사용자 경험을 설계했다면 여러 기기에서 서비스를 제공할 방법이 필요하다.</P>
      <div className="flex flex-col gap-2 rounded-xl border border-[#e5e5e5] p-3">
        <p className="text-[16px] font-semibold leading-7 text-[#0d0d0d]">웹·모바일 서비스 발전 흐름</p>
        <FlowStep bg="#f4f4f4" title="PC 중심 웹" />
        <ArrowDown />
        <FlowStep bg="#f4f4f4" title="반응형 웹 · HTML5" />
        <ArrowDown />
        <FlowStep bg="#f4f4f4" title="모바일 웹 · 하이브리드 앱 · 네이티브 앱" />
        <ArrowDown />
        <FlowStep bg="#f4f4f4" title="다양한 기기에서 일관된 서비스 제공" />
      </div>
      <Table
        head={['기술', '핵심 역할']}
        rows={[
          ['웹', '브라우저에서 하이퍼텍스트 기반 정보와 서비스를 이용'],
          ['반응형 웹', '화면 크기에 따라 레이아웃 자동 변경'],
          ['HTML5', '웹 문서의 구조와 멀티미디어 등 기능을 표현하는 표준'],
          ['모바일 앱', '스마트폰에서 실행하는 응용 프로그램'],
          ['하이브리드 앱', '웹 기술과 네이티브 실행 환경을 결합'],
          ['성능 향상', '응답시간, 렌더링, 전송량을 줄여 체감 속도 개선'],
        ]}
      />
      <P>웹 기술의 내부 구조도 알아야 한다.</P>
      <Bullets
        items={[
          'DOM: HTML/XML 문서를 트리 형태의 객체로 표현한다. JavaScript가 화면 요소를 탐색하고 변경할 수 있다.',
          'SAX: XML을 순차적으로 읽으며 요소 발견 등의 이벤트를 발생시키는 파서 방식이다. 대용량 XML 처리에 유리하다.',
          'XML: 태그를 이용해 데이터의 구조와 의미를 표현하는 마크업 언어다.',
          'DTD / XML Schema: XML 문서의 허용 구조와 데이터 형식, 제약 조건을 정의한다.',
          'AJAX: 페이지 전체를 새로고침하지 않고 서버와 비동기 통신해 일부 화면을 갱신한다.',
          'jQuery: DOM 탐색, 이벤트 처리, AJAX 등을 간결하게 작성하도록 돕는 JavaScript 라이브러리.',
          'Cookie: 브라우저에 작은 데이터를 저장해 요청 간 상태나 사용자 정보를 유지하는 수단이다.',
        ]}
      />
      <P>여기서 DOM과 SAX는 XML을 다루는 방식이라는 점에서 대비할 수 있다. DOM은 문서 전체를 트리 구조로 다루고, SAX는 순차적으로 읽으며 이벤트를 처리한다.</P>

      <Title size="md">2.4 API와 시스템 연계: 서비스를 연결하는 방법</Title>
      <P>이제 화면과 모바일 환경이 준비되었다. 다음 문제는 서로 다른 시스템이 데이터를 주고받는 것이다.</P>
      <P>예를 들어 포워딩 ERP에서 화주 포털로 운송 상태를 제공하거나, ERP와 외부 전자세금계산서 시스템을 연결해야 한다.</P>
      <P>이때 API와 웹 서비스 기술을 사용한다.</P>
      <Table
        head={['기술', '핵심 개념']}
        rows={[
          ['API', '프로그램이 다른 프로그램의 기능과 데이터에 접근하는 인터페이스'],
          ['Open API', '외부 개발자에게 사용 조건을 정해 공개한 API'],
          ['REST', '자원을 URI로 표현하고 HTTP 메서드 등 웹 표준을 활용하는 아키텍처 스타일'],
          ['RESTful', 'REST의 원칙을 적절히 따르는 서비스'],
          ['SOAP', 'XML 기반 메시지와 정해진 메시지 구조를 사용하는 프로토콜'],
          ['Web Service', '네트워크를 통해 시스템 간 기능을 제공하고 호출하는 방식'],
          ['Node.js', 'JavaScript를 서버 측에서도 실행하는 런타임 환경'],
          ['Mashup Service', '여러 서비스의 API나 데이터를 결합해 새로운 서비스를 만드는 방식'],
        ]}
      />
      <P>
        <B>REST와 SOAP 비교</B>
      </P>
      <Table
        head={['구분', 'REST', 'SOAP']}
        rows={[
          ['성격', '아키텍처 스타일', '메시징 프로토콜'],
          ['데이터 형식', '주로 JSON, XML 등', 'XML'],
          ['통신', '주로 HTTP', 'HTTP 등 다양한 전송 방식'],
          ['특징', '단순하고 가벼운 연계에 적합', '엄격한 메시지 구조와 확장 규격'],
          ['활용', '모바일 앱, 웹 API', '기업 간 업무 연계 등'],
        ]}
      />
      <P>여기서 반드시 구분할 점이 있다.</P>
      <Bullets
        items={[
          'REST는 통신 규칙을 설계하는 아키텍처 스타일이다.',
          'HTTP는 실제 통신에 사용되는 프로토콜이다.',
          'API는 프로그램 간 기능을 연결하는 인터페이스다.',
          '웹 서비스는 네트워크를 통해 기능을 제공하는 서비스 방식이다.',
        ]}
      />

      <Title size="md">2.5 웹의 발전과 지식 연결</Title>
      <P>웹은 단순히 문서를 연결하는 것에서 시작해 사용자 참여, 의미 기반 지식 연결, AI 기반 서비스로 발전해 왔다.</P>
      <Table
        head={['기술', '핵심 개념']}
        rows={[
          ['Web 2.0', '사용자가 콘텐츠를 생산하고 공유하는 참여형 웹'],
          ['Web 3.0', '문맥에 따라 의미 기반 웹(Semantic Web) 또는 블록체인 기반 탈중앙화 웹을 지칭하므로 구분 필요'],
          ['Web 4.0', '지능형·상황 인지형·에이전트 중심 웹을 설명하는 미래적 개념'],
          ['Ontology', '개념과 개념 사이의 관계를 형식적으로 정의한 지식 모델'],
          ['RDF', '자원을 주어-술어-목적어의 삼항 구조로 표현'],
          ['Folksonomy', '사용자가 자유롭게 부여한 태그를 통해 정보를 분류'],
          ['Semantic Web GPT', '의미 기반 웹 지식과 생성형 AI를 결합한 검색·응답 개념'],
          ['검색서비스 구조', '수집 → 색인 → 질의 → 순위화 → 검색 결과 제공'],
        ]}
      />
      <P>검색엔진을 예로 들면 다음과 같다.</P>
      <Bullets
        ordered
        items={[
          '크롤러가 웹페이지를 수집한다.',
          '수집한 문서의 내용을 분석하고 색인한다.',
          '사용자가 검색어를 입력한다.',
          '검색엔진이 관련 문서를 찾아 순위를 계산한다.',
          '결과를 사용자에게 제공한다.',
        ]}
      />
      <P>Semantic Web은 단순히 문자열이 일치하는 문서를 찾는 것이 아니라, 데이터의 의미와 관계를 컴퓨터가 처리할 수 있도록 만드는 방향이다.</P>

      <Title size="md">2.6 기타 서비스 표현 기술</Title>
      <Bullets items={['QR 코드: 카메라로 읽어 URL이나 식별정보 등을 얻는 2차원 코드.', '인포그래픽스: 데이터와 정보를 시각적으로 압축해 전달하는 표현 방식.']} />
      <P>
        <B>이 영역의 핵심 흐름</B>
      </P>
      <P>사용자 경험 설계 → 웹·모바일 구현 → API 연계 → 의미 기반 정보 활용</P>
      <Divider />

      <Title size="lg">3. 클라우드와 가상화 — 서비스를 실행할 인프라</Title>
      <p className="text-[13px] leading-5 text-[#5d5d5d]">34개 키워드 · 3개 조각</p>

      <Title size="md">3.1 왜 클라우드가 등장했을까?</Title>
      <P>과거에는 기업이 서비스를 제공하려면 서버를 직접 구매하고 데이터센터에 설치해야 했다.</P>
      <P>서버를 증설하려면 장비 구매, 설치, 네트워크 구성, 운영체제 설정 등이 필요했다. 사용량이 갑자기 늘어도 즉시 대응하기 어려웠다.</P>
      <P>이러한 문제를 해결하기 위해 등장한 것이 가상화와 클라우드 컴퓨팅이다.</P>
      <P>
        <B>핵심은 물리적 자원을 논리적으로 분리하고, 필요한 만큼 빌려 쓰는 것이다.</B>
      </P>

      <Title size="md">3.2 클라우드 컴퓨팅과 서비스 모델</Title>
      <div className="flex flex-col gap-2 rounded-xl border border-[#e5e5e5] p-3">
        <p className="text-[16px] font-semibold leading-7 text-[#0d0d0d]">클라우드 서비스의 기본 구조</p>
        <FlowStep bg="#f4f4f4" title="SaaS" detail="완성된 소프트웨어를 서비스로 사용" />
        <FlowStep bg="#f4f4f4" title="PaaS" detail="응용 프로그램 개발·실행 플랫폼 제공" />
        <FlowStep bg="#f4f4f4" title="IaaS" detail="서버·스토리지·네트워크 등 인프라 제공" />
        <FlowStep bg="#ffffff" title="물리적 데이터센터 자원" />
      </div>
      <Table
        head={['모델', '제공 대상', '사용자가 주로 관리하는 것']}
        rows={[
          ['IaaS', '가상 서버, 스토리지, 네트워크', 'OS, 미들웨어, 응용프로그램'],
          ['PaaS', '개발·실행 플랫폼', '응용프로그램과 데이터'],
          ['SaaS', '완성된 소프트웨어', '사용자 설정과 업무 데이터'],
        ]}
      />
      <P>XaaS는 이러한 모델을 포괄하는 표현으로, 필요한 IT 자원을 서비스 형태로 이용하는 개념이다.</P>

      <Title size="md">3.3 클라우드 배포 모델</Title>
      <P>클라우드는 자원을 누구와 어떤 방식으로 공유하는가에 따라 구분할 수 있다.</P>
      <Table
        head={['구분', '의미']}
        rows={[
          ['Public Cloud', '클라우드 사업자가 다수 고객에게 제공하는 환경'],
          ['Private Cloud', '특정 조직이 전용으로 사용하는 환경'],
          ['Hybrid Cloud', '퍼블릭과 프라이빗 환경을 연계한 구성'],
          ['Multi Cloud', '둘 이상의 클라우드 사업자 또는 환경을 함께 사용하는 구성'],
          ['Intercloud', '서로 다른 클라우드 간 자원·서비스 연계'],
          ['Sovereign Cloud', '특정 국가의 법률·관할권·데이터 주권 요건을 충족하도록 설계한 클라우드'],
        ]}
      />
      <P>예를 들어 물류회사가 고객 포털은 퍼블릭 클라우드에서 운영하고, 핵심 ERP 데이터는 사내 데이터센터에 유지한다면 하이브리드 클라우드 구성이다.</P>
      <P>여러 퍼블릭 클라우드 사업자를 동시에 사용하면 멀티클라우드다. 두 개념은 혼동하면 안 된다.</P>

      <Title size="md">3.4 클라우드 생태계와 전환</Title>
      <Bullets
        items={[
          'CSP: 클라우드 서비스를 제공하는 사업자.',
          'CSB: 여러 클라우드 서비스를 중개하고 통합·관리하는 사업자 또는 서비스.',
          '클라우드 전환: 기존 시스템과 데이터를 클라우드 환경으로 이전하고 재구성하는 과정.',
          'Cloud Native: 클라우드의 탄력성, 분산성, 자동화를 활용하도록 응용을 설계하고 운영하는 방식.',
        ]}
      />
      <P>클라우드 전환은 단순히 서버를 옮기는 작업만 의미하지 않는다.</P>
      <Bullets items={['기존 시스템을 그대로 이전하는 Rehosting', '운영체제나 미들웨어를 일부 개선하는 Replatforming', '응용프로그램 구조 자체를 재설계하는 Refactoring']} />
      <P>이처럼 전환 전략에 따라 비용, 기간, 운영 효과가 달라진다.</P>

      <Title size="md">3.5 가상화에서 컨테이너로</Title>
      <P>클라우드의 기반 기술을 이해하려면 가상화부터 알아야 한다.</P>
      <P>과거에는 하나의 물리 서버에 하나의 운영체제를 설치하고 응용프로그램을 실행하는 방식이 일반적이었다.</P>
      <P>가상화 기술은 하나의 물리 서버를 여러 개의 논리적인 서버로 나누어 사용할 수 있도록 했다.</P>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="flex flex-col gap-2 rounded-xl border border-[#e5e5e5] p-3">
          <p className="text-[16px] font-semibold leading-7 text-[#0d0d0d]">가상머신(VM)</p>
          <div className="grid grid-cols-2 gap-2">
            <FlowStep bg="#f4f4f4" title="응용프로그램 A" detail="Guest OS A" />
            <FlowStep bg="#f4f4f4" title="응용프로그램 B" detail="Guest OS B" />
          </div>
          <FlowStep bg="#ececec" title="하이퍼바이저" />
          <FlowStep bg="#ececec" title="물리 서버 하드웨어" />
        </div>
        <div className="flex flex-col gap-2 rounded-xl border border-[#e5e5e5] p-3">
          <p className="text-[16px] font-semibold leading-7 text-[#0d0d0d]">컨테이너</p>
          <div className="grid grid-cols-2 gap-2">
            <FlowStep bg="#f4f4f4" title="응용프로그램 A" detail="라이브러리·의존성" />
            <FlowStep bg="#f4f4f4" title="응용프로그램 B" detail="라이브러리·의존성" />
          </div>
          <FlowStep bg="#ececec" title="컨테이너 런타임" />
          <FlowStep bg="#ececec" title="호스트 운영체제 커널" />
          <FlowStep bg="#ececec" title="물리 서버 하드웨어" />
        </div>
      </div>
      <Table
        head={['기술', '핵심 역할']}
        rows={[
          ['가상화', '물리 자원을 논리적으로 분리·통합'],
          ['Hypervisor', '가상머신을 생성하고 실행·관리'],
          ['VM', '독립적인 게스트 OS를 포함한 가상 컴퓨터'],
          ['컨테이너', '호스트 OS 커널을 공유하면서 프로세스와 자원을 격리'],
          ['Docker', '컨테이너 이미지 생성·배포·실행을 지원하는 플랫폼'],
          ['LXC', 'Linux 커널 기능을 활용한 시스템 컨테이너 기술'],
        ]}
      />
      <P>VM은 각각 게스트 OS를 실행하므로 상대적으로 무겁지만 운영체제 수준의 독립성이 크다. 컨테이너는 커널을 공유하기 때문에 가볍고 빠르게 배포할 수 있다.</P>

      <Title size="md">3.6 컨테이너 오케스트레이션과 클라우드 네이티브</Title>
      <P>컨테이너가 많아지면 새로운 문제가 생긴다.</P>
      <Bullets items={['컨테이너를 어느 서버에서 실행할 것인가?', '장애가 발생하면 어떻게 복구할 것인가?', '사용자가 늘어나면 어떻게 확장할 것인가?', '여러 컨테이너 간 통신과 설정을 어떻게 관리할 것인가?']} />
      <P>이 문제를 해결하는 기술이 컨테이너 오케스트레이션이다.</P>
      <Bullets items={['Kubernetes: 컨테이너 배치, 확장, 장애 복구, 서비스 검색 등을 관리한다.', 'Container Orchestration: 다수 컨테이너의 배포·확장·복구를 자동화하는 개념이다.']} />
      <div className="flex flex-col gap-2 rounded-xl border border-[#e5e5e5] p-3">
        <p className="text-[16px] font-semibold leading-7 text-[#0d0d0d]">클라우드 네이티브 실행 흐름</p>
        <FlowStep bg="#f4f4f4" title="소스 코드 작성" />
        <ArrowDown />
        <FlowStep bg="#f4f4f4" title="Docker 이미지 생성" />
        <ArrowDown />
        <FlowStep bg="#f4f4f4" title="컨테이너 실행" />
        <ArrowDown />
        <FlowStep bg="#f4f4f4" title="Kubernetes가 배치·확장·복구 관리" />
        <ArrowDown />
        <FlowStep bg="#ffffff" title="탄력적이고 자동화된 서비스 운영" />
      </div>

      <Title size="md">3.7 클라우드 인프라의 확장 개념</Title>
      <Table
        head={['기술', '의미']}
        rows={[
          ['OpenStack', '가상 서버, 네트워크, 스토리지 등을 제공하는 오픈소스 클라우드 플랫폼'],
          ['Converged Infrastructure', '서버·스토리지·네트워크를 사전 통합한 인프라'],
          ['SDDC', '데이터센터 자원을 소프트웨어로 정의하고 자동화'],
          ['SDx(SDE)', '네트워크·스토리지·컴퓨팅 등을 소프트웨어로 정의하는 접근'],
          ['NaaS', '네트워크 기능을 서비스로 제공'],
          ['Serverless Computing', '서버 운영을 직접 관리하지 않고 실행 단위로 컴퓨팅 자원을 이용'],
          ['Fog Computing', '클라우드와 IoT 기기 사이의 중간 지점에서 데이터를 처리'],
          ['Grid Computing', '분산된 컴퓨터 자원을 결합해 대규모 계산 수행'],
          ['Utility Computing', '컴퓨팅 자원을 사용량에 따라 과금'],
          ['Autonomic Computing', '시스템이 스스로 구성·복구·최적화·보호'],
          ['Intermittent Computing', '전원이 불안정한 환경에서 상태를 보존하며 계산을 이어가는 방식'],
          ['In-Memory Data Grid', '여러 서버의 메모리에 데이터를 분산 저장하고 공유'],
        ]}
      />
      <P>여기서 Fog Computing은 앞서 학습한 네트워크·IoT와 연결된다. 센서에서 발생한 데이터를 모두 중앙 클라우드로 보내지 않고 가까운 곳에서 먼저 처리하면 지연을 줄일 수 있다.</P>

      <Title size="md">3.8 가상화와 클라우드의 보안</Title>
      <P>가상화와 클라우드는 자원을 공유하기 때문에 새로운 보안 문제가 발생한다.</P>
      <Table
        head={['위협', '대응']}
        rows={[
          ['VM Escape', '하이퍼바이저 취약점 점검 및 격리 강화'],
          ['VM 간 공격', '가상 네트워크 분리와 접근 통제'],
          ['관리 콘솔 탈취', 'MFA, 최소 권한, 접근 로그'],
          ['클라우드 설정 오류', '보안 설정 점검 및 CSPM'],
          ['계정·권한 오남용', 'IAM, RBAC, 권한 정기 검토'],
          ['데이터 유출', '암호화, 키 관리, DLP'],
          ['책임 공백', 'CSP와 고객 간 공동책임모델 명확화'],
        ]}
      />
      <P>
        <B>기술사 핵심:</B> 클라우드 보안은 사업자가 모든 것을 책임지는 구조가 아니다. IaaS·PaaS·SaaS에 따라 CSP와 고객의 보안 책임 범위가 달라진다.
      </P>
      <P>
        <B>이 영역의 핵심 흐름</B>
      </P>
      <P>물리 자원 → 가상화 → 컨테이너 → 오케스트레이션 → 클라우드 네이티브</P>
      <Divider />

      <Title size="lg">4. 도시·이동 — 현실 공간과 이동 수단의 디지털화</Title>
      <p className="text-[13px] leading-5 text-[#5d5d5d]">37개 키워드 · 3개 조각</p>

      <Title size="md">4.1 왜 도시와 이동에 디지털 기술이 필요할까?</Title>
      <P>도시에는 교통, 건물, 환경, 안전, 에너지 등 수많은 데이터가 발생한다.</P>
      <P>과거에는 각각의 시설과 교통수단이 독립적으로 운영되었다. 하지만 센서, 네트워크, 위치정보 기술이 발전하면서 도시의 데이터를 통합하고 실시간으로 운영할 수 있게 되었다.</P>
      <P>이것이 스마트시티와 지능형 교통체계의 출발점이다.</P>

      <Title size="md">4.2 스마트시티와 공간정보</Title>
      <div className="flex flex-col gap-2 rounded-xl border border-[#e5e5e5] p-3">
        <p className="text-[16px] font-semibold leading-7 text-[#0d0d0d]">스마트시티의 데이터 활용 구조</p>
        <div className="grid grid-cols-2 gap-2">
          <FlowStep bg="#f4f4f4" title="교통 센서" />
          <FlowStep bg="#f4f4f4" title="환경 센서" />
          <FlowStep bg="#f4f4f4" title="CCTV·안전 정보" />
          <FlowStep bg="#f4f4f4" title="위치·시설 정보" />
        </div>
        <ArrowDown />
        <FlowStep bg="#ffffff" title="도시 데이터 통합·분석 플랫폼" />
        <ArrowDown />
        <div className="grid grid-cols-2 gap-2">
          <FlowStep bg="#f4f4f4" title="교통 최적화" />
          <FlowStep bg="#f4f4f4" title="재난 대응" />
          <FlowStep bg="#f4f4f4" title="환경 관리" />
          <FlowStep bg="#f4f4f4" title="시민 서비스" />
        </div>
      </div>
      <Table
        head={['기술', '핵심 개념']}
        rows={[
          ['u-City', '도시 시설에 정보통신기술을 적용해 생활 서비스를 제공하는 개념'],
          ['스마트시티', '데이터와 디지털 기술로 도시 기능을 통합·지능화'],
          ['GIS', '지리정보와 속성정보를 결합해 공간적으로 분석하는 시스템'],
          ['GPS', '위성 신호를 이용해 위치를 계산하는 시스템'],
          ['D-GPS', '기준국의 보정정보로 GPS 위치 오차를 줄이는 방식'],
          ['Geofencing', '가상의 지리적 경계를 설정하고 진입·이탈 시 동작 수행'],
          ['Context Aware Computing', '위치·시간·사용자 상태 등 상황정보에 따라 서비스 제공'],
          ['Ubiquitous Computing', '컴퓨터가 일상환경 곳곳에 내재되어 언제 어디서나 이용되는 개념'],
        ]}
      />
      <P>여기서 GIS와 GPS는 구분해야 한다.</P>
      <Bullets items={['GPS는 위치를 측정하는 기술이다.', 'GIS는 위치와 공간정보를 저장·분석하는 시스템이다.']} />
      <P>GPS로 차량의 위치를 얻고, GIS에서 해당 차량이 어느 도로에 있는지 분석하는 식으로 함께 사용한다.</P>

      <Title size="md">4.3 ITS에서 자율주행까지</Title>
      <P>도시의 위치정보와 교통 데이터를 활용하면 교통 운영을 지능화할 수 있다.</P>
      <Bullets
        items={[
          'ITS: 교통정보를 수집·분석해 교통 흐름과 안전을 개선하는 지능형 교통체계.',
          'C-ITS: 차량과 도로 인프라가 정보를 주고받아 교통안전과 효율을 높이는 협력형 ITS.',
          'V2X: 차량과 차량(V2V), 도로 인프라(V2I), 보행자(V2P), 네트워크(V2N) 사이의 통신.',
          'IoV: 차량이 네트워크에 연결된 하나의 노드가 되어 정보를 교환하는 개념.',
          '스마트카: 센서와 통신, 소프트웨어를 활용해 운전과 차량 서비스를 지능화한 자동차.',
        ]}
      />
      <div className="flex flex-col gap-2 rounded-xl border border-[#e5e5e5] p-3">
        <p className="text-[16px] font-semibold leading-7 text-[#0d0d0d]">자율주행 자동차의 기본 동작 흐름</p>
        <FlowStep bg="#f4f4f4" title="① 인지(Perception)" detail="RADAR · LIDAR · 카메라" />
        <ArrowDown />
        <FlowStep bg="#f4f4f4" title="② 위치 추정 및 환경 이해" detail="GPS · HD Map · 영상처리 · 컴퓨터 비전" />
        <ArrowDown />
        <FlowStep bg="#f4f4f4" title="③ 판단 및 경로 계획" detail="주행 상황 분석 · 장애물 회피 · 경로 결정" />
        <ArrowDown />
        <FlowStep bg="#f4f4f4" title="④ 제어" detail="조향 · 가속 · 제동" />
        <ArrowDown />
        <FlowStep bg="#ffffff" title="⑤ V2X로 주변 차량·인프라와 협력" />
      </div>
      <P>주요 기술을 정리하면 다음과 같다.</P>
      <Table
        head={['기술', '역할']}
        rows={[
          ['ADAS', '운전자에게 차선 유지, 충돌 방지 등의 주행 보조 기능 제공'],
          ['RADAR', '전파 반사로 물체의 거리와 상대 속도 측정'],
          ['LIDAR', '레이저로 물체의 거리와 3차원 형상 측정'],
          ['CAN', '차량 내부 전자제어장치(ECU) 간 메시지 통신'],
          ['Telematics', '차량 위치·상태 등을 통신망으로 연결하는 서비스'],
          ['AUTOSAR', '자동차 소프트웨어의 계층 및 인터페이스 표준'],
          ['ASIL', '자동차 기능 안전 위험 수준에 따른 개발 엄격도 분류'],
          ['ISO 26262', '자동차 전기·전자 시스템의 기능 안전 표준'],
          ['IEC 61508', '전기·전자·프로그램 가능한 전자 시스템의 기능 안전 기본 표준'],
        ]}
      />
      <P>특히 ASIL과 ISO 26262의 관계가 중요하다.</P>
      <P>ISO 26262는 자동차 기능 안전 표준이고, ASIL은 해당 표준에서 위험 수준에 따라 안전 요구사항의 엄격도를 분류하는 체계다.</P>

      <Title size="md">4.4 새로운 이동 수단</Title>
      <Table
        head={['기술', '핵심 개념']}
        rows={[
          ['UAM', '도심 저고도에서 사람이나 화물을 운송하는 항공 이동체계'],
          ['Drone', '원격 또는 자동으로 운용되는 무인 비행체'],
        ]}
      />
      <P>UAM은 단순히 드론을 크게 만든 개념이 아니다. 항공교통 관리, 이착륙 시설, 통신, 운항 안전 등이 결합된 새로운 교통 서비스다.</P>

      <Title size="md">4.5 영상처리와 실감형 서비스</Title>
      <P>자율주행에서 중요한 기술 중 하나가 영상처리와 컴퓨터 비전이다. 이 기술은 의료, 보안, 산업 검사 등에도 활용된다.</P>
      <Bullets items={['영상처리: 영상의 잡음 제거, 보정, 변환 등.', '컴퓨터 비전: 영상에서 객체와 장면을 인식하고 이해하는 기술.', '지능형 영상처리: 객체·행동·이상 상황 등을 자동으로 분석하는 기술.']} />
      <P>다음으로 현실과 가상정보를 결합하는 XR 기술이 있다.</P>
      <div className="grid grid-cols-2 gap-2 rounded-xl border border-[#e5e5e5] p-3">
        <FlowStep bg="#f4f4f4" title="VR" detail="현실과 분리된 가상공간에 몰입" />
        <FlowStep bg="#f4f4f4" title="AR" detail="현실 화면 위에 가상정보 중첩" />
        <FlowStep bg="#f4f4f4" title="MR" detail="현실과 가상 객체가 공간적으로 상호작용" />
        <FlowStep bg="#f4f4f4" title="XR" detail="VR·AR·MR을 포괄하는 확장현실" />
      </div>
      <P>관련 기술은 다음과 같다.</P>
      <Bullets items={['HMD: 머리에 착용하는 디스플레이 장치.', 'Wearable Computer: 몸에 착용해 정보처리와 통신을 수행하는 컴퓨터.', '360도 카메라: 주변 모든 방향의 영상을 촬영하는 카메라.', 'HDR: 밝은 부분과 어두운 부분의 표현 범위를 확대하는 기술.', 'OLED: 유기 발광 소자가 스스로 빛을 내는 디스플레이.']} />
      <P>
        <B>이 영역의 핵심 흐름</B>
      </P>
      <P>공간정보 → 위치 인식 → 교통·이동 데이터 → 자율주행 → 실감형 서비스</P>
      <Divider />

      <Title size="lg">5. 건강·제조·에너지 — 산업 현장의 디지털 전환</Title>
      <p className="text-[13px] leading-5 text-[#5d5d5d]">25개 키워드 · 2개 조각</p>

      <Title size="md">5.1 왜 산업 현장에 디지털 기술을 적용할까?</Title>
      <P>의료, 제조, 에너지는 현실 세계에서 물리적인 활동이 일어나는 대표적인 산업이다.</P>
      <P>이러한 산업은 데이터가 발생해도 과거에는 사람이 직접 확인하고 판단하는 경우가 많았다.</P>
      <P>센서, 네트워크, 데이터 분석, 인공지능이 결합하면서 현실의 상태를 디지털로 파악하고, 분석 결과를 다시 현실의 운영과 제어에 반영할 수 있게 되었다.</P>
      <P>
        핵심은 <B>현실 세계의 데이터를 디지털화하고, 분석하고, 실제 업무에 반영하는 것</B>이다.
      </P>

      <Title size="md">5.2 디지털 헬스케어</Title>
      <P>의료 분야에서는 환자 정보, 진료 기록, 의료 영상 등을 디지털로 관리한다.</P>
      <div className="flex flex-col gap-2 rounded-xl border border-[#e5e5e5] p-3">
        <p className="text-[16px] font-semibold leading-7 text-[#0d0d0d]">병원 정보시스템의 구성</p>
        <FlowStep bg="#f4f4f4" title="HIS — 병원정보시스템" detail="병원 업무 전반을 통합 관리" />
        <div className="grid grid-cols-2 gap-2">
          <FlowStep bg="#ffffff" title="EMR" detail="전자의무기록" />
          <FlowStep bg="#ffffff" title="OCS" detail="처방전달시스템" />
          <FlowStep bg="#ffffff" title="PACS" detail="의료영상 저장·전송" />
          <FlowStep bg="#ffffff" title="PHR" detail="개인건강기록" />
        </div>
      </div>
      <Table
        head={['기술', '핵심 개념']}
        rows={[
          ['Healthcare', '예방·진단·치료·건강관리를 지원하는 의료 서비스'],
          ['HIS', '병원의 진료·원무·행정 등 업무를 통합 관리'],
          ['EMR', '의료기관에서 작성·보관하는 전자의무기록'],
          ['OCS', '의사의 처방을 약제·검사·진료 부서 등에 전달'],
          ['PACS', '의료영상 저장·조회·전송 시스템'],
          ['PHR', '개인이 자신의 건강정보를 관리하는 기록'],
          ['HL7', '의료정보 시스템 간 데이터 교환 표준'],
          ['DICOM', '의료영상과 관련 정보를 저장·전송하는 표준'],
          ['u-Health', '정보통신기술로 시간·장소 제약을 줄이는 건강관리'],
          ['Smart Health', '데이터와 지능을 활용한 개인 맞춤형 건강관리'],
          ['Mobile Health 플랫폼', '모바일 기기와 건강정보·서비스를 연결하는 기반'],
          ['LAS', '문맥에 따라 위치 인식 서비스 또는 위치 인식 기능을 의미할 수 있는 용어'],
        ]}
      />
      <P>여기서는 표준의 역할을 구분해야 한다.</P>
      <Bullets items={['HL7은 의료정보 교환에 관한 표준이다.', 'DICOM은 의료영상과 관련 정보를 처리하는 표준이다.', 'EMR은 의료기록 시스템이다.', 'PACS는 의료영상 관리 시스템이다.']} />
      <P>즉, 의료정보를 교환하는 표준과 실제 업무를 수행하는 시스템은 서로 다른 개념이다.</P>

      <Title size="md">5.3 스마트공장과 Industry 4.0</Title>
      <P>제조업에서는 생산설비와 제품의 상태를 데이터로 수집하고 분석하여 생산 효율과 품질을 높인다.</P>
      <P>이를 스마트공장이라고 한다.</P>
      <Table
        head={['기술', '핵심 개념']}
        rows={[
          ['스마트공장', '설비·생산·품질 데이터를 연결해 생산을 지능화'],
          ['Industry 4.0', '연결성과 데이터 기반으로 제조업을 지능화하는 산업혁명 개념'],
          ['CPS', '물리 시스템과 컴퓨팅 시스템이 센서·통신·제어로 상호작용'],
          ['Digital Twin', '현실 자산과 연결되어 상태를 반영하는 디지털 모델'],
          ['3D Printing', '재료를 층층이 쌓아 제품을 제조하는 적층제조 기술'],
        ]}
      />
      <P>특히 CPS와 Digital Twin은 기술사에서 함께 비교하기 좋은 개념이다.</P>
      <Bullets items={['CPS는 현실 세계와 사이버 세계가 상호작용하는 시스템 구조다.', 'Digital Twin은 현실의 자산이나 공정을 디지털 모델로 표현하고 실제 데이터와 동기화하는 기술이다.']} />
      <Flow
        both
        steps={[
          { title: '현실 공장: 설비·제품·작업자' },
          { title: '센서·네트워크·산업 IoT' },
          { title: '데이터 수집·분석·Digital Twin' },
          { title: '생산계획·품질예측·설비 최적화' },
          { title: '현실 공정 제어 및 개선' },
        ]}
      />

      <Title size="md">5.4 산업제어 시스템</Title>
      <P>공장에서는 단순한 정보 조회뿐 아니라 실제 설비를 감시하고 제어해야 한다.</P>
      <P>이때 사용하는 기술이 산업제어 시스템이다.</P>
      <Table
        head={['기술', '역할']}
        rows={[
          ['SCADA', '원격 현장의 데이터를 수집해 감시·제어'],
          ['ICS', '산업 공정과 설비를 제어하는 시스템 전반'],
          ['DCS', '공정 제어 기능을 여러 제어기에 분산해 수행'],
        ]}
      />
      <P>이 세 가지는 범위가 다르다.</P>
      <Bullets items={['ICS는 산업제어 시스템 전체를 포괄하는 개념이다.', 'SCADA는 원격 감시와 제어에 중점을 둔다.', 'DCS는 공정 제어를 분산된 제어기로 수행한다.']} />
      <P>산업제어 시스템은 일반 IT 시스템과 달리 가용성과 안전성이 특히 중요하다. 보안 사고가 발생하면 정보 유출을 넘어 생산 중단이나 물리적 사고로 이어질 수 있다.</P>

      <Title size="md">5.5 스마트그리드와 에너지 관리</Title>
      <P>전력산업에서도 디지털 기술이 활용된다.</P>
      <P>기존 전력망은 발전소에서 생산한 전력을 소비자에게 공급하는 단방향 중심 구조였다. 스마트그리드는 정보통신기술을 적용해 전력 생산·공급·소비 정보를 양방향으로 교환하고 효율을 높인다.</P>
      <div className="flex flex-col gap-2 rounded-xl border border-[#e5e5e5] p-3">
        <p className="text-[16px] font-semibold leading-7 text-[#0d0d0d]">스마트그리드 구성</p>
        <FlowStep bg="#f4f4f4" title="발전·송배전" />
        <p className="text-center text-[18px] leading-none text-[#8f8f8f]">↕</p>
        <FlowStep bg="#f4f4f4" title="AMI — 양방향 전력 계량·정보 전달" />
        <p className="text-center text-[18px] leading-none text-[#8f8f8f]">↕</p>
        <FlowStep bg="#f4f4f4" title="건물·공장·가정의 에너지 관리" />
        <div className="grid grid-cols-3 gap-2">
          <FlowStep bg="#ffffff" title="BEMS" detail="건물" />
          <FlowStep bg="#ffffff" title="FEMS" detail="공장" />
          <FlowStep bg="#ffffff" title="ESS" detail="전력 저장" />
        </div>
      </div>
      <Table
        head={['기술', '핵심 개념']}
        rows={[
          ['스마트그리드', '정보통신기술을 활용한 지능형 전력망'],
          ['AMI', '전력 사용량을 양방향으로 계측하고 전달하는 인프라'],
          ['ESS', '전력을 저장했다가 필요한 시점에 공급하는 시스템'],
          ['BEMS', '건물의 에너지 사용을 모니터링하고 제어'],
          ['FEMS', '공장의 에너지 사용을 생산공정과 연계해 관리'],
        ]}
      />
      <P>
        <B>이 영역의 핵심 흐름</B>
      </P>
      <P>현실 데이터 수집 → 디지털 모델링 → 분석·예측 → 현장 제어·최적화</P>
      <Divider />

      <Title size="lg">6. 블록체인·가상세계 — 디지털 환경의 신뢰와 자율성</Title>
      <p className="text-[13px] leading-5 text-[#5d5d5d]">14개 키워드 · 2개 조각</p>

      <Title size="md">6.1 왜 블록체인이 등장했을까?</Title>
      <P>인터넷에서는 서로 모르는 사람들이 거래하거나 데이터를 교환한다.</P>
      <P>그런데 중앙 서버나 중개기관을 신뢰할 수 없다면 거래 내역을 어떻게 믿을 수 있을까?</P>
      <P>기존에는 은행, 정부, 플랫폼 기업 등 중앙기관이 거래 내역을 관리하고 검증했다.</P>
      <P>블록체인은 이러한 중앙기관에 대한 의존도를 줄이고, 여러 참여자가 거래 내역을 공동으로 검증하고 보관하는 방식을 제시했다.</P>

      <Title size="md">6.2 블록체인의 기본 구조</Title>
      <div className="flex flex-col gap-2 rounded-xl border border-[#e5e5e5] p-3">
        <p className="text-[16px] font-semibold leading-7 text-[#0d0d0d]">블록체인 구조</p>
        <div className="grid grid-cols-3 gap-2">
          <FlowStep bg="#f4f4f4" title="Block 1" detail="거래 데이터 · 이전 블록 해시" />
          <FlowStep bg="#f4f4f4" title="Block 2" detail="거래 데이터 · Block 1 해시" />
          <FlowStep bg="#f4f4f4" title="Block 3" detail="거래 데이터 · Block 2 해시" />
        </div>
        <p className="text-center text-[12px] leading-5 text-[#5d5d5d]">각 블록이 이전 블록의 해시를 포함해 연결된다.</p>
        <Divider subtle />
        <p className="text-[16px] font-semibold leading-7 text-[#0d0d0d]">분산 참여자</p>
        <div className="grid grid-cols-3 gap-2">
          <FlowStep bg="#ffffff" title="노드 A" />
          <FlowStep bg="#ffffff" title="노드 B" />
          <FlowStep bg="#ffffff" title="노드 C" />
        </div>
        <p className="text-center text-[12px] leading-5 text-[#5d5d5d]">참여 노드들이 원장 상태를 공유하고 합의한다.</p>
      </div>
      <P>블록체인의 핵심은 다음 세 가지다.</P>
      <Bullets ordered items={['분산원장: 여러 참여자가 거래 내역을 공유한다.', '암호학적 연결: 블록을 해시로 연결해 변경을 어렵게 한다.', '합의 알고리즘: 참여자들이 거래와 원장의 상태를 공동으로 인정한다.']} />

      <Title size="md">6.3 블록체인 주요 기술</Title>
      <Table
        head={['기술', '핵심 개념']}
        rows={[
          ['비트코인', '작업증명(PoW)을 활용하는 분산형 디지털 화폐 네트워크'],
          ['XRP', 'XRP Ledger를 기반으로 하는 디지털 자산 및 결제 네트워크'],
          ['Consensus Algorithm', '분산 참여자들이 원장 상태에 합의하는 절차'],
          ['블록체인 트릴레마', '탈중앙화·보안·확장성의 균형을 동시에 달성하기 어려운 문제'],
          ['Hyperledger', '기업용 허가형 분산원장 기술 프로젝트'],
          ['DeFi', '스마트컨트랙트 기반으로 금융 기능을 제공하는 탈중앙화 금융'],
          ['NFT', '대체 불가능한 고유성을 표현하는 토큰'],
          ['DID', '개인이 자신의 신원정보를 관리하고 검증 가능한 형태로 제시하는 분산 신원 기술'],
          ['CBDC', '중앙은행이 발행하는 디지털 형태의 법정화폐'],
        ]}
      />
      <P>여기서 자주 출제되는 개념이 합의 알고리즘이다.</P>
      <Bullets items={['PoW(Proof of Work): 작업 수행 경쟁을 통해 블록 생성 권한을 결정한다.', 'PoS(Proof of Stake): 지분을 기반으로 검증 참여자를 선정하는 방식이다.']} />
      <P>또 다른 중요한 개념은 오라클 문제다.</P>
      <P>
        <B>오라클 문제란 블록체인 외부의 데이터를 어떻게 신뢰할 것인가에 관한 문제다.</B>
      </P>
      <P>예를 들어 물류 블록체인에 화물 도착 정보를 기록한다고 가정하자.</P>
      <P>블록체인에 기록된 정보가 이후 변경되기 어렵더라도, 최초 입력된 도착 정보 자체가 잘못되었다면 잘못된 데이터가 신뢰성 있게 보존될 뿐이다.</P>
      <P>따라서 외부 데이터의 정확성을 확보하는 별도 장치가 필요하다.</P>

      <Title size="md">6.4 메타버스와 AI 에이전트</Title>
      <P>블록체인이 디지털 거래와 신뢰 문제를 다룬다면, 메타버스는 디지털 공간에서의 새로운 활동과 경제를 다룬다.</P>
      <P>메타버스에서는 현실의 개인이 가상공간에서 아바타를 통해 소통하고 업무·교육·거래 등을 수행할 수 있다.</P>
      <P>그러나 새로운 문제가 발생한다.</P>
      <Bullets items={['가상공간에서의 신원은 어떻게 증명할 것인가?', '가상자산의 소유권은 어떻게 보호할 것인가?', '괴롭힘과 사생활 침해는 어떻게 방지할 것인가?', '현실과 가상공간의 책임은 어떻게 구분할 것인가?']} />
      <P>이러한 문제를 다루는 것이 메타버스 윤리다.</P>
      <P>최근에는 AI가 단순히 질문에 답하는 수준을 넘어 목표를 받아 스스로 업무 단계를 수행하는 방향으로 발전하고 있다.</P>
      <Table
        head={['구분', '핵심 개념']}
        rows={[
          ['Agent', '환경을 인식하고 목표를 달성하기 위해 행동하는 소프트웨어'],
          ['Agentic AI', '목표를 바탕으로 계획을 세우고 도구를 활용해 여러 단계를 수행하는 AI'],
          ['Metaverse 윤리', '가상공간에서의 신원·자산·프라이버시·괴롭힘 등에 대한 윤리 기준'],
        ]}
      />
      <P>일반적인 챗봇과 AI 에이전트의 차이를 보면 이해하기 쉽다.</P>
      <Bullets items={['챗봇: 사용자가 질문하면 답변한다.', 'AI 에이전트: 목표를 전달하면 필요한 정보를 수집하고, 도구를 사용하고, 여러 작업을 실행한다.']} />
      <P>예를 들어 다음과 같다.</P>
      <Table
        head={['구분', '물류회사 적용 사례']}
        rows={[
          ['챗봇', '특정 선적 건의 운송 상태를 답변'],
          ['AI 에이전트', '미결 정산 건을 찾아 원인을 분석하고 담당자에게 검토 요청'],
          ['Agentic AI', '여러 시스템을 조회하고 정해진 승인 절차에 따라 업무를 단계적으로 처리'],
        ]}
      />
      <P>다만 AI 에이전트가 업무를 실행한다는 것은 권한과 통제가 필요하다는 의미이기도 하다. 승인, 감사 로그, 접근 권한, 실행 범위 제한 등이 중요하다.</P>
      <P>
        <B>이 영역의 핵심 흐름</B>
      </P>
      <P>분산 신뢰 → 디지털 자산 → 가상공간 → 자율적 AI 업무 수행</P>
      <Divider />

      <Title size="lg">7. 생활·교육·미디어 — 디지털서비스의 일상화</Title>
      <p className="text-[13px] leading-5 text-[#5d5d5d]">17개 키워드 · 2개 조각</p>

      <Title size="md">7.1 왜 생활서비스까지 디지털화할까?</Title>
      <P>앞의 영역들이 서비스 구현 기술과 산업 혁신을 다뤘다면, 마지막 영역은 디지털 기술이 일상생활에 적용되는 모습을 다룬다.</P>
      <P>상품을 식별하고, 방송을 제공하고, 음성으로 정보를 처리하고, 온라인으로 교육하고, 정부 서비스를 제공하는 것이 대표적인 사례다.</P>

      <Title size="md">7.2 RFID와 사물 식별</Title>
      <P>물류산업에서 중요한 기술이다.</P>
      <P>상품이나 화물에 식별 태그를 부착하고 전파를 이용해 정보를 읽는다.</P>
      <Table
        head={['기술', '핵심 개념']}
        rows={[
          ['RFID', '전파를 이용해 태그의 정보를 식별'],
          ['EPC', '개별 물품을 식별하는 전자제품코드'],
          ['ONS', 'EPC 등의 식별자를 관련 정보 서버의 주소로 연결하는 서비스'],
          ['Mobile RFID', '휴대기기를 활용해 RFID 정보를 읽고 서비스를 제공'],
          ['RFID 프라이버시', '태그 추적을 통한 위치·소유 정보 노출을 방지하는 보호 기술과 정책'],
        ]}
      />
      <P>RFID와 QR 코드의 차이도 알아둘 필요가 있다.</P>
      <Table
        head={['구분', 'RFID', 'QR 코드']}
        rows={[
          ['인식 방식', '전파', '광학적 이미지 인식'],
          ['인식 장치', 'RFID 리더기', '카메라'],
          ['인식 거리', '수동형·능동형에 따라 다름', '카메라가 읽을 수 있는 거리'],
          ['방향·가시성', '일반적으로 직접 시야가 필요하지 않음', '코드가 카메라에 보여야 함'],
          ['활용', '물류 추적, 재고관리, 출입통제', '결제, URL 연결, 상품정보 제공'],
        ]}
      />
      <P>예를 들어 물류센터에서는 RFID 태그를 이용해 여러 화물의 정보를 빠르게 인식할 수 있다.</P>

      <Title size="md">7.3 디지털 미디어</Title>
      <Table
        head={['기술', '핵심 개념']}
        rows={[
          ['IPTV', 'IP 네트워크를 통해 방송과 주문형 영상을 제공'],
          ['Digital Signage', '네트워크로 콘텐츠를 관리하고 갱신하는 디지털 디스플레이'],
        ]}
      />
      <P>디지털 사이니지는 공항, 물류센터, 매장 등에서 실시간 안내나 광고 정보를 제공하는 데 활용된다.</P>

      <Title size="md">7.4 음성·언어 데이터 처리</Title>
      <P>사람의 언어를 컴퓨터가 이해하고 처리하는 기술이다.</P>
      <Table
        head={['기술', '역할']}
        rows={[
          ['NLP', '자연어를 분석하고 이해하거나 생성하는 기술 분야'],
          ['음성데이터 처리', '음성인식, 음성합성, 잡음 제거 등'],
          ['음성데이터 마이닝', '음성에서 주제·키워드·감성·패턴 등을 추출'],
        ]}
      />
      <P>여기서 NLP와 음성인식은 구분해야 한다.</P>
      <Bullets items={['NLP는 텍스트를 포함한 자연어 처리 전반을 다룬다.', '음성인식은 음성 신호를 텍스트나 명령으로 변환한다.', '음성합성은 텍스트 등을 음성으로 변환한다.']} />
      <P>예를 들어 고객 상담 녹취를 분석해 반복되는 불만 유형을 찾는 것은 음성데이터 마이닝의 활용 사례다.</P>

      <Title size="md">7.5 디지털 교육</Title>
      <P>교육 분야에서는 디지털 기술을 활용해 시간과 장소의 제약을 줄이고 학습 방식을 다양화한다.</P>
      <Table
        head={['기술', '핵심 개념']}
        rows={[
          ['MOOC', '대규모 공개 온라인 강좌'],
          ['e-Learning', '디지털 매체를 활용한 온라인 학습'],
          ['Flipped Learning', '사전 학습 후 대면 수업에서 토론·문제 해결'],
          ['Blended Learning', '온라인과 오프라인 학습을 결합'],
          ['PBL', '문제 또는 프로젝트 해결을 중심으로 학습'],
        ]}
      />
      <P>Flipped Learning과 Blended Learning의 차이는 중요하다.</P>
      <Bullets items={['Flipped Learning은 학습 순서를 뒤집는 수업 방식이다.', 'Blended Learning은 온라인과 오프라인 학습을 결합하는 방식이다.']} />

      <Title size="md">7.6 디지털 플랫폼 정부</Title>
      <P>정부 서비스도 기존의 개별 행정 시스템 중심에서 데이터와 플랫폼 중심으로 발전하고 있다.</P>
      <P>디지털 플랫폼 정부는 정부 부처와 공공기관의 데이터를 연계하고, 국민과 기업이 필요한 공공서비스를 편리하게 이용하도록 하는 방향이다.</P>
      <P>핵심 요소는 다음과 같다.</P>
      <Bullets items={['데이터 개방과 공동 활용', '공공서비스 통합', '민관 협력', '맞춤형 행정서비스', '데이터 기반 정책 의사결정', '개인정보 보호 및 정보보안']} />

      <Title size="md">7.7 디지털 역기능</Title>
      <P>디지털 기술이 발전할수록 긍정적인 효과뿐 아니라 부작용도 발생한다.</P>
      <Table
        head={['역기능', '설명', '대응 방향']}
        rows={[
          ['디지털 격차', '정보기술 접근·활용 능력 차이', '디지털 교육, 접근성 강화'],
          ['개인정보 침해', '개인정보의 과도한 수집·유출', '최소 수집, 암호화, 접근 통제'],
          ['디지털 중독', '디지털 기기·서비스의 과도한 사용', '이용 관리, 예방 교육'],
          ['가짜뉴스·허위정보', '잘못된 정보의 빠른 확산', '검증 체계, 미디어 리터러시'],
          ['사이버 범죄', '디지털 환경을 이용한 범죄', '보안 기술, 법·제도 강화'],
          ['알고리즘 편향', '데이터와 알고리즘에 따른 차별적 결과', '공정성 평가, 설명 가능성 확보'],
        ]}
      />
      <P>
        <B>기술사 핵심:</B> 디지털서비스의 성과는 기술 도입만으로 판단할 수 없다. 접근성, 공정성, 개인정보 보호, 이용자 보호를 함께 고려해야 한다.
      </P>
      <P>
        <B>이 영역의 핵심 흐름</B>
      </P>
      <P>사물 식별 → 미디어·언어 처리 → 온라인 교육 → 디지털 정부 → 디지털 역기능 대응</P>
      <Divider />

      <Title size="lg">8. 6개 영역을 하나로 연결하기</Title>
      <P>지금까지 학습한 내용을 실제 물류회사 사례에 연결하면 디지털서비스 전체가 하나의 시스템으로 이해된다.</P>
      <div className="flex flex-col gap-2 rounded-xl border border-[#e5e5e5] p-3">
        <p className="text-[16px] font-semibold leading-7 text-[#0d0d0d]">디지털 포워딩 서비스의 구성 예시</p>
        <FlowStep bg="#f4f4f4" title="① 사용자 접점" detail="화주 포털, 모바일 앱, UI·UX, API" />
        <p className="text-center text-[18px] leading-none text-[#8f8f8f]">↕</p>
        <FlowStep bg="#f4f4f4" title="② 서비스 실행 환경" detail="클라우드, VM, Docker, Kubernetes, 데이터베이스" />
        <p className="text-center text-[18px] leading-none text-[#8f8f8f]">↕</p>
        <FlowStep bg="#f4f4f4" title="③ 현장 데이터 수집" detail="RFID, GPS, IoT 센서, 차량 위치정보" />
        <p className="text-center text-[18px] leading-none text-[#8f8f8f]">↕</p>
        <FlowStep bg="#f4f4f4" title="④ 업무 지능화" detail="데이터 분석, Digital Twin, AI 에이전트" />
        <p className="text-center text-[18px] leading-none text-[#8f8f8f]">↕</p>
        <FlowStep bg="#f4f4f4" title="⑤ 신뢰 확보" detail="접근통제, 블록체인, 전자서명, 감사 로그" />
        <p className="text-center text-[18px] leading-none text-[#8f8f8f]">↕</p>
        <FlowStep bg="#ffffff" title="⑥ 최종 디지털서비스" detail="실시간 화물 추적, 자동 정산, 고객 맞춤형 정보 제공" />
      </div>
      <P>이 사례에서 각 기술의 역할은 서로 다르다.</P>
      <Bullets
        items={[
          'UI·UX와 API는 사용자가 업무를 이용하도록 한다.',
          '클라우드는 서비스를 안정적으로 실행한다.',
          'RFID와 GPS는 현실의 화물·차량 정보를 수집한다.',
          'AI는 데이터를 분석하고 업무를 지원한다.',
          '블록체인과 보안 기술은 정보의 신뢰성을 높인다.',
        ]}
      />
      <P>즉, 디지털서비스는 하나의 기술이 아니라 여러 기술이 결합해 만들어지는 서비스다.</P>
      <Divider />

      <Title size="lg">9. 기술사 시험에서 중요한 비교 주제</Title>
      <P>이 영역은 개별 용어의 정의뿐 아니라 기술 간 차이와 적용 분야를 비교하는 문제가 중요하다.</P>
      <Table
        head={['비교 주제', '핵심 비교 관점']}
        rows={[
          ['UI vs UX', '화면 조작 vs 전체 이용 경험'],
          ['REST vs SOAP', '경량 웹 API vs XML 기반 메시징 프로토콜'],
          ['DOM vs SAX', '트리 기반 문서 처리 vs 이벤트 기반 순차 처리'],
          ['Public vs Private vs Hybrid Cloud', '클라우드 배포 방식'],
          ['Multi Cloud vs Hybrid Cloud', '다중 클라우드 사업자 활용 vs 서로 다른 환경의 연계'],
          ['VM vs Container', '게스트 OS 포함 vs 커널 공유'],
          ['Docker vs Kubernetes', '컨테이너 생성·실행 vs 컨테이너 오케스트레이션'],
          ['IaaS vs PaaS vs SaaS', '서비스 제공 범위와 책임'],
          ['GIS vs GPS', '공간정보 분석 vs 위치 측정'],
          ['ITS vs C-ITS', '지능형 교통체계 vs 차량·인프라 협력형 교통'],
          ['RADAR vs LIDAR', '전파 기반 탐지 vs 레이저 기반 탐지'],
          ['AR vs VR vs MR vs XR', '현실과 가상환경의 결합 수준'],
          ['CPS vs Digital Twin', '현실·사이버 시스템 상호작용 vs 현실 자산의 디지털 모델'],
          ['SCADA vs DCS', '원격 감시·제어 vs 분산 공정제어'],
          ['EMR vs EHR vs PHR', '의료기관 기록 vs 개인 중심 건강기록 등 기록 범위'],
          ['HL7 vs DICOM', '의료정보 교환 표준 vs 의료영상 표준'],
          ['RFID vs QR', '전파 인식 vs 광학 인식'],
          ['Flipped vs Blended Learning', '수업 순서 전환 vs 온라인·오프라인 혼합'],
        ]}
      />

      <Title size="lg">10. 학습 우선순위</Title>
      <P>165개 키워드를 동일한 깊이로 공부할 필요는 없다. 기술사 답안으로 발전시키기 쉬운 핵심 개념부터 학습하는 것이 효율적이다.</P>
      <div className="flex flex-col gap-3 rounded-xl border border-[#e5e5e5] p-3">
        <p className="text-[16px] font-semibold leading-7 text-[#0d0d0d]">1순위 — 반드시 이해할 핵심 기술</p>
        <Bullets items={['REST API, 웹 서비스 구조', '클라우드 서비스·배포 모델', 'VM·컨테이너·Docker·Kubernetes', '스마트시티·GIS·ITS·V2X', '스마트공장·CPS·Digital Twin', '블록체인·합의 알고리즘', 'AI Agent·Agentic AI']} />
        <Divider subtle />
        <p className="text-[16px] font-semibold leading-7 text-[#0d0d0d]">2순위 — 비교형 문제에 대비할 기술</p>
        <Bullets items={['UI·UX·웹 접근성', 'DOM·SAX·XML', 'IaaS·PaaS·SaaS', '가상화·클라우드 보안', 'RADAR·LIDAR·GPS', 'AR·VR·MR·XR', 'EMR·HIS·PACS·PHR', 'SCADA·ICS·DCS', 'RFID·QR 코드']} />
        <Divider subtle />
        <p className="text-[16px] font-semibold leading-7 text-[#0d0d0d]">3순위 — 개념과 활용 사례 중심</p>
        <Bullets items={['Web 2.0·3.0·4.0', 'Ontology·RDF·Folksonomy', 'Grid·Fog·Serverless Computing', 'UAM·Drone', '스마트그리드·AMI·ESS', 'NFT·DID·CBDC', 'MOOC·PBL·디지털 플랫폼 정부', '디지털 역기능']} />
      </div>

      <Title size="lg">최종 정리</Title>
      <P>디지털서비스는 다음 6가지 질문으로 기억하면 된다.</P>
      <Table
        head={['영역', '기억할 질문']}
        rows={[
          ['화면과 연결', '사용자는 어떻게 서비스를 이용하고 시스템은 어떻게 연결되는가?'],
          ['클라우드와 가상화', '서비스는 어떤 인프라에서 실행되는가?'],
          ['도시·이동', '현실 공간과 이동을 어떻게 지능화하는가?'],
          ['건강·제조·에너지', '산업 현장을 어떻게 데이터 기반으로 바꾸는가?'],
          ['블록체인·가상세계', '디지털 환경에서 신뢰와 자율성을 어떻게 확보하는가?'],
          ['생활·교육·미디어', '디지털 기술을 일상과 공공서비스에 어떻게 적용하는가?'],
        ]}
      />
      <P>
        <B>이 대분류의 가장 중요한 관점은 기술 자체보다 기술이 결합해 어떤 서비스를 만들어 내는가이다.</B>
      </P>
      <P>기술사 답안에서는 기술의 정의만 쓰기보다 등장 배경 → 핵심 구조 → 주요 기술 → 활용 사례 → 기대 효과 → 한계 및 대응방안 순서로 서술하는 연습이 필요하다.</P>
    </GtpDialog>
  );
}
