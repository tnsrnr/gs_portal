'use client';

import { ArrowDown, B, Bullets, Divider, Figure, GtpDialog, P, Table, Title } from './gtp-datastructure';

const IMG = '/images/gpt-ai';

function FlowStep({ bg, color, title, detail, question }: { bg: string; color: string; title: string; detail: string; question?: string }) {
  return (
    <div className="flex flex-col items-center gap-1 rounded-lg p-3 text-center" style={{ background: bg }}>
      <p className="text-[16px] font-semibold leading-7 text-[#0d0d0d]">{title}</p>
      {question && <p className="text-[14px] leading-6 text-[#0d0d0d]">{question}</p>}
      <p className="text-[13px] leading-5" style={{ color }}>
        {detail}
      </p>
    </div>
  );
}

export function GptAiDialog({ onClose }: { onClose: () => void }) {
  return (
    <GtpDialog label="gpt 인공지능 흐름 설명" onClose={onClose}>
      <Title size="xl">8. 인공지능</Title>
      <P>정보관리기술사 관점에서 인공지능은 단순히 알고리즘을 암기하는 영역이 아닙니다.</P>
      <P>
        <B>데이터를 확보하고 → 학습하고 → 모델을 만들고 → 성능을 검증하고 → 서비스에 적용하고 → 운영하면서 → 신뢰성과 책임을 확보하는 기술 체계</B>로 이해해야 합니다.
      </P>
      <P>따라서 현재 5개 중분류를 다음과 같은 흐름으로 이해하면 됩니다.</P>

      <Title size="lg">1. 인공지능 전체 학습 흐름</Title>
      <div className="flex flex-col gap-3 rounded-xl border border-[#e5e5e5] p-3">
        <FlowStep bg="#DCEAFE" color="#243B53" title="① AI 기본 원리와 학습 방식" question="기계가 어떻게 학습하고 판단하는가?" detail="AI · ML · 지도학습 · 비지도학습 · 강화학습 · SVM · KNN · 군집화" />
        <ArrowDown />
        <FlowStep bg="#DDF3E5" color="#243B53" title="② 신경망과 딥러닝" question="데이터의 복잡한 패턴을 어떻게 학습하는가?" detail="Perceptron · ANN · DNN · CNN · RNN · LSTM · Transformer · GAN" />
        <ArrowDown />
        <FlowStep bg="#FCE8D5" color="#49351F" title="③ 학습 최적화와 성능 평가" question="어떻게 잘 학습시키고 성능을 검증하는가?" detail="손실함수 · 역전파 · 경사하강법 · 과적합 · Precision · Recall · F1" />
        <ArrowDown />
        <FlowStep bg="#EEE5FA" color="#49356A" title="④ 생성형 AI와 서비스 응용" question="학습한 모델을 어떻게 실제 업무에 활용하는가?" detail="NLP · LLM · RAG · Prompt · TEXT2SQL · MCP · AI Agent" />
        <ArrowDown />
        <FlowStep bg="#E7F6F2" color="#1F4D45" title="⑤ AI 인프라·운영·거버넌스" question="AI를 어떻게 안정적으로 운영하고 통제하는가?" detail="GPU · TPU · MLOps · LLMOps · AI 윤리 · 신뢰성 · AI 법" />
      </div>
      <P>이제 각 단계를 기술사 답안 관점에서 설명하겠습니다.</P>
      <Divider />

      <Title size="lg">2. ① AI 기본 원리와 학습 방식</Title>
      <P>
        <B>핵심 질문: 기계는 어떻게 지능을 구현하고 학습하는가?</B>
      </P>
      <P>AI는 인간의 인지·추론·학습 능력을 기계로 구현하는 기술입니다.</P>
      <P>기존 프로그램은 사람이 규칙을 직접 작성하지만, 머신러닝은 데이터를 통해 규칙과 예측 함수를 학습합니다.</P>

      <Title size="md">2.1 AI와 머신러닝의 관계</Title>
      <div className="flex flex-col items-center gap-2 rounded-xl border border-[#e5e5e5] p-3">
        <div className="w-full rounded-lg bg-[#eaf2fe] p-3 text-center">
          <p className="text-[16px] font-semibold leading-7 text-[#0d0d0d]">인공지능(AI)</p>
          <p className="text-[13px] leading-5 text-[#5d5d5d]">기계가 지적 기능을 수행하는 전체 기술</p>
        </div>
        <div className="w-[85%] rounded-lg border border-[#e5e5e5] p-3 text-center">
          <p className="text-[16px] font-semibold leading-7 text-[#0d0d0d]">머신러닝(ML)</p>
          <p className="text-[13px] leading-5 text-[#5d5d5d]">데이터를 통해 규칙을 학습</p>
        </div>
        <div className="w-[72%] rounded-lg bg-[#e7f6ef] p-3 text-center">
          <p className="text-[16px] font-semibold leading-7 text-[#0d0d0d]">딥러닝(DL)</p>
          <p className="text-[13px] leading-5 text-[#5d5d5d]">다층 신경망으로 특징을 학습</p>
        </div>
        <p className="text-[13px] leading-5 text-[#5d5d5d]">딥러닝은 머신러닝의 하위 영역이며, 머신러닝은 인공지능의 하위 영역입니다.</p>
      </div>

      <Title size="md">2.2 머신러닝의 3가지 학습 방식</Title>
      <P>기술사에서 매우 중요한 기본 구분입니다.</P>
      <Table
        head={['구분', '학습 방법', '대표 사례']}
        rows={[
          ['지도학습', '정답을 주고 학습', '회귀, 분류'],
          ['비지도학습', '정답 없이 패턴 발견', '군집화, PCA'],
          ['강화학습', '보상을 통해 행동 학습', 'Q-learning'],
        ]}
      />
      <Bullets
        items={[
          '지도학습: 과거 물류 운임과 실제 운임 데이터를 학습하여 예상 운임을 산출.',
          '비지도학습: 고객의 거래 패턴을 분석하여 유사 고객군을 자동 분류.',
          '강화학습: 여러 행동을 시도하고 보상을 받아 최적의 행동 전략을 학습.',
        ]}
      />
      <P>여기서 자기지도학습은 별도의 사람이 정답을 부여하지 않고 데이터 자체에서 학습 문제를 만들어 표현을 학습하는 방식입니다. 현대 LLM 사전학습의 핵심 기반입니다.</P>

      <Title size="md">2.3 전통적인 머신러닝 알고리즘</Title>
      <P>학습 방식에 이어 실제 데이터를 처리하는 알고리즘을 이해해야 합니다.</P>
      <Table
        head={['알고리즘', '핵심 원리', '용도']}
        rows={[
          ['SVM', '클래스 사이 최대 여백', '분류'],
          ['KNN', '가까운 이웃 기준 판단', '분류·회귀'],
          ['K-means', '중심점 기준 군집', '고객 분류'],
          ['DBSCAN', '밀도 기준 군집', '이상 패턴 탐색'],
          ['PCA', '주요 분산 방향으로 차원 축소', '데이터 단순화'],
          ['오토인코더', '압축 후 복원', '특징 추출·이상 탐지'],
        ]}
      />
      <P>
        <B>중요한 연결 관계</B>
      </P>
      <Bullets
        items={[
          '군집화 → 데이터의 유사성 분석',
          'PCA → 불필요한 차원 축소',
          '오토인코더 → 데이터 압축과 표현 학습',
          '파라미터 → 학습 과정에서 조정되는 가중치와 편향',
        ]}
      />
      <P>참고로 기존 목록의 Clustering 설명은 분산 컴퓨팅 클러스터링의 의미가 섞여 있습니다. AI에서 Clustering은 유사한 데이터끼리 묶는 군집화입니다.</P>
      <Divider />

      <Title size="lg">3. ② 신경망과 딥러닝</Title>
      <P>
        <B>핵심 질문: 기계가 복잡한 데이터의 특징을 어떻게 학습하는가?</B>
      </P>
      <P>기존 머신러닝은 사람이 특징을 추출하는 경우가 많았지만, 딥러닝은 여러 신경망 층을 통해 특징을 자동으로 학습합니다.</P>

      <Title size="md">3.1 신경망의 발전 과정</Title>
      <Figure src={`${IMG}/1.jpg`} ratio="16 / 9" alt="단층 신경망과 다층 신경망" source="https://www.mdpi.com/2075-4418/13/15/2582" />
      <Table
        head={['발전 단계', '핵심 개념']}
        rows={[
          ['Perceptron', '가장 단순한 인공 뉴런'],
          ['XOR 문제', '단층 퍼셉트론의 한계'],
          ['활성화 함수', '비선형 관계 표현'],
          ['ANN', '인공신경망 구성'],
          ['MNN', '은닉층을 추가한 다층 신경망'],
          ['Deep Learning', '여러 층을 활용한 표현 학습'],
        ]}
      />
      <P>
        여기서 반드시 이해해야 할 것은 <B>XOR 문제 → 다층 신경망 → 딥러닝 발전</B>이라는 연결입니다.
      </P>
      <P>단층 퍼셉트론은 선형적으로 구분할 수 없는 XOR 문제를 해결하지 못했습니다. 이를 해결하기 위해 은닉층과 비선형 활성화 함수를 활용하는 다층 신경망이 발전했습니다.</P>

      <Title size="md">3.2 주요 딥러닝 모델의 발전</Title>
      <Figure src={`${IMG}/2.jpg`} ratio="1 / 1" alt="CNN 구조" source="https://blog.yumeko.icu/library" />
      <P>
        <B>CNN</B> — 이미지의 공간적 특징 추출. 영상 인식, 객체 탐지.
      </P>
      <Figure src={`${IMG}/3.jpg`} ratio="1 / 1" alt="RNN과 LSTM" source="https://tsinghua-gongjing.github.io/posts/LSTM.html" />
      <P>
        <B>RNN → LSTM → GRU</B> — 순서가 있는 데이터의 시간적 관계 학습. 시계열, 음성, 문장 분석.
      </P>
      <Figure src={`${IMG}/4.jpg`} ratio="1 / 1" alt="Transformer 구조" source="https://paper-bananas.com/create" />
      <P>
        <B>Transformer</B> — Self-Attention으로 데이터 간 관계 파악. LLM, 번역, 생성형 AI.
      </P>
      <Figure src={`${IMG}/5.jpg`} ratio="1 / 1" alt="GAN 구조" source="https://medium.com/%40hexiangnan/beginner-friendly-guide-to-generative-adversarial-networks-gan-34a63fc2bbcb" />
      <P>
        <B>GAN / DCGAN</B> — 생성자와 판별자의 경쟁 학습. 이미지 생성, 합성 데이터.
      </P>
      <P>발전 흐름을 이해하면 다음과 같습니다.</P>
      <Bullets
        items={[
          'CNN: 공간적 특징을 학습한다.',
          'RNN: 이전 상태를 기억하며 순차적으로 학습한다.',
          'LSTM·GRU: 장기 의존성 문제를 개선한다.',
          'Transformer: Attention으로 긴 문맥의 관계를 효율적으로 학습한다.',
          'MoE: 여러 전문가 모델 중 일부만 활성화하여 연산 효율을 높인다.',
        ]}
      />
      <P>현재 생성형 AI의 핵심 구조는 Transformer입니다.</P>
      <Divider />

      <Title size="lg">4. ③ 학습 최적화와 성능 평가</Title>
      <P>
        <B>핵심 질문: 모델이 제대로 학습했는지 어떻게 판단하는가?</B>
      </P>
      <P>신경망 구조를 만들었다고 해서 좋은 모델이 만들어지는 것은 아닙니다.</P>
      <P>모델의 예측 오차를 줄이고 새로운 데이터에서도 잘 작동하도록 학습시켜야 합니다.</P>

      <Title size="md">4.1 모델 학습의 내부 과정</Title>
      <Figure
        src={`${IMG}/6.jpg`}
        ratio="16 / 9"
        alt="딥러닝 학습 과정"
        source="https://www.synlabs.io/post/deep-learning-explained-from-brain-inspired-networks-to-modern-ai-systems"
      />
      <Table
        head={['순서', '개념', '역할']}
        rows={[
          ['①', 'Parameter', '학습 대상 가중치와 편향'],
          ['②', 'Hyperparameter', '학습률, 배치 크기 등 사전 설정'],
          ['③', '손실함수', '예측과 실제 정답의 차이 계산'],
          ['④', '역전파', '각 파라미터의 기울기 계산'],
          ['⑤', '경사하강법', '손실이 감소하는 방향으로 파라미터 갱신'],
          ['⑥', 'Optimization', '최적의 파라미터 탐색'],
        ]}
      />
      <P>쉽게 말하면 다음과 같습니다.</P>
      <P>
        <B>예측 → 오차 확인 → 오차의 원인 계산 → 가중치 수정 → 반복 학습</B>
      </P>
      <P>여기서 역전파와 경사하강법은 서로 다른 개념입니다.</P>
      <Bullets items={['역전파: 어느 방향으로 얼마나 수정해야 하는지 기울기를 계산.', '경사하강법: 계산한 기울기를 이용해 실제 파라미터를 수정.']} />

      <Title size="md">4.2 과적합과 일반화</Title>
      <Figure
        src={`${IMG}/7.jpg`}
        ratio="16 / 9"
        alt="과소적합, 적정 학습, 과적합"
        source="https://www.hellointerview.com/learn/ml-system-design/core-concepts/generalization"
      />
      <Table
        head={['구분', '의미', '해결 방향']}
        rows={[
          ['Underfitting', '학습 데이터도 제대로 못 맞춤', '모델 복잡도 증가'],
          ['적정 학습', '학습·검증 데이터 모두 양호', '일반화 확보'],
          ['Overfitting', '학습 데이터에만 지나치게 적합', 'Dropout, 정규화, 데이터 증강'],
        ]}
      />
      <P>
        이 단계에서 중요한 개념은 <B>일반화(Generalization)</B>입니다.
      </P>
      <P>실제 업무에서 중요한 것은 기존 데이터의 정답을 잘 맞히는 것이 아니라, 처음 보는 데이터에도 정확하게 예측하는 것입니다.</P>

      <Title size="md">4.3 모델 성능 평가</Title>
      <Table
        head={['평가 지표', '의미']}
        rows={[
          ['Accuracy', '전체 예측 중 정답 비율'],
          ['Precision', '양성 예측 중 실제 양성 비율'],
          ['Recall', '실제 양성 중 찾아낸 비율'],
          ['F1 Score', 'Precision과 Recall의 조화평균'],
          ['ROC-AUC', '분류 임계값에 따른 판별 능력'],
        ]}
      />
      <P>예를 들어 물류에서 화물 지연을 예측한다면:</P>
      <Bullets items={['Precision: 지연이라고 판단한 화물 중 실제 지연된 비율', 'Recall: 실제 지연 화물 중 모델이 찾아낸 비율']} />
      <P>지연 화물을 놓치지 않는 것이 중요하면 Recall을 중점적으로 볼 수 있습니다.</P>
      <Divider />

      <Title size="lg">5. ④ 자연어처리와 생성형 AI 서비스</Title>
      <P>
        <B>핵심 질문: 학습된 모델을 어떻게 사람의 언어와 업무에 연결하는가?</B>
      </P>
      <P>여기부터 최근 AI 산업의 핵심 영역입니다.</P>

      <Title size="md">5.1 자연어처리에서 LLM으로</Title>
      <Figure src={`${IMG}/8.jpg`} ratio="16 / 9" alt="Transformer로 텍스트를 처리하는 흐름" source="https://softaai.com/transformer-architecture-explained-simply/" />
      <P>발전 흐름은 다음과 같습니다.</P>
      <Bullets
        ordered
        items={[
          'NLP: 인간의 언어를 컴퓨터가 처리.',
          'NMT: 신경망 기반 기계번역.',
          '임베딩: 문장을 의미를 반영하는 벡터로 변환.',
          'Transformer: 문맥과 단어 간 관계 학습.',
          'LLM: 대규모 데이터로 학습한 언어모델.',
          'Multimodal LLM: 텍스트와 이미지 등 여러 데이터 유형 처리.',
        ]}
      />
      <P>이 과정에서 TF-IDF, TDM은 전통적인 텍스트 표현 기술이고, 임베딩은 의미적 관계를 벡터 공간에 표현하는 기술입니다.</P>

      <Title size="md">5.2 LLM을 업무에 적용하는 기술</Title>
      <div className="flex flex-col gap-3 rounded-xl border border-[#e5e5e5] p-3">
        <FlowStep bg="#DCEAFE" color="#243B53" title="사용자 질문" detail="자연어로 업무 요청" />
        <ArrowDown />
        <FlowStep bg="#DCEAFE" color="#243B53" title="LLM + Prompt Engineering" detail="질문 이해 및 응답 생성" />
        <div className="grid gap-2 sm:grid-cols-2">
          <FlowStep bg="#ffffff" color="#5d5d5d" title="RAG" detail="사내 문서 검색" />
          <FlowStep bg="#ffffff" color="#5d5d5d" title="TEXT2SQL" detail="자연어를 SQL로 변환" />
          <FlowStep bg="#ffffff" color="#5d5d5d" title="MCP" detail="외부 도구 연결 규약" />
          <FlowStep bg="#ffffff" color="#5d5d5d" title="Fine-tuning" detail="모델 추가 학습" />
        </div>
        <ArrowDown />
        <FlowStep bg="#E7F6EF" color="#1F4D45" title="AI Agent / 업무 서비스" detail="검색 · 분석 · 도구 실행 · 업무 처리" />
      </div>
      <P>각 기술의 역할을 구분해야 합니다.</P>
      <Table
        head={['기술', '역할']}
        rows={[
          ['Prompt Engineering', '모델에게 작업 지시'],
          ['RAG', '외부 지식을 검색해 답변에 활용'],
          ['Fine-tuning', '특정 목적에 맞게 모델 추가 학습'],
          ['TEXT2SQL', '자연어를 데이터베이스 질의로 변환'],
          ['MCP', '모델과 외부 도구 간 연결 규약'],
          ['LLMOps', 'LLM 서비스의 배포·평가·모니터링'],
          ['AI Agent', '목표에 따라 도구를 활용하고 작업 수행'],
        ]}
      />
      <P>특히 RAG와 Fine-tuning은 기술사에서 비교 문제로 출제하기 좋은 주제입니다.</P>
      <Bullets items={['RAG: 지식을 검색하여 모델의 입력에 추가.', 'Fine-tuning: 모델 자체의 파라미터를 추가 학습.']} />

      <Title size="md">5.3 챗봇에서 AI Agent로 발전</Title>
      <Table
        head={['단계', '기능']}
        rows={[
          ['챗봇', '정해진 질문에 응답'],
          ['LLM 챗봇', '자연어 기반 대화'],
          ['RAG 챗봇', '사내 문서 기반 답변'],
          ['Tool Calling', '외부 시스템 기능 호출'],
          ['AI Agent', '여러 도구를 조합하여 목표 수행'],
        ]}
      />
      <P>예를 들어 ERP 업무에서 다음과 같이 발전합니다.</P>
      <Bullets
        items={[
          '챗봇: 매출 조회 방법 안내.',
          'RAG: 사내 매뉴얼과 업무 규정 검색.',
          'TEXT2SQL: 매출 현황을 자연어로 요청하여 조회.',
          'AI Agent: 매출 조회 후 이상 거래 분석 및 보고서 작성.',
        ]}
      />
      <Divider />

      <Title size="lg">6. ⑤ AI 인프라·운영·거버넌스</Title>
      <P>
        <B>핵심 질문: AI를 어떻게 안정적이고 신뢰할 수 있게 운영하는가?</B>
      </P>
      <P>AI 모델을 개발하는 것과 실제 서비스로 운영하는 것은 다른 문제입니다.</P>

      <Title size="md">6.1 AI 컴퓨팅 인프라</Title>
      <Figure src={`${IMG}/9.jpg`} ratio="5 / 4" alt="GPU 서버" source="https://www.nvidia.com/pt-br/case-studies/baseten-cloud-scaling-ai-inference/" />
      <Figure src={`${IMG}/11.jpg`} ratio="5 / 4" alt="TPU" source="https://pc.watch.impress.co.jp/docs/news/2103691.html" />
      <Figure src={`${IMG}/12.jpg`} ratio="5 / 4" alt="NPU" source="https://zenofusion.com/251-edge-ai-cloud-vs-device-inference.html" />
      <Table
        head={['구성', '역할']}
        rows={[
          ['GPU', '대규모 병렬 연산'],
          ['TPU', 'AI 행렬 연산에 특화된 가속기'],
          ['NPU', '신경망 연산에 최적화된 프로세서'],
          ['AI 반도체', '학습·추론 연산을 가속하는 반도체'],
          ['Blackwell', 'NVIDIA GPU 아키텍처 세대'],
        ]}
      />
      <P>여기서 구분해야 하는 것은 학습과 추론입니다.</P>
      <Bullets items={['학습(Training): 데이터로 모델 파라미터를 조정.', '추론(Inference): 학습된 모델을 이용하여 결과 생성.']} />

      <Title size="md">6.2 MLOps와 LLMOps</Title>
      <Figure src={`${IMG}/10.jpg`} ratio="16 / 9" alt="MLOps 흐름" source="https://www.digitalocean.com/resources/articles/mlops" />
      <Table
        head={['구분', '주요 관리 대상']}
        rows={[
          ['MLOps', '데이터, 모델 학습, 배포, 모니터링'],
          ['ModelOps', '모델의 등록, 배포, 버전 및 수명주기'],
          ['LLMOps', '프롬프트, RAG, LLM 평가, 환각 및 비용 관리'],
          ['AIOps', 'IT 운영 데이터 분석과 장애 탐지·대응'],
        ]}
      />
      <P>핵심 흐름은 다음과 같습니다.</P>
      <P>
        <B>데이터 수집 → 데이터 전처리 → 모델 학습 → 모델 평가 → 배포 → 모니터링 → 재학습</B>
      </P>
      <P>이것을 AI 모델의 생명주기 관리라고 이해하면 됩니다.</P>

      <Title size="md">6.3 AI 신뢰성과 윤리</Title>
      <P>AI가 실제 사회와 기업 업무에 사용되면서 성능만큼 중요한 것이 신뢰성입니다.</P>
      <Table
        head={['관리 영역', '주요 내용']}
        rows={[
          ['공정성', '편향 및 차별 방지'],
          ['투명성', 'AI 판단 과정의 이해 가능성'],
          ['설명가능성', '결과에 대한 근거 설명'],
          ['안전성', '위험한 결과 및 사고 방지'],
          ['개인정보', '개인정보 수집·이용·보호'],
          ['책임성', 'AI 결과에 대한 책임 주체 명확화'],
          ['견고성', '외부 공격과 입력 변화에 대한 안정성'],
        ]}
      />
      <P>관련 기술 및 제도는 다음과 연결됩니다.</P>
      <Bullets
        items={[
          'AI 윤리',
          '인공지능 신뢰성',
          '인공지능 신뢰성 인증',
          'AI 기본법',
          'EU AI Act',
          'AI Governance',
          '개인정보보호 자율점검표',
          '인공지능 학습용 데이터 품질관리 가이드라인',
        ]}
      />
      <P>특히 AI Governance는 기술뿐 아니라 조직의 의사결정, 위험관리, 책임 및 승인 체계를 포괄합니다.</P>
      <Divider />

      <Title size="lg">7. 전체 목차에서 보완해야 할 부분</Title>
      <P>현재 정리한 112개 항목은 상당히 넓은 범위를 포함하고 있지만, 기술사 관점에서 몇 가지 보완이 필요합니다.</P>
      <Table
        head={['보완 영역', '추가하면 좋은 핵심 키워드']}
        rows={[
          ['머신러닝', '회귀분석, 의사결정트리, Random Forest, XGBoost'],
          ['딥러닝', 'Batch Normalization, Attention, Positional Encoding'],
          ['학습 최적화', 'Adam, 정규화(L1/L2), 데이터 증강'],
          ['성능 평가', 'Accuracy, AUC, Confusion Matrix, 교차검증'],
          ['생성형 AI', '토큰화, Hallucination, Context Window, Fine-tuning'],
          ['AI Agent', 'Tool Calling, Planning, Memory, Multi-Agent'],
          ['RAG', 'Chunking, Vector DB, Hybrid Search, Reranking'],
          ['운영', '모델 드리프트, 데이터 드리프트, 모델 모니터링'],
          ['보안', 'Adversarial Attack, Prompt Injection, Data Poisoning'],
          ['신뢰성', 'XAI, AI Red Teaming, 위험관리'],
        ]}
      />
      <P>또한 기존 목록의 다음 항목은 수정하거나 위치를 조정하는 것이 좋습니다.</P>
      <Bullets
        items={[
          'Clustering: 분산 컴퓨팅 설명이므로 AI 군집화 의미로 수정.',
          'DGAN: 정확한 원어와 출처를 확인해야 함.',
          'Overshooting: 최적화 과정의 현상으로 배치.',
          'Experts system: Expert System으로 표기하고 지식기반 AI에 배치.',
          'Fuzzy Theory, 유전자 알고리즘: 전통적인 지능형 계산 및 최적화 영역으로 구분.',
          '딥뷰: 원래 의도한 기술 용어와 출처 확인 필요.',
          'CAT: 신뢰성 인증의 정확한 명칭 및 제도 출처 확인 필요.',
        ]}
      />
      <Divider />

      <Title size="lg">8. 정보관리기술사 시험 대비 핵심 암기 구조</Title>
      <P>최종적으로 다음 6개 질문을 중심으로 공부하면 됩니다.</P>
      <Table
        head={['번호', '질문', '핵심']}
        rows={[
          ['01', '어떻게 학습하는가?', 'AI · ML · 지도/비지도/강화학습'],
          ['02', '어떤 구조로 학습하는가?', 'ANN · CNN · RNN · Transformer'],
          ['03', '어떻게 최적화하는가?', '손실함수 · 역전파 · 경사하강법'],
          ['04', '어떻게 활용하는가?', 'LLM · RAG · MCP · AI Agent'],
          ['05', '어떻게 운영하는가?', 'GPU · MLOps · LLMOps · AIOps'],
          ['06', '어떻게 통제하는가?', 'AI 윤리 · 신뢰성 · Governance · AI 법'],
        ]}
      />
      <P>
        <B>기술사 답안 작성 시 권장하는 전개 순서</B>
      </P>
      <Bullets
        ordered
        items={[
          '정의: 해당 기술이 무엇인가?',
          '등장 배경: 기존 기술의 한계와 필요성.',
          '구성 및 원리: 핵심 구조와 동작 방식.',
          '기술 비교: 유사 기술과 차이점.',
          '활용 사례: 산업 및 업무 적용.',
          '고려 사항: 성능, 보안, 비용, 윤리 및 법적 문제.',
        ]}
      />
      <P>가장 중요한 것은 개별 용어를 독립적으로 암기하지 않는 것입니다.</P>
      <P>
        예를 들어 Transformer를 공부한다면 단순히 Self-Attention의 정의만 외우는 것이 아니라,{' '}
        <B>RNN의 한계 → Attention 등장 → Transformer → LLM → 생성형 AI → RAG 및 AI Agent</B>로 연결해야 합니다.
      </P>
      <P>이러한 기술 발전의 원인과 결과를 연결하는 것이 정보관리기술사 공부의 핵심입니다.</P>
    </GtpDialog>
  );
}
