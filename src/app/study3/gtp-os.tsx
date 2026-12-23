'use client';

import type { ReactNode } from 'react';
import { ArrowDown, B, Bullets, Divider, Figure, GtpDialog, P, Table, Title } from './gtp-datastructure';

const IMG = '/images/gtp-os';

function FlowStep({ bg, color, title, detail, question }: { bg: string; color: string; title: string; detail: string; question: string }) {
  return (
    <div className="flex flex-col items-center gap-1 rounded-lg p-3 text-center" style={{ background: bg }}>
      <p className="text-[16px] font-semibold leading-7 text-[#0d0d0d]">{title}</p>
      <p className="text-[14px] leading-6" style={{ color }}>
        {detail}
      </p>
      <p className="text-[12px] leading-5" style={{ color }}>
        {question}
      </p>
    </div>
  );
}

function MathBlock({ children }: { children: ReactNode }) {
  return <div className="py-1 text-center font-serif text-[18px] italic leading-8 text-[#0d0d0d]">{children}</div>;
}

const FLOW = [
  ['프로그램 실행', '부트로더 → 커널 → 시스템 호출 → 프로세스'],
  ['CPU 효율적 활용', '프로세스 상태 → 스케줄링 → 선점 → 멀티스레딩'],
  ['공유 자원 보호', '임계영역 → 상호배제 → 세마포어 → 뮤텍스'],
  ['동시성 문제 해결', '교착상태 → 예방 → 회피 → 탐지 → 회복'],
  ['메모리 효율 개선', '가상메모리 → 페이징 → 지역성 → 페이지 교체 → 스래싱'],
  ['저장장치 효율 개선', '디스크 스케줄링 → 파일시스템 → 입출력 최적화'],
];

