'use client';

import { useEffect, useMemo, useState } from 'react';
import { BarChart3, Calendar, Clock, TrendingUp } from 'lucide-react';
import { formatElapsed, migrateLocalQuizStats } from '@/app/study3/skim-pieces-quiz';

type QuizSession = {
  id: number;
  study_duration: number;
  study_date: string;
  start_time: string;
  end_time: string;
  misplaced: number;
  total: number;
  created_at: string;
};

function dateOnly(value: string) {
  return String(value).slice(0, 10);
}

function formatLong(seconds: number) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  if (hours > 0) return `${hours}시간 ${minutes}분`;
  if (minutes > 0) return `${minutes}분 ${secs}초`;
  return `${secs}초`;
}

export default function StatsPage() {
  const [sessions, setSessions] = useState<QuizSession[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filterDateFrom, setFilterDateFrom] = useState('');
  const [filterDateTo, setFilterDateTo] = useState('');

  useEffect(() => {
    void (async () => {
      setLoading(true);
      setError(null);
      try {
        await migrateLocalQuizStats();
        const response = await fetch('/api/pieces-quiz-sessions?limit=500');
        const result = await response.json();
        if (!result.success) throw new Error(result.error || '조회 실패');
        setSessions(result.data ?? []);
      } catch (err) {
        setError(err instanceof Error ? err.message : '조회 실패');
        setSessions([]);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const filtered = useMemo(() => {
    return sessions.filter((session) => {
      const date = dateOnly(session.study_date);
      if (filterDateFrom && date < filterDateFrom) return false;
      if (filterDateTo && date > filterDateTo) return false;
      return true;
    });
  }, [sessions, filterDateFrom, filterDateTo]);

  const statistics = useMemo(() => {
    const totalSessions = filtered.length;
    const totalStudyTime = filtered.reduce((sum, s) => sum + s.study_duration, 0);
    const averageStudyTime = totalSessions > 0 ? Math.floor(totalStudyTime / totalSessions) : 0;
    const fastest = filtered.reduce<number | null>(
      (min, s) => (min === null || s.study_duration < min ? s.study_duration : min),
      null,
    );
    const byDate: Record<string, { count: number; seconds: number }> = {};
    for (const session of filtered) {
      const date = dateOnly(session.study_date);
      const bucket = byDate[date] ?? { count: 0, seconds: 0 };
      bucket.count += 1;
      bucket.seconds += session.study_duration;
      byDate[date] = bucket;
    }
    const dateRows = Object.entries(byDate)
      .map(([date, value]) => ({ date, ...value }))
      .sort((a, b) => b.date.localeCompare(a.date));
    return { totalSessions, totalStudyTime, averageStudyTime, fastest, dateRows };
  }, [filtered]);

  const cardStyle = {
    background: 'var(--bg-card)',
    borderColor: 'var(--border-color)',
  };

  if (loading) {
    return (
      <div className="min-h-screen p-8" style={{ background: 'var(--bg-primary)' }}>
        <div className="mx-auto flex h-64 max-w-6xl items-center justify-center">
          <p style={{ color: 'var(--text-secondary)' }}>로딩 중...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-8" style={{ background: 'var(--bg-primary)' }}>
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <h1 className="mb-2 text-3xl font-bold" style={{ color: 'var(--text-primary)' }}>
            학습 통계
          </h1>
          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
            조각으로 랜덤 퀴즈(키워드 제자리 찾기) 완료 시간입니다. DB에 저장됩니다.
          </p>
        </div>

        {error && (
          <div className="mb-6 rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <div className="mb-6 grid grid-cols-1 gap-4 rounded-lg border p-4 md:grid-cols-2" style={cardStyle}>
          <label className="block text-sm">
            <span className="mb-1 block font-medium" style={{ color: 'var(--text-primary)' }}>
              시작일
            </span>
            <input
              type="date"
              value={filterDateFrom}
              onChange={(event) => setFilterDateFrom(event.target.value)}
              className="w-full rounded-lg border px-3 py-2"
              style={{
                background: 'var(--bg-tertiary)',
                borderColor: 'var(--border-color)',
                color: 'var(--text-primary)',
              }}
            />
          </label>
          <label className="block text-sm">
            <span className="mb-1 block font-medium" style={{ color: 'var(--text-primary)' }}>
              종료일
            </span>
            <input
              type="date"
              value={filterDateTo}
              onChange={(event) => setFilterDateTo(event.target.value)}
              className="w-full rounded-lg border px-3 py-2"
              style={{
                background: 'var(--bg-tertiary)',
                borderColor: 'var(--border-color)',
                color: 'var(--text-primary)',
              }}
            />
          </label>
        </div>

        <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-4">
          {[
            {
              label: '총 완료 횟수',
              value: statistics.totalSessions.toLocaleString(),
              icon: BarChart3,
              color: 'rgba(59, 130, 246, 1)',
            },
            {
              label: '총 학습 시간',
              value: formatLong(statistics.totalStudyTime),
              icon: Clock,
              color: 'rgba(16, 185, 129, 1)',
            },
            {
              label: '평균 완료 시간',
              value: formatLong(statistics.averageStudyTime),
              icon: TrendingUp,
              color: 'rgba(249, 115, 22, 1)',
            },
            {
              label: '최단 기록',
              value: statistics.fastest === null ? '-' : formatElapsed(statistics.fastest),
              icon: Calendar,
              color: 'rgba(168, 85, 247, 1)',
            },
          ].map((card) => (
            <div key={card.label} className="rounded-lg border p-6" style={cardStyle}>
              <div
                className="mb-3 inline-flex rounded-lg p-3"
                style={{ background: card.color.replace('1)', '0.1)') }}
              >
                <card.icon className="h-6 w-6" style={{ color: card.color }} />
              </div>
              <h3 className="mb-1 text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
                {card.label}
              </h3>
              <p className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>
                {card.value}
              </p>
            </div>
          ))}
        </div>

        <div className="mb-6 overflow-hidden rounded-lg border" style={cardStyle}>
          <div className="border-b px-4 py-3" style={{ borderColor: 'var(--border-color)' }}>
            <h2 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
              날짜별 학습
            </h2>
          </div>
          {statistics.dateRows.length === 0 ? (
            <p className="px-4 py-8 text-sm" style={{ color: 'var(--text-secondary)' }}>
              아직 기록이 없습니다. 학습 3 → 조각으로에서 랜덤 퀴즈를 완료하면 여기에 쌓입니다.
            </p>
          ) : (
            <ul className="divide-y" style={{ borderColor: 'var(--border-color)' }}>
              {statistics.dateRows.map((row) => (
                <li
                  key={row.date}
                  className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-sm"
                  style={{ borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
                >
                  <span className="font-medium">{row.date}</span>
                  <span style={{ color: 'var(--text-secondary)' }}>{row.count}회</span>
                  <span className="font-semibold text-cyan-700 dark:text-cyan-300">
                    {formatLong(row.seconds)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="overflow-hidden rounded-lg border" style={cardStyle}>
          <div className="border-b px-4 py-3" style={{ borderColor: 'var(--border-color)' }}>
            <h2 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
              최근 기록
            </h2>
          </div>
          {filtered.length === 0 ? (
            <p className="px-4 py-8 text-sm" style={{ color: 'var(--text-secondary)' }}>
              표시할 기록이 없습니다.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full text-left text-sm">
                <thead style={{ background: 'var(--bg-tertiary)', color: 'var(--text-secondary)' }}>
                  <tr>
                    <th className="px-4 py-2 font-medium">날짜</th>
                    <th className="px-4 py-2 font-medium">시작</th>
                    <th className="px-4 py-2 font-medium">완료</th>
                    <th className="px-4 py-2 font-medium">걸린 시간</th>
                    <th className="px-4 py-2 font-medium">키워드</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.slice(0, 100).map((session) => (
                    <tr
                      key={session.id}
                      className="border-t"
                      style={{ borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
                    >
                      <td className="px-4 py-2 tabular-nums">{dateOnly(session.study_date)}</td>
                      <td className="px-4 py-2 tabular-nums">{session.start_time}</td>
                      <td className="px-4 py-2 tabular-nums">{session.end_time}</td>
                      <td className="px-4 py-2 font-semibold text-cyan-700 dark:text-cyan-300">
                        {formatElapsed(session.study_duration)}
                      </td>
                      <td className="px-4 py-2 tabular-nums" style={{ color: 'var(--text-secondary)' }}>
                        {session.misplaced}/{session.total}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
