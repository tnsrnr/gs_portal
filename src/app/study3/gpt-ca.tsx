'use client';

import { ArrowDown, B, Bullets, Divider, Figure, GtpDialog, P, Table, Title } from './gtp-datastructure';

const IMG = '/images/gpt-ca';

function FlowStep({ bg, color, title, detail }: { bg: string; color: string; title: string; detail: string }) {
  return (
    <div className="flex flex-col items-center gap-1 rounded-lg p-3 text-center" style={{ background: bg }}>
      <p className="text-[16px] font-semibold leading-7 text-[#0d0d0d]">{title}</p>
      <p className="text-[14px] leading-6" style={{ color }}>
        {detail}
      </p>
    </div>
  );
}

function CompareCard({ title, badge, detail }: { title: string; badge: string; detail: string }) {
  return (
    <div className="flex flex-col gap-1 rounded-lg bg-[#f7f7f8] p-3">
      <p className="text-[16px] font-semibold leading-7 text-[#0d0d0d]">{title}</p>
      <p className="text-[13px] leading-5 text-[#5d5d5d]">{badge}</p>
      <p className="text-[15px] leading-6 text-[#0d0d0d]">{detail}</p>
    </div>
  );
}

export function GptCaDialog({ onClose }: { onClose: () => void }) {
  return (
    <GtpDialog label="gpt CA 및 System 흐름 설명" onClose={onClose}>
      <Title size="xl">9. CA 및 System</Title>
      <P>
        정보처리기술사 관점에서는 <B>9. CA 및 System을 컴퓨터가 데이터를 입력받아 처리하고, 저장하고, 프로그램을 실행하는 전체 흐름</B>으로 이해하면 됩니다.
      </P>
      <P>단순히 CPU, 메모리, SSD의 개별 개념을 암기하는 것이 아니라 다음과 같은 순서로 연결하는 것이 중요합니다.</P>

      <Title size="lg">1. 전체 학습 흐름</Title>
      <div className="flex flex-col gap-3 rounded-xl border border-[#e5e5e5] p-3">
        <FlowStep bg="#DCEAFE" color="#243B53" title="① 컴퓨터 발전 및 성능 법칙" detail="무어 · 암달 · 구스타프슨 · 멧칼프" />
        <ArrowDown />
        <FlowStep bg="#DDF3E5" color="#243B53" title="② CPU 및 프로세서 구조" detail="명령어 · ISA · CISC/RISC · 파이프라인 · 병렬처리" />
        <ArrowDown />
        <FlowStep bg="#FCE8D5" color="#49351F" title="③ 메모리 구조" detail="레지스터 · 캐시 · RAM · 가상메모리 · HBM · CXL" />
        <ArrowDown />
        <FlowStep bg="#EEE5FA" color="#49356A" title="④ 저장장치" detail="HDD · SSD · Flash · RAID · DAS/NAS/SAN" />
        <ArrowDown />
        <FlowStep bg="#FDE8EF" color="#6B2D45" title="⑤ 시스템 소프트웨어 및 실행환경" detail="OS · Framework · JVM · GC · Android" />
        <ArrowDown />
        <FlowStep bg="#E7F6F2" color="#1F4D45" title="⑥ 통합 시스템 운영" detail="성능 최적화 · 가용성 · 장애 대응 · 결함 허용" />
      </div>
      <P>이제 각 단계를 기술사 답안에 활용할 수 있도록 설명하겠습니다.</P>
      <Divider />

      <Title size="lg">2. 성능 법칙 – 컴퓨터 성능은 어떻게 발전하는가?</Title>
      <P>먼저 컴퓨터 기술의 발전과 성능 향상을 설명하는 법칙입니다.</P>
      <Table
        head={['법칙', '핵심 개념', '기술사 키워드']}
        rows={[
          ['무어의 법칙', '반도체 집적도 증가', '집적도, 성능 향상'],
          ['길더 법칙', '통신 대역폭 증가', '네트워크, 대역폭'],
          ['코어스 법칙', '컴퓨터 성능과 비용 관계에 관한 경험적 법칙', '규모의 경제'],
          ['암달의 법칙', '병렬화할 수 없는 부분이 성능 향상을 제한', '순차 처리'],
          ['구스타프슨 법칙', '문제 규모를 확장하면 병렬처리 효과 증가', '확장성'],
          ['멧칼프 법칙', '네트워크 참여자 증가에 따른 연결 가치 증가', '네트워크 효과'],
          ['사노프 법칙', '방송 수신자 수에 비례하는 가치', '일대다'],
          ['리드 법칙', '그룹 형성에 따른 네트워크 가치 증가', '커뮤니티'],
          ['눈덩이 효과', '성장이 다음 성장을 촉진', '자기 강화'],
        ]}
      />
      <P>
        <B>기술사에서 중요한 것은 암달의 법칙과 구스타프슨의 법칙 비교입니다.</B>
      </P>
      <div className="grid gap-3 sm:grid-cols-2">
        <CompareCard title="암달의 법칙" badge="고정된 문제" detail="순차 처리 비율이 병목이 되어 무한한 성능 향상이 불가능합니다." />
        <CompareCard title="구스타프슨의 법칙" badge="확장된 문제" detail="프로세서 증가에 맞춰 문제 규모를 키우면 병렬처리 효과가 커집니다." />
      </div>
      <Bullets items={['P: 병렬 처리 가능한 비율', 'N: 프로세서 수']} />
      <Divider />

      <Title size="lg">3. 프로세서와 병렬처리 – CPU는 어떻게 계산하는가?</Title>
      <P>이 부분이 CA(Computer Architecture)의 핵심입니다.</P>
      <Title size="md">3-1. 컴퓨터 기본 구조</Title>
      <Figure src={`${IMG}/1.jpg`} ratio="16 / 9" alt="폰 노이만 구조" source="https://kureansiklopedi.com/en/detay/von-neumann-architecture-29821" />
      <P>컴퓨터는 크게 CPU, 메모리, 입출력장치, 시스템 버스로 구성됩니다.</P>
      <Bullets
        items={[
          '폰 노이만 구조: 명령어와 데이터를 동일한 메모리에 저장',
          '하버드 구조: 명령어와 데이터 메모리를 분리',
          'CPU: 명령어를 해석하고 연산 수행',
          'DMA: CPU 개입을 최소화하고 장치와 메모리 간 데이터 전송',
        ]}
      />

      <Title size="md">3-2. CPU 명령어 실행 흐름</Title>
      <Figure
        src={`${IMG}/2.jpg`}
        ratio="16 / 9"
        alt="명령어 실행 사이클"
        source="https://graded-cs-resources.github.io/IB-Computer-Science-Notes/paper1/np2.3_architecture.html"
      />
      <P>CPU는 다음 순서로 프로그램을 실행합니다.</P>
      <Bullets
        ordered
        items={[
          'Fetch(인출): PC가 가리키는 명령어를 메모리에서 가져옴',
          'Decode(해독): 명령어를 해석하고 연산 및 피연산자를 확인',
          'Execute(실행): ALU 등을 이용해 연산 수행',
          'Write Back(기록): 연산 결과를 레지스터 또는 메모리에 반영',
        ]}
      />
      <P>이 과정을 반복하면서 프로그램을 실행합니다.</P>
      <P>여기서 CPU Major State는 인출, 간접, 실행, 인터럽트의 큰 상태 구분입니다.</P>

      <Title size="md">3-3. 명령어 구조와 제어 방식</Title>
      <Table
        head={['구분', '핵심 내용']}
        rows={[
          ['주소지정방식', '실제 데이터가 있는 위치를 결정'],
          ['고정배선 방식', '논리회로로 제어 신호 생성'],
          ['마이크로 프로그래밍', '마이크로 명령어로 제어 신호 생성'],
          ['CISC', '복잡하고 다양한 명령어'],
          ['RISC', '단순하고 규칙적인 명령어'],
          ['EISC', '짧은 명령어와 확장 필드 활용'],
        ]}
      />
      <P>CISC와 RISC는 명령어 설계 철학의 차이입니다.</P>

      <Title size="md">3-4. 파이프라이닝과 병렬처리</Title>
      <Figure
        src={`${IMG}/3.jpg`}
        ratio="16 / 9"
        alt="5단계 CPU 파이프라인"
        source="https://www.wasilzafar.com/pages/series/assembly-mastery/asm-part02-cpu-architecture.html"
      />
      <P>
        <B>파이프라이닝</B>은 하나의 명령어를 여러 단계로 나누고 각 단계에서 서로 다른 명령어를 동시에 처리하는 기법입니다.
      </P>
      <P>예를 들어 세탁기에서 세탁, 헹굼, 탈수를 서로 다른 빨랫감에 동시에 진행하는 것과 유사합니다.</P>
      <P>주요 문제는 파이프라인 해저드입니다.</P>
      <Bullets
        items={[
          '구조적 해저드: 하드웨어 자원 충돌',
          '데이터 해저드: 명령어 간 데이터 의존성',
          '제어 해저드: 분기 명령어에 따른 실행 흐름 변경',
        ]}
      />
      <P>해결 기법은 Forwarding, Stall, Branch Prediction 등이 있습니다.</P>

      <Title size="md">3-5. 병렬 컴퓨터와 GPU</Title>
      <Figure
        src={`${IMG}/4.jpg`}
        ratio="16 / 9"
        alt="CPU와 GPU 구조 비교"
        source="https://hackernoon.com/gpus-trade-complexity-for-massive-parallelism-what-every-machine-learning-engineer-should-know"
      />
      <P>CPU가 복잡한 작업을 빠르게 처리하는 범용 프로세서라면 GPU는 다수의 연산을 동시에 수행하는 병렬처리 중심 프로세서입니다.</P>
      <Table
        head={['기술', '의미']}
        rows={[
          ['Flynn 분류', 'SISD, SIMD, MISD, MIMD'],
          ['GPU', '대규모 병렬 연산'],
          ['GPGPU', 'GPU를 일반 계산에 활용'],
          ['CUDA', 'NVIDIA GPU 병렬 프로그래밍 플랫폼'],
          ['멀티 GPU', '여러 GPU로 연산 분산'],
          ['Neuromorphic Chip', '인간 신경망 모방'],
          ['In-Memory Computing', '메모리에서 데이터 연산'],
        ]}
      />
      <P>이 부분은 최근 AI 가속기, 대규모 언어모델, 병렬 컴퓨팅과 연결해서 이해하면 좋습니다.</P>
      <Divider />

      <Title size="lg">4. 메모리 – CPU는 데이터를 어디서 가져오는가?</Title>
      <P>CPU가 아무리 빨라도 데이터 공급이 늦으면 전체 시스템 성능이 저하됩니다.</P>
      <P>이를 해결하기 위해 메모리 계층 구조를 사용합니다.</P>
      <Figure src={`${IMG}/5.jpg`} ratio="16 / 9" alt="메모리 계층 구조" source="https://wikidocs.net/341020" />

      <Title size="md">4-1. 메모리 계층 구조</Title>
      <Table
        head={['순서', '종류', '특징']}
        rows={[
          ['1', '레지스터', 'CPU 내부, 가장 빠름'],
          ['2', '캐시', '자주 사용하는 데이터 저장'],
          ['3', '주기억장치', '실행 중인 프로그램과 데이터'],
          ['4', '보조기억장치', '영구 데이터 저장'],
        ]}
      />
      <P>
        핵심 원리는 <B>속도와 용량, 비용 사이의 균형</B>입니다.
      </P>

      <Title size="md">4-2. 캐시 메모리</Title>
      <P>캐시는 CPU와 RAM 사이의 속도 차이를 줄이기 위해 사용합니다.</P>
      <Bullets
        items={[
          'Cache Hit: 캐시에 필요한 데이터가 존재',
          'Cache Miss: 캐시에 데이터가 없어 하위 메모리에서 가져옴',
          'Cache Coherence: 여러 캐시의 데이터 일관성 유지',
          'MESI: Modified, Exclusive, Shared, Invalid 상태로 관리',
          'Mapping: 메모리 블록을 캐시 위치에 대응',
        ]}
      />

      <Title size="md">4-3. 메모리 기술 발전</Title>
      <Figure
        src={`${IMG}/6.jpg`}
        ratio="16 / 9"
        alt="GDDR5와 HBM 비교"
        source="https://developer.arm.com/community/arm-research/b/articles/posts/three-dimensions-in-3dic-part-1"
      />
      <Table
        head={['기술', '핵심 특징']}
        rows={[
          ['SDRAM', '시스템 클록 동기화'],
          ['DDR', '클록 양쪽 엣지에서 데이터 전송'],
          ['DDR2', '프리페치 및 전력 효율 개선'],
          ['HBM', 'DRAM 적층으로 높은 대역폭'],
          ['MRAM', '자기 상태를 이용한 비휘발성 메모리'],
          ['FeRAM', '강유전체 분극 이용'],
          ['PIM', '메모리 가까이에서 연산'],
          ['CXL', 'CPU와 가속기, 메모리 연결 및 공유'],
        ]}
      />
      <P>특히 HBM과 PIM, CXL은 AI 시스템과 차세대 컴퓨터 구조에서 중요한 개념입니다.</P>

      <Title size="md">4-4. 가상기억장치</Title>
      <P>가상기억장치는 물리 메모리보다 큰 논리적 메모리 공간을 제공하는 기술입니다.</P>
      <P>주요 구성 요소는 다음과 같습니다.</P>
      <Bullets
        items={[
          '가상 주소: 프로세스가 사용하는 주소',
          '물리 주소: 실제 RAM 주소',
          '페이지: 가상 메모리의 고정 크기 단위',
          '프레임: 물리 메모리의 고정 크기 단위',
          '페이지 테이블: 가상 주소와 물리 주소 대응',
          'TLB: 주소 변환 결과를 캐싱하는 장치',
          'Page Fault: 필요한 페이지가 RAM에 없는 상황',
        ]}
      />
      <Divider />

      <Title size="lg">5. 저장장치 – 데이터는 어떻게 보관하는가?</Title>
      <P>메모리가 실행 중인 데이터를 담당한다면 저장장치는 데이터를 장기간 보관합니다.</P>
      <Figure src={`${IMG}/7.jpg`} ratio="16 / 9" alt="HDD와 SSD" source="https://cyberhoot.com/cybrary/hard-disk-drive-hdd/" />

      <Title size="md">5-1. HDD와 SSD</Title>
      <Table
        head={['구분', 'HDD', 'SSD']}
        rows={[
          ['원리', '자기 디스크', 'NAND 플래시'],
          ['구조', '회전 디스크', '반도체 셀'],
          ['속도', '상대적으로 느림', '빠름'],
          ['내구성', '물리적 충격에 취약', '기계적 구동부 없음'],
        ]}
      />

      <Title size="md">5-2. NAND Flash</Title>
      <P>셀 하나에 몇 비트를 저장하는지에 따라 구분합니다.</P>
      <Table
        head={['종류', '셀당 비트', '특징']}
        endAlign={[1]}
        rows={[
          ['SLC', '1', '높은 성능과 내구성'],
          ['MLC', '2', '용량과 성능 균형'],
          ['TLC', '3', '일반적인 SSD에 널리 사용'],
          ['QLC', '4', '높은 집적도와 용량'],
        ]}
      />
      <P>SSD의 성능 저하와 관련된 개념도 알아야 합니다.</P>
      <Bullets
        items={[
          'Garbage Collection: 사용하지 않는 페이지 정리',
          'Wear Leveling: 쓰기 횟수 분산',
          'TRIM: 사용하지 않는 데이터 블록을 SSD에 알림',
          'Write Cliff: 내부 쓰기 및 정리 작업 등으로 쓰기 성능이 급락하는 현상',
        ]}
      />

      <Title size="md">5-3. RAID와 스토리지 구성</Title>
      <Figure src={`${IMG}/8.jpg`} ratio="16 / 9" alt="RAID 구성" source="https://chiefwithcolorfulshoes.com/blog/Using_the_Xserve_RAID/" />
      <P>RAID는 여러 디스크를 묶어 성능과 가용성을 높이는 기술입니다.</P>
      <Table
        head={['RAID', '방식', '특징']}
        rows={[
          ['RAID 0', 'Striping', '성능 향상, 장애 허용 없음'],
          ['RAID 1', 'Mirroring', '데이터 복제'],
          ['RAID 5', 'Striping + 분산 패리티', '디스크 1개 장애 허용'],
          ['RAID 6', '이중 패리티', '디스크 2개 장애 허용'],
          ['RAID 10', '1+0', '성능과 복구 능력 균형'],
        ]}
      />
      <P>저장장치 연결 구조는 다음과 같습니다.</P>
      <div className="grid gap-3 sm:grid-cols-3">
        <CompareCard title="DAS" badge="연결" detail="서버에 직접 연결" />
        <CompareCard title="NAS" badge="공유" detail="파일 단위 공유" />
        <CompareCard title="SAN" badge="공유" detail="블록 단위 공유" />
      </div>
      <Divider />

      <Title size="lg">6. 소프트웨어 뼈대 – 프로그램은 어떻게 실행되는가?</Title>
      <P>여기부터는 하드웨어에서 소프트웨어 실행환경으로 넘어갑니다.</P>
      <Figure src={`${IMG}/9.jpg`} ratio="16 / 9" alt="애플리케이션, 미들웨어, 운영체제, 하드웨어" source="https://hyuntaekhong.github.io/blog/System01/" />

      <Title size="md">6-1. 프레임워크</Title>
      <P>프레임워크는 애플리케이션 개발에 필요한 기본 구조와 실행 흐름을 제공하는 소프트웨어입니다.</P>
      <P>예를 들어 Spring Framework는 다음 원리를 사용합니다.</P>
      <Bullets
        items={[
          'IoC: 객체 생성과 제어 흐름을 프레임워크에 위임',
          'DI: 필요한 객체를 외부에서 주입',
          'AOP: 공통 기능을 핵심 업무 로직과 분리',
        ]}
      />
      <P>기존에 사용하는 Spring + MyBatis + JPA 환경도 이 구조에 해당합니다.</P>

      <Title size="md">6-2. JVM과 GC</Title>
      <Figure
        src={`${IMG}/10.jpg`}
        ratio="16 / 9"
        alt="JVM 구조"
        source="https://www.linkedin.com/pulse/java-17-features-explained-what-why-matter-pulasani-aswini-dw0cc"
      />
      <P>자바 프로그램은 다음 순서로 실행됩니다.</P>
      <div className="flex flex-col gap-3 rounded-xl border border-[#e5e5e5] p-3">
        <FlowStep bg="#DCEAFE" color="#243B53" title="Java Source (.java)" detail="자바 소스" />
        <ArrowDown />
        <FlowStep bg="#DDF3E5" color="#243B53" title="Java Compiler (javac)" detail="컴파일" />
        <ArrowDown />
        <FlowStep bg="#FCE8D5" color="#49351F" title="Bytecode (.class)" detail="바이트코드" />
        <ArrowDown />
        <FlowStep bg="#EEE5FA" color="#49356A" title="JVM" detail="Class Loader · Runtime Data Areas · Execution Engine · Garbage Collector" />
        <ArrowDown />
        <FlowStep bg="#E7F6F2" color="#1F4D45" title="OS 및 하드웨어에서 실행" detail="실행" />
      </div>
      <Bullets
        items={[
          'Class Loader: 클래스 로딩 및 검증',
          'Runtime Data Areas: Heap · Stack · Method Area 등',
          'Execution Engine: Interpreter · JIT Compiler',
          'Garbage Collector: 사용하지 않는 객체 메모리 회수',
        ]}
      />
      <P>GC의 기본 동작은 다음과 같습니다.</P>
      <Bullets
        ordered
        items={[
          '객체 생성: Heap 영역에 객체 할당',
          '참조 관계 추적: 사용 중인 객체와 사용하지 않는 객체 구분',
          'Garbage 식별: 도달할 수 없는 객체 확인',
          '메모리 회수: 불필요한 객체 영역 정리',
          '필요에 따라 압축: 메모리 단편화 완화',
        ]}
      />
      <P>
        기술사에서는 GC의 종류보다 <B>메모리 누수, Stop The World, 처리량, 지연시간</B> 등의 성능 문제와 연결하는 것이 중요합니다.
      </P>
      <Divider />

      <Title size="lg">7. 정보처리기술사 관점의 핵심 연결</Title>
      <P>지금까지의 개념을 실제 시스템 문제에 연결하면 다음과 같습니다.</P>
      <Table
        head={['실제 문제', '관련 기술']}
        rows={[
          ['CPU 처리 속도 부족', '멀티코어, 파이프라인, 병렬처리'],
          ['AI 연산 성능 부족', 'GPU, CUDA, HBM, PIM'],
          ['메모리 부족', '가상메모리, 메모리 관리'],
          ['데이터 접근 속도 저하', '캐시, SSD, RAID'],
          ['대규모 데이터 저장', 'NAS, SAN'],
          ['서버 장애', 'FTS, RAID, 이중화'],
          ['자바 WAS 메모리 부족', 'JVM, Heap, GC'],
          ['애플리케이션 구조 복잡', 'Framework, IoC, DI'],
        ]}
      />

      <Title size="lg">8. 시험 대비 우선순위</Title>
      <P>81개 조각을 모두 같은 비중으로 공부할 필요는 없습니다.</P>
      <P>
        <B>1순위 – 반드시 이해</B>
      </P>
      <Bullets
        items={[
          '폰 노이만 / 하버드 구조',
          'CPU 명령어 실행 사이클',
          'CISC / RISC',
          '파이프라이닝과 해저드',
          '암달 / 구스타프슨 법칙',
          '메모리 계층 구조',
          '캐시와 MESI',
          '가상기억장치',
          'RAID',
          'JVM과 GC',
        ]}
      />
      <P>
        <B>2순위 – 비교 및 응용</B>
      </P>
      <Bullets
        items={['Flynn 분류', 'CPU와 GPU', 'DMA', 'SDRAM / DDR / HBM', 'DAS / NAS / SAN', 'SLC / MLC / TLC / QLC', 'IoC / DI / AOP']}
      />
      <P>
        <B>3순위 – 개념 정리</B>
      </P>
      <Bullets
        items={['멧칼프 / 리드 / 사노프 법칙', 'MRAM / FeRAM', 'Neuromorphic Chip', 'FMD', '코어스 법칙', 'IDC/TIA-942', '오토마타']}
      />
      <Divider />

      <Title size="lg">최종적으로 머릿속에 넣어야 할 구조</Title>
      <P>
        <B>CA 및 System은 다음 6가지 질문에 답하는 영역입니다.</B>
      </P>
      <Bullets
        ordered
        items={[
          '컴퓨터 성능은 어떻게 발전하는가? → 성능 법칙',
          '컴퓨터는 어떻게 계산하는가? → CPU와 병렬처리',
          'CPU는 데이터를 어디서 가져오는가? → 메모리',
          '데이터는 어디에 보관하는가? → 저장장치',
          '프로그램은 어떻게 실행되는가? → OS, JVM, Framework',
          '시스템은 어떻게 안정적으로 운영되는가? → 장애 대응, 결함 허용, 성능 관리',
        ]}
      />
      <P>
        기술사 답안에서는 이 여섯 가지를 따로 나열하기보다는{' '}
        <B>성능(Performance), 확장성(Scalability), 가용성(Availability), 신뢰성(Reliability)</B>이라는 시스템 품질 관점으로 묶어서 서술하는 것이 중요합니다.
      </P>
    </GtpDialog>
  );
}