export function GtpOsDialog({ onClose }: { onClose: () => void }) {
  return (
    <GtpDialog label="gtp 운영체제 흐름 설명" onClose={onClose}>
      <Title size="xl">11. 운영체제 (Operating System)</Title>
      <P>
        <B>핵심 개념: 하드웨어 자원을 관리하고 프로그램을 실행시킨다.</B>
      </P>
      <P>운영체제는 CPU, 메모리, 디스크, 입출력 장치 등의 하드웨어 자원을 효율적으로 관리하고, 응용 프로그램이 안정적으로 실행될 수 있도록 지원하는 시스템 소프트웨어다.</P>
      <P>정보관리기술사 관점에서는 운영체제를 다음 질문의 흐름으로 이해하면 된다.</P>
      <Bullets
        ordered
        items={[
          '컴퓨터를 켜면 운영체제는 어떻게 시작되는가?',
          '여러 프로그램이 실행되면 CPU를 어떻게 나누어 주는가?',
          '여러 프로세스가 동시에 실행될 때 어떻게 충돌을 방지하는가?',
          '메모리가 부족하면 어떻게 관리하는가?',
          '파일과 디스크 입출력은 어떻게 처리하는가?',
        ]}
      />

      <Title size="lg">1. 전체 학습 흐름</Title>
      <P>운영체제의 76개 항목은 크게 네 영역으로 구분할 수 있다.</P>
      <div className="flex flex-col gap-3 rounded-xl border border-[#e5e5e5] p-3">
        <FlowStep bg="#DCEAFE" color="#243B53" title="① 프로세스와 스케줄" detail="부팅 → 커널 → 프로세스 → CPU 스케줄링 → 스레드" question="프로그램을 어떻게 실행할 것인가?" />
        <ArrowDown />
        <FlowStep bg="#FCE8D5" color="#49351F" title="② 잠금과 교착" detail="공유 자원 → 동기화 → 상호배제 → 교착상태" question="여러 프로그램이 자원을 어떻게 안전하게 공유할 것인가?" />
        <ArrowDown />
        <FlowStep bg="#DDF3E5" color="#243B53" title="③ 운영체제 메모리" detail="메모리 할당 → 가상메모리 → 페이지 교체 → 스래싱" question="제한된 메모리를 어떻게 효율적으로 사용할 것인가?" />
        <ArrowDown />
        <FlowStep bg="#EEE5FA" color="#49356A" title="④ 디스크와 파일" detail="디스크 스케줄링 → 파일시스템 → 파일 접근 → I/O" question="데이터를 어떻게 저장하고 입출력할 것인가?" />
      </div>
      <P>
        이 네 영역을 관통하는 핵심은 <B>자원 관리(Resource Management)</B> 다.
      </P>
      <Divider />

      <Title size="lg">2. 프로세스와 스케줄 (Process &amp; Scheduling)</Title>
      <P>가장 비중이 큰 영역이다. 운영체제의 핵심 역할인 프로그램 실행과 CPU 자원 배분을 이해해야 한다.</P>
      <Title size="md">2-1. 운영체제의 시작 구조</Title>
      <P>컴퓨터 전원을 켜면 운영체제가 바로 실행되는 것은 아니다.</P>
      <Figure src={`${IMG}/1.jpg`} ratio="16 / 9" alt="부팅 과정" source="https://superops.com/blog/bios-vs-uefi" />
      <P>
        <B>실행 흐름</B>
      </P>
      <P>전원 ON → BIOS/UEFI → 부트로더 → 커널 로딩 → 운영체제 실행</P>
      <Table
        head={['구성 요소', '역할']}
        rows={[
          ['OS', '하드웨어와 응용 프로그램 사이에서 자원 관리'],
          ['Kernel', '프로세스, 메모리, 파일, 입출력 관리'],
          ['Bootloader', '커널을 메모리에 적재하고 실행 전달'],
          ['Bootstrapping', '작은 초기 프로그램부터 시작해 시스템을 구동하는 과정'],
        ]}
      />
      <P>여기서 커널은 운영체제의 핵심이다.</P>
      <Title size="md">2-2. 사용자 모드와 커널 모드</Title>
      <P>운영체제는 프로그램이 하드웨어를 마음대로 제어하지 못하도록 실행 권한을 분리한다.</P>
      <Figure
        src={`${IMG}/2.jpg`}
        ratio="16 / 9"
        alt="사용자 모드와 커널 모드"
        source="https://medium.com/%40thebackendgrip/understanding-the-operating-system-as-a-backend-engineer-b44285eae95e"
      />
      <Table
        head={['구분', '역할']}
        rows={[
          ['User Mode', '일반 응용 프로그램 실행'],
          ['Kernel Mode', '운영체제 핵심 기능 실행'],
          ['System Call', '사용자 프로그램이 커널 기능을 요청하는 인터페이스'],
          ['특권 레벨', '실행 권한을 단계별로 구분하는 체계'],
        ]}
      />
      <P>예를 들어 프로그램이 파일을 읽으려면 운영체제에 요청해야 한다. 이때 시스템 호출을 통해 커널 모드의 기능이 수행된다.</P>
      <Title size="md">2-3. 인터럽트와 예외 처리</Title>
      <P>운영체제는 외부 장치나 내부 프로그램에서 발생하는 사건을 처리해야 한다.</P>
      <Figure src={`${IMG}/3.jpg`} ratio="16 / 9" alt="인터럽트 처리" source="https://www.slideserve.com/bastien/operating-systems-design-and-implementation" />
      <Table
        head={['용어', '의미']}
        rows={[
          ['Interrupt', '현재 실행을 중단하고 다른 사건을 처리하도록 알리는 신호'],
          ['ISR', '인터럽트 발생 시 실행되는 처리 루틴'],
          ['IVT', '인터럽트 번호와 처리 루틴의 연결 정보를 보유'],
          ['Hardware Interrupt', '외부 장치에서 발생'],
          ['Exception', '명령어 실행 과정에서 발생하는 예외'],
          ['Trap', '소프트웨어에 의한 동기적 제어 이전의 한 형태'],
        ]}
      />
      <P>일반적인 처리 흐름은 다음과 같다.</P>
      <P>인터럽트 발생 → 현재 상태 저장 → ISR 실행 → 기존 실행 복귀</P>
      <Title size="md">2-4. 프로세스의 생성과 상태 변화</Title>
      <P>프로그램은 실행되면 프로세스가 된다.</P>
      <Bullets
        items={[
          '프로그램: 디스크에 저장된 실행 파일',
          '프로세스: 실행 중인 프로그램의 인스턴스',
          'PCB: 프로세스 상태와 실행 정보를 저장하는 관리 자료구조',
        ]}
      />
      <Figure src={`${IMG}/4.jpg`} ratio="16 / 9" alt="프로세스 상태" source="https://rebro.kr/172" />
      <Table
        head={['상태', '의미']}
        rows={[
          ['New', '프로세스 생성'],
          ['Ready', 'CPU 할당 대기'],
          ['Running', 'CPU 실행 중'],
          ['Waiting', '입출력 등 사건 대기'],
          ['Terminated', '실행 종료'],
        ]}
      />
      <P>
        <B>문맥교환(Context Switching)</B>
      </P>
      <P>CPU가 실행 중인 프로세스를 다른 프로세스로 바꾸는 과정이다.</P>
      <Bullets ordered items={['기존 프로세스의 레지스터, PC 등 실행 상태 저장', '다음 프로세스의 실행 상태 복원', 'CPU 실행 전환']} />
      <P>문맥교환은 다중 작업을 가능하게 하지만 저장·복원 비용이 발생한다.</P>
      <Title size="md">2-5. CPU 스케줄링</Title>
      <P>여러 프로세스가 CPU를 사용하려고 대기할 때 누구에게 먼저 CPU를 줄지 결정하는 정책이다.</P>
      <P>
        가장 중요한 구분은 <B>선점형과 비선점형</B>이다.
      </P>
      <Figure
        src={`${IMG}/5.jpg`}
        ratio="16 / 9"
        alt="선점형과 비선점형 CPU 스케줄링"
        source="https://www.slideshare.net/slideshow/process-scheduling-types-with-models-and-explainations/286073092"
      />
      <Table
        head={['구분', '비선점형', '선점형']}
        rows={[
          ['CPU 회수', '자발적으로 반환할 때까지 유지', '운영체제가 회수 가능'],
          ['대표 알고리즘', 'FCFS, SJF, HRN', 'RR, SRT, 선점형 Priority'],
          ['장점', '구현 단순', '응답성 향상'],
          ['단점', '긴 작업이 다른 작업을 지연', '문맥교환 비용 증가'],
        ]}
      />
      <P>
        <B>주요 스케줄링 알고리즘</B>
      </P>
      <Table
        head={['알고리즘', '핵심 원리']}
        rows={[
          ['FCFS', '먼저 도착한 작업부터 실행'],
          ['SJF', 'CPU 사용 시간이 짧은 작업 우선'],
          ['SRT', '남은 실행 시간이 짧은 작업 우선'],
          ['RR', '일정 시간 할당량만큼 순환 실행'],
          ['HRN', '대기 시간과 서비스 시간을 고려'],
          ['Priority', '우선순위가 높은 작업 우선'],
          ['MLQ', '작업 유형별로 큐 분리'],
          ['MLFQ', '실행 상황에 따라 큐와 우선순위 변경'],
        ]}
      />
      <P>HRN의 응답률은 다음과 같다.</P>
      <MathBlock>
        <span className="inline-flex items-center gap-2">
          응답률 =
          <span className="inline-flex flex-col items-center text-[15px] leading-5">
            <span className="border-b border-[#0d0d0d] px-1">대기시간 + 서비스시간</span>
            <span className="px-1">서비스시간</span>
          </span>
        </span>
      </MathBlock>
      <Title size="md">2-6. 실시간 운영체제와 스케줄링</Title>
      <P>일반 운영체제는 처리량과 응답성을 중요하게 보지만, 실시간 운영체제는 정해진 시간 안에 작업을 완료하는 것이 중요하다.</P>
      <Table
        head={['알고리즘', '핵심 원리']}
        rows={[
          ['RM', '주기가 짧은 작업에 높은 고정 우선순위'],
          ['EDF', '마감 시간이 빠른 작업에 높은 동적 우선순위'],
          ['Deadline Scheduling', '정해진 완료 시각을 고려한 스케줄링'],
          ['RTOS', '시간 제약을 만족하도록 설계된 운영체제'],
        ]}
      />
      <P>RM의 고전적인 스케줄 가능 이용률 경계는 다음과 같다.</P>
      <MathBlock>
        U ≤ n(2<sup className="text-[12px]">1/n</sup> − 1)
      </MathBlock>
      <P>작업 수가 무한히 증가하면 약 0.693에 수렴한다.</P>
      <p className="text-[12px] leading-5 text-[#8f8f8f]">참고: 이 이용률 경계는 독립적이고 주기적인 작업 등 RM의 고전적인 가정에 해당한다.</p>
      <Title size="md">2-7. 스레드와 멀티스레딩</Title>
      <P>프로세스 내부에서 실행 흐름을 나눈 것이 스레드다.</P>
      <Figure
        src={`${IMG}/6.jpg`}
        ratio="16 / 9"
        alt="프로세스와 멀티스레딩"
        source="https://www.wasilzafar.com/pages/series/computer-architecture/comp-arch-threads-concurrency.html"
      />
      <Table
        head={['구분', '프로세스', '스레드']}
        rows={[
          ['실행 단위', '자원 할당의 기본 단위', 'CPU 실행 흐름'],
          ['메모리', '독립적인 주소 공간', '프로세스 내 자원 공유'],
          ['제어 정보', 'PCB', 'TCB'],
          ['생성 비용', '상대적으로 큼', '상대적으로 작음'],
        ]}
      />
      <P>멀티스레딩은 하나의 프로세스에서 여러 실행 흐름을 운영하는 방식이다.</P>
      <P>이때 스레드 간 공유 자원 문제가 발생하므로 다음 영역인 동기화가 중요해진다.</P>
      <Title size="md">2-8. 기타 프로세스 관련 개념</Title>
      <Table
        head={['용어', '핵심 의미']}
        rows={[
          ['IPC', '프로세스 간 데이터 통신'],
          ['비동기 프로세스', '다른 프로세스의 완료를 기다리지 않고 진행 가능'],
          ['타임 서버', '네트워크 시스템에 기준 시각 제공'],
          ['에션바흐', '디스크 헤드 스케줄링 관련 항목. 원어 및 표기 확인 필요'],
          ['GC', '더 이상 참조되지 않는 메모리 회수'],
          ['Secure OS', '보안 정책과 접근통제를 강화한 운영체제'],
          ['Watchdog Timer', '일정 시간 내 응답이 없으면 시스템 복구 또는 리셋 유도'],
          ['Web OS', '웹 기반으로 사용자 환경과 응용 기능 제공'],
          ['Embedded OS', '임베디드 시스템 전용 운영체제'],
          ['Embedded System', '특정 기능을 수행하도록 구성된 내장형 시스템'],
        ]}
      />
      <Divider />

      <Title size="lg">3. 잠금과 교착 (Synchronization &amp; Deadlock)</Title>
      <P>프로세스와 스레드가 동시에 실행되면 공유 자원에 접근하는 과정에서 문제가 발생한다.</P>
      <P>예를 들어 두 프로세스가 동시에 하나의 은행 계좌 잔액을 수정하면 데이터가 잘못될 수 있다.</P>
      <P>이 문제를 해결하기 위한 것이 동기화(Synchronization)다.</P>
      <Title size="md">3-1. 임계영역과 상호배제</Title>
      <Figure src={`${IMG}/7.jpg`} ratio="16 / 9" alt="임계영역과 상호배제" source="https://jhi93.github.io/category/os/2019-12-14-operatingsystem-06-1/" />
      <Table
        head={['용어', '의미']}
        rows={[
          ['임계영역', '공유 자원에 접근하는 코드 구간'],
          ['상호배제', '한 번에 하나의 프로세스만 임계영역 진입'],
          ['동기화', '프로세스 실행 순서와 자원 접근을 조정'],
        ]}
      />
      <P>동기화가 필요한 대표적인 이유는 경쟁 상태(Race Condition)를 방지하기 위해서다.</P>
      <Title size="md">3-2. 동기화 도구</Title>
      <Figure
        src={`${IMG}/8.jpg`}
        ratio="16 / 9"
        alt="세마포어, 뮤텍스, 모니터, 스핀 락"
        source="https://www.linkedin.com/pulse/c-threading-tasks-async-code-synchronization-part-4-meikopoulos"
      />
      <Table
        head={['종류', '핵심 원리']}
        rows={[
          ['Semaphore', '정수 값으로 자원 접근 제어'],
          ['Counting Semaphore', '여러 개의 동일 자원 관리'],
          ['Binary Semaphore', '0과 1을 이용한 동기화'],
          ['Mutex', '소유권 기반 상호배제 잠금'],
          ['Monitor', '공유 데이터와 동기화 프로시저를 하나로 관리'],
          ['Spin Lock', '잠금을 획득할 때까지 반복 검사'],
        ]}
      />
      <P>세마포어의 핵심 연산:</P>
      <Bullets items={['P(Wait): 자원 획득 시도, 사용할 수 없으면 대기', 'V(Signal): 자원 반환 또는 대기 프로세스에 신호']} />
      <P>
        <B>세마포어와 뮤텍스의 차이</B>
      </P>
      <Bullets items={['세마포어: 자원의 개수와 접근 순서를 제어하는 데 활용', '뮤텍스: 한 번에 한 실행 주체만 잠금을 소유하도록 제어']} />
      <Title size="md">3-3. 우선순위 역전</Title>
      <P>낮은 우선순위의 프로세스가 자원을 점유하고 있어 높은 우선순위의 프로세스가 실행되지 못하는 현상이다.</P>
      <Figure src={`${IMG}/9.jpg`} ratio="16 / 9" alt="우선순위 역전" source="https://www.adacore.com/blog/priority-extending-mutexes" />
      <P>예를 들어 다음과 같다.</P>
      <Bullets
        ordered
        items={[
          '낮은 우선순위 L이 공유 자원을 점유한다.',
          '높은 우선순위 H가 해당 자원을 요청하고 대기한다.',
          '중간 우선순위 M이 CPU를 계속 사용한다.',
          'L이 자원을 반환하지 못해 H의 실행도 지연된다.',
        ]}
      />
      <P>해결 방법:</P>
      <Bullets items={['우선순위 상속(대기 중인 높은 우선순위로 일시 상승)', '우선순위 천장 프로토콜']} />
      <Title size="md">3-4. 교착상태(Deadlock)</Title>
      <P>둘 이상의 프로세스가 서로 상대방이 보유한 자원을 기다리면서 영원히 진행하지 못하는 상태다.</P>
      <Figure src={`${IMG}/10.jpg`} ratio="16 / 9" alt="교착상태" source="https://www.almabetter.com/bytes/articles/cpu-scheduling-in-os" />
      <P>
        <B>교착상태 발생의 4가지 필요조건</B>
      </P>
      <Table
        head={['조건', '의미']}
        rows={[
          ['상호배제', '자원을 동시에 공유할 수 없음'],
          ['점유대기', '자원을 가진 채 다른 자원을 기다림'],
          ['비선점', '자원을 강제로 빼앗을 수 없음'],
          ['환형대기', '프로세스들이 원형으로 서로 자원을 기다림'],
        ]}
      />
      <P>네 조건이 동시에 성립해야 교착상태가 발생할 수 있다.</P>
      <P>
        <B>교착상태 해결 방법</B>
      </P>
      <Table
        head={['구분', '해결 방식']}
        rows={[
          ['예방', '4가지 필요조건 중 하나를 제거'],
          ['회피', '자원 할당 전 안전 상태 확인'],
          ['탐지', '교착상태 발생 여부 검사'],
          ['회복', '자원 회수, 프로세스 종료 등으로 해결'],
        ]}
      />
      <Title size="md">3-5. 교착상태 관련 알고리즘</Title>
      <Table
        head={['알고리즘', '핵심 원리']}
        rows={[
          ['Wait-Die', '오래된 프로세스는 대기, 젊은 프로세스는 중단'],
          ['Wound-Wait', '오래된 프로세스가 젊은 프로세스를 중단시킴'],
          ['은행가 알고리즘', '자원 할당 후에도 안전 순서가 존재하는지 검사'],
        ]}
      />
      <P>은행가 알고리즘의 핵심 계산:</P>
      <MathBlock>Need = Max − Allocation</MathBlock>
      <Bullets items={['Max: 프로세스가 최대로 요구하는 자원', 'Allocation: 현재 할당된 자원', 'Need: 앞으로 필요한 자원']} />
      <P>안전 순서(Safe Sequence)가 존재하면 안전 상태다.</P>
      <Title size="md">3-6. 교착상태와 유사한 개념</Title>
      <Table
        head={['구분', '특징']}
        rows={[
          ['Deadlock', '서로 자원을 기다리며 영구 정지'],
          ['Livelock', '서로 양보하거나 반응하지만 진전이 없음'],
          ['Starvation', '특정 프로세스가 자원을 계속 할당받지 못함'],
        ]}
      />
      <Divider />

      <Title size="lg">4. 운영체제 메모리 (Memory Management)</Title>
      <P>프로그램을 실행하려면 메모리가 필요하다. 하지만 실제 물리 메모리는 한정되어 있으므로 운영체제가 효율적으로 관리해야 한다.</P>
      <P>핵심 흐름은 다음과 같다.</P>
      <P>
        <B>메모리 할당 → 가상메모리 → 페이징 → 페이지 교체 → 스래싱</B>
      </P>
      <Figure
        src={`${IMG}/11.jpg`}
        ratio="16 / 9"
        alt="가상메모리와 페이징"
        source="https://www.wasilzafar.com/pages/series/computer-architecture/comp-arch-capstone-projects.html"
      />
      <Title size="md">4-1. 가상메모리와 페이징</Title>
      <Bullets
        items={[
          '가상메모리: 물리 메모리보다 큰 논리적 주소 공간을 제공하는 기법',
          '페이징: 메모리를 고정 크기의 페이지와 프레임으로 나누어 관리',
          '페이지 테이블: 가상 페이지와 물리 프레임의 매핑 정보 관리',
        ]}
      />
      <Title size="md">4-2. 지역성(Locality)</Title>
      <P>프로그램이 메모리를 참조할 때 특정 영역에 접근이 집중되는 특성이다.</P>
      <Table
        head={['종류', '의미', '예시']}
        rows={[
          ['시간 지역성', '최근 사용한 데이터를 다시 사용', '반복문 변수'],
          ['공간 지역성', '인접한 주소를 함께 사용', '배열 순차 접근'],
          ['순차 지역성', '다음 주소를 순서대로 접근', '명령어 실행'],
        ]}
      />
      <P>지역성은 캐시와 가상메모리의 효율을 높이는 중요한 원리다.</P>
      <Title size="md">4-3. Working Set 모델</Title>
      <P>프로세스가 최근 일정 시간 동안 실제로 참조한 페이지 집합을 작업 집합으로 관리하는 모델이다.</P>
      <P>작업 집합을 고려해 프로세스에 필요한 메모리 프레임을 할당한다.</P>
      <Title size="md">4-4. Thrashing과 PFF</Title>
      <Figure src={`${IMG}/12.jpg`} ratio="16 / 9" alt="스래싱" source="https://jun-n.tistory.com/168" />
      <Table
        head={['용어', '의미']}
        rows={[
          ['Thrashing', '페이지 폴트가 지나치게 발생해 페이지 교체에 대부분의 시간을 소비'],
          ['PFF', '페이지 폴트 발생 빈도를 기준으로 프레임 할당량 조정'],
        ]}
      />
      <P>
        <B>발생 과정</B>
      </P>
      <P>메모리 부족 → 페이지 폴트 증가 → 디스크 접근 증가 → CPU 이용률 저하 → 더 많은 프로세스 투입 시도 → 메모리 부족 심화</P>
      <P>핵심은 스래싱이 발생하면 CPU가 실제 작업보다 페이지 교체에 더 많은 시간을 소비한다는 것이다.</P>
      <Divider />

      <Title size="lg">5. 디스크와 파일 (Disk &amp; File System)</Title>
      <P>메모리는 휘발성이므로 데이터를 장기간 보관하려면 디스크와 파일시스템이 필요하다.</P>
      <P>이 영역은 저장장치의 접근 효율과 파일의 관리 방식을 이해하는 부분이다.</P>
      <Title size="md">5-1. 디스크 스케줄링</Title>
      <P>디스크에 여러 입출력 요청이 들어왔을 때 헤드 이동 거리를 줄이도록 처리 순서를 결정한다.</P>
      <Figure src={`${IMG}/13.jpg`} ratio="16 / 9" alt="디스크 스케줄링" source="https://github.com/sunil1906/disk-scheduling-with-visual-graph" />
      <Table
        head={['알고리즘', '핵심 원리']}
        rows={[
          ['FCFS', '요청 순서대로 처리'],
          ['SSTF', '현재 헤드에서 가장 가까운 요청 처리'],
          ['SCAN', '한 방향으로 이동하며 요청 처리 후 방향 전환'],
          ['LOOK', '마지막 요청까지만 이동 후 방향 전환'],
          ['C-SCAN', '한 방향으로만 처리하고 반대편으로 복귀'],
          ['C-LOOK', '마지막 요청까지만 처리하고 반대편 첫 요청으로 이동'],
          ['N-step SCAN', '요청을 일정 단위로 묶어 SCAN 수행'],
          ['SLTF', '회전 지연이 가장 짧은 요청 우선'],
        ]}
      />
      <P>
        <B>SCAN과 LOOK의 차이</B>
      </P>
      <Bullets items={['SCAN: 디스크 끝까지 이동한 뒤 방향을 바꾼다.', 'LOOK: 해당 방향의 마지막 요청까지만 이동한다.']} />
      <P>사용자 목차의 예시를 기준으로 하면:</P>
      <Table
        head={['구분', '총 이동 거리']}
        endAlign={[1]}
        rows={[
          ['SCAN', '229'],
          ['LOOK', '209'],
        ]}
      />
      <P>SCAN은 요청이 없는 끝부분까지 이동할 수 있지만 LOOK은 불필요한 이동을 줄인다.</P>
      <Title size="md">5-2. 에션바흐 알고리즘</Title>
      <P>디스크 요청을 일정한 패턴으로 처리하는 스케줄링 기법이다. 회전 지연을 고려하는 알고리즘 계열로 학습한다.</P>
      <Title size="md">5-3. 파일시스템</Title>
      <P>파일시스템은 디스크에 데이터를 파일과 디렉터리 형태로 저장하고 관리하는 구조다.</P>
      <Figure src={`${IMG}/14.jpg`} ratio="16 / 9" alt="Inode 파일시스템" source="https://www.rocketsoftware.com/en-us/insights/unveiling-database-corruption" />
      <Table
        head={['용어', '의미']}
        rows={[
          ['Inode', '파일 메타데이터와 데이터 블록 위치 관리'],
          ['파일접근제어', '사용자별 읽기·쓰기·실행 권한 관리'],
          ['umask', '신규 파일과 디렉터리의 기본 권한에서 제외할 비트 지정'],
          ['/etc/passwd', '유닉스 계정 정보 관리 파일'],
        ]}
      />
      <P>
        <B>파일 권한 예시</B>
      </P>
      <div className="overflow-hidden rounded-xl bg-[#f4f4f4]">
        <div className="px-4 pt-2 text-[12px] text-[#8f8f8f]">text</div>
        <pre className="overflow-x-auto px-4 pb-3 pt-1 font-mono text-[14px] leading-6 text-[#0d0d0d]">{'-rwxr-xr--'}</pre>
      </div>
      <Bullets items={['소유자: rwx', '그룹: r--', '기타 사용자: r--']} />
      <P>umask는 기본 생성 권한에서 권한 비트를 제외하는 방식으로 동작한다. 일반적인 기본값은 파일 666, 디렉터리 777을 기준으로 한다.</P>
      <Divider />
      <Title size="md">5-4. 입출력(I/O) 처리 방식</Title>
      <P>프로그램이 디스크나 네트워크 등 외부 장치에 데이터를 요청할 때 운영체제가 입출력을 관리한다.</P>
      <Figure src={`${IMG}/15.jpg`} ratio="16 / 9" alt="입출력 처리 방식" source="https://has3ong.github.io/computer%20science/syncasync-nonblock/" />
      <Table
        head={['구분', '동작 방식']}
        rows={[
          ['Synchronous Blocking I/O', '요청한 입출력이 완료될 때까지 호출한 실행 흐름이 대기'],
          ['Asynchronous I/O', '입출력 요청 후 완료 통지를 기다리는 동안 다른 작업 수행'],
          ['Non-blocking I/O', '즉시 결과를 반환하며 준비되지 않은 경우 대기하지 않음'],
        ]}
      />
      <P>
        주의할 점은 <B>비동기(Asynchronous)와 논블로킹(Non-blocking)은 같은 개념이 아니라는 것</B>이다.
      </P>
      <Bullets
        items={[
          'Blocking: 작업이 끝날 때까지 호출자가 기다리는가?',
          'Synchronous: 호출자가 작업 결과를 직접 확인하는 실행 모델인가?',
          'Asynchronous: 작업 완료를 별도 통지받는 실행 모델인가?',
        ]}
      />
      <P>이 구분은 네트워크 서버와 대규모 동시 접속 시스템에서 중요하다.</P>
      <Divider />

      <Title size="lg">6. 기술사 관점의 핵심 연결 구조</Title>
      <P>운영체제는 개별 알고리즘을 암기하는 것보다 각 기술이 왜 등장했는지를 연결하는 것이 중요하다.</P>
      <div className="flex flex-col gap-3 rounded-xl border border-[#e5e5e5] p-3">
        <P>
          <B>운영체제의 발전 및 문제 해결 흐름</B>
        </P>
        <ol className="flex flex-col">
          {FLOW.map(([title, detail], index) => (
            <li key={title} className="relative flex gap-3 pb-3 last:pb-0">
              {index < FLOW.length - 1 && <span className="absolute bottom-0 left-[11px] top-6 w-px bg-[#d9d9d9]" aria-hidden="true" />}
              <span className="relative z-[1] mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#d9d9d9] bg-white text-[12px] font-semibold text-[#0d0d0d]">
                {index + 1}
              </span>
              <span className="min-w-0">
                <span className="block text-[16px] font-semibold leading-7 text-[#0d0d0d]">{title}</span>
                <span className="block text-[16px] leading-7 text-[#0d0d0d]">{detail}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>

      <Title size="lg">7. 학습 우선순위</Title>
      <P>76개 항목을 모두 동일하게 암기하지 말고 다음 순서로 학습하는 것을 권장한다.</P>
      <Table
        head={['우선순위', '핵심 주제', '학습 방향']}
        rows={[
          ['1순위', '프로세스·스레드', '상태 전이, PCB, 문맥교환'],
          ['1순위', 'CPU 스케줄링', 'FCFS, SJF, RR, SRT, HRN'],
          ['1순위', '동기화·교착', '세마포어, 뮤텍스, 4가지 조건'],
          ['1순위', '가상메모리', '페이징, 지역성, 스래싱'],
          ['2순위', '실시간 스케줄링', 'RM, EDF'],
          ['2순위', '디스크 스케줄링', 'SCAN, LOOK, SSTF'],
          ['2순위', '파일시스템', 'Inode, 권한, umask'],
          ['2순위', '입출력', 'Blocking, Non-blocking, Async'],
          ['3순위', '커널 및 부팅', '시스템 호출, 인터럽트, 부트로더'],
          ['3순위', '특수 운영체제', 'RTOS, Embedded OS, Secure OS'],
        ]}
      />

      <Title size="lg">8. 기술사 답안에서 반드시 비교할 주제</Title>
      <P>이 영역은 비교형 문제가 중요하다. 다음 항목은 서로 비교할 수 있도록 학습해야 한다.</P>
      <Table
        head={['비교 주제', '핵심 비교 기준']}
        rows={[
          ['프로세스 vs 스레드', '자원 공유, 생성 비용'],
          ['선점 vs 비선점', 'CPU 회수 방식'],
          ['FCFS vs SJF', '처리 순서, 대기 시간'],
          ['RR vs SRT', '시간 할당량 vs 잔여 시간'],
          ['RM vs EDF', '고정 우선순위 vs 동적 우선순위'],
          ['세마포어 vs 뮤텍스', '자원 카운팅 vs 소유권 기반 잠금'],
          ['Deadlock vs Livelock', '진행 불가 vs 진전 없는 반복'],
          ['예방 vs 회피', '발생 조건 제거 vs 안전 상태 유지'],
          ['Paging vs Segmentation', '고정 크기 vs 논리적 가변 크기'],
          ['Working Set vs PFF', '참조 페이지 집합 vs 페이지 폴트 빈도'],
          ['SCAN vs LOOK', '디스크 끝까지 이동 vs 마지막 요청까지만 이동'],
          ['Blocking vs Non-blocking', '호출자의 대기 여부'],
        ]}
      />
      <Divider />

      <Title size="lg">9. 최종적으로 이해해야 할 운영체제의 본질</Title>
      <P>운영체제는 한정된 컴퓨터 자원을 여러 프로그램이 효율적이고 안전하게 사용하도록 만드는 시스템이다.</P>
      <Table
        head={['관리 대상', '운영체제의 역할', '대표 기술']}
        rows={[
          ['CPU', '실행 시간 배분', '스케줄링'],
          ['프로세스', '실행 상태 관리', 'PCB, 문맥교환'],
          ['동시성', '공유 자원 보호', 'Semaphore, Mutex'],
          ['메모리', '공간 할당과 관리', 'Paging, Virtual Memory'],
          ['디스크', '저장장치 접근 최적화', 'SCAN, LOOK'],
          ['파일', '데이터 저장과 보호', 'File System, Inode'],
          ['입출력', '장치와 프로그램 간 데이터 처리', 'Interrupt, I/O'],
        ]}
      />
      <P>
        <B>기술사 학습의 핵심 문장</B>
      </P>
      <blockquote className="border-l-4 border-[#d9d9d9] pl-4 text-[16px] leading-7 text-[#0d0d0d]">
        운영체제는 제한된 하드웨어 자원을 효율적으로 배분하고, 다중 프로세스의 동시 실행을 제어하며, 메모리·파일·입출력을 관리하여 시스템의 성능, 안정성 및 보안성을 확보하는 시스템 소프트웨어다.
      </blockquote>
      <P>이 문장을 중심으로 76개 개념을 연결하면 단순한 용어 암기가 아니라 운영체제 전체의 동작 원리를 이해할 수 있다.</P>
      <P>
        <B>참고로 현재 목차에서 보완할 부분:</B> 메모리 관리 항목에 페이징·세그먼테이션·페이지 교체 알고리즘(FIFO, LRU, LFU, OPT)이 빠져 있다. 기술사 학습에서는 이 항목들을 추가하는 것이 좋다. 또한 디스크 스케줄링의 SCAN·LOOK 계산은 방향 전환과 복귀 이동을 구분해서 연습해야 한다.
      </P>
    </GtpDialog>
  );
}
