'use client';

import { useEffect, useRef, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, FolderOpen } from 'lucide-react';
import { getTocItem } from '../toc';
import { strategyDocument, type StudyDocument } from '../strategy-content';
import { strategySummary } from '../strategy-summary-content';
import { projectDocument } from '../project-content';
import { projectSummary } from '../project-summary-content';
import { softwareDocument } from '../software-content';
import { softwareSummary } from '../software-summary-content';
import { serviceDocument } from '../service-content';
import { serviceSummary } from '../service-summary-content';
import { networkDocument } from '../network-content';
import { networkSummary } from '../network-summary-content';
import { securityDocument } from '../security-content';
import { securitySummary } from '../security-summary-content';
import { analysisDocument } from '../analysis-content';
import { analysisSummary } from '../analysis-summary-content';
import { aiDocument } from '../ai-content';
import { aiSummary } from '../ai-summary-content';
import { caDocument } from '../ca-content';
import { caSummary } from '../ca-summary-content';
import { algorithmDocument } from '../algorithm-content';
import { algorithmSummary } from '../algorithm-summary-content';
import { osDocument } from '../os-content';
import { osSummary } from '../os-summary-content';
import { dsDocument } from '../ds-content';
import { dsSummary } from '../ds-summary-content';

type Edition = 'easy' | 'summary';

type DocPack = {
  easy: StudyDocument;
  summary?: StudyDocument;
};

const documents: Record<string, DocPack> = {
  strategy: { easy: strategyDocument, summary: strategySummary },
  project: { easy: projectDocument, summary: projectSummary },
  software: { easy: softwareDocument, summary: softwareSummary },
  'digital-service': { easy: serviceDocument, summary: serviceSummary },
  'digital-network': { easy: networkDocument, summary: networkSummary },
  'digital-security': { easy: securityDocument, summary: securitySummary },
  'data-analysis': { easy: analysisDocument, summary: analysisSummary },
  ai: { easy: aiDocument, summary: aiSummary },
  'ca-system': { easy: caDocument, summary: caSummary },
  algorithm: { easy: algorithmDocument, summary: algorithmSummary },
  os: { easy: osDocument, summary: osSummary },
  'data-structure': { easy: dsDocument, summary: dsSummary },
};

export default function Study2DetailPage() {
  const params = useParams<{ slug: string }>();
  const router = useRouter();
  const item = getTocItem(params.slug);
  const [edition, setEdition] = useState<Edition>('easy');
  const pageRef = useRef<HTMLDivElement>(null);

  const pack = item ? documents[item.slug] : undefined;
  const doc =
    pack && edition === 'summary' && pack.summary?.pdf
      ? pack.summary
      : pack?.easy?.pdf
        ? pack.easy
        : pack?.summary?.pdf
          ? pack.summary
          : null;

  useEffect(() => {
    setEdition((current) => {
      const next = documents[params.slug];
      if (!next) return 'easy';
      if (current === 'summary' && !next.summary?.pdf) return 'easy';
      return current;
    });
    pageRef.current?.scrollTo({ top: 0 });
  }, [params.slug]);

  const selectEdition = (next: Edition) => {
    setEdition(next);
    pageRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div ref={pageRef} className="h-full overflow-y-auto" style={{ background: 'var(--bg-primary)' }}>
      <div className="mx-auto w-full max-w-6xl px-4 py-6">
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => router.push('/study2')}
            className="inline-flex items-center gap-2 rounded-full border px-3 py-2 text-sm"
            style={{
              background: 'var(--bg-tertiary)',
              borderColor: 'var(--border-color)',
              color: 'var(--text-secondary)',
            }}
          >
            <ArrowLeft className="h-4 w-4" />
            목차
          </button>
          <div className="min-w-0 flex-1">
            <h1 className="truncate text-xl font-bold" style={{ color: 'var(--text-primary)' }}>
              {item?.label ?? '목차'}
            </h1>
          </div>
          {doc && pack?.summary?.pdf && (
            <div className="flex rounded-full border p-1" style={{ borderColor: 'var(--border-color)' }}>
              <button
                type="button"
                onClick={() => selectEdition('easy')}
                className="rounded-full px-3 py-1.5 text-sm font-medium"
                style={{
                  background: edition === 'easy' ? '#b45309' : 'transparent',
                  color: edition === 'easy' ? '#fff' : 'var(--text-secondary)',
                }}
              >
                쉽게 이해하기
              </button>
              <button
                type="button"
                onClick={() => selectEdition('summary')}
                className="rounded-full px-3 py-1.5 text-sm font-medium"
                style={{
                  background: edition === 'summary' ? '#b45309' : 'transparent',
                  color: edition === 'summary' ? '#fff' : 'var(--text-secondary)',
                }}
              >
                개념 요약
              </button>
            </div>
          )}
        </div>

        {!item && (
          <div className="rounded-2xl border p-8" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-color)' }}>
            <p style={{ color: 'var(--text-secondary)' }}>없는 목차입니다.</p>
          </div>
        )}

        {item && !doc && (
          <div
            className="flex min-h-[420px] flex-col items-center justify-center rounded-2xl border p-10 text-center"
            style={{ background: 'var(--bg-card)', borderColor: 'var(--border-color)' }}
          >
            <FolderOpen className="mb-4 h-12 w-12 text-amber-500" />
            <h2 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
              {item.label}
            </h2>
            <p className="mt-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
              이 목차의 PDF 자료는 아직 준비 중입니다.
            </p>
          </div>
        )}

        {doc?.pdf && (
          <iframe
            title={`${doc.title} ${edition === 'summary' ? '개념 요약' : '쉽게 이해하기'}`}
            src={doc.pdf}
            className="w-full rounded-2xl border"
            style={{ height: 'calc(100vh - 150px)', borderColor: 'var(--border-color)', background: '#fff' }}
          />
        )}
      </div>
    </div>
  );
}
