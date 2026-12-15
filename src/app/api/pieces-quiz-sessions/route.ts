import { NextRequest, NextResponse } from 'next/server';
import pool from '@/global/lib/db';

let tableReady: Promise<void> | null = null;

function ensureTable() {
  if (!tableReady) {
    tableReady = pool
      .query(`
        CREATE TABLE IF NOT EXISTS pieces_quiz_sessions (
          id SERIAL PRIMARY KEY,
          study_duration INTEGER NOT NULL,
          study_date DATE NOT NULL,
          start_time VARCHAR(8) NOT NULL,
          end_time VARCHAR(8) NOT NULL,
          misplaced INTEGER NOT NULL,
          total INTEGER NOT NULL,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
        CREATE INDEX IF NOT EXISTS idx_pieces_quiz_sessions_study_date
          ON pieces_quiz_sessions(study_date);
        CREATE INDEX IF NOT EXISTS idx_pieces_quiz_sessions_created_at
          ON pieces_quiz_sessions(created_at);
      `)
      .then(() => undefined)
      .catch((error) => {
        tableReady = null;
        throw error;
      });
  }
  return tableReady;
}

/** POST: 랜덤 퀴즈 완료 기록 저장 */
export async function POST(request: NextRequest) {
  try {
    await ensureTable();
    const body = await request.json();
    const { study_duration, study_date, start_time, end_time, misplaced, total } = body;

    if (
      study_duration === undefined ||
      !study_date ||
      !start_time ||
      !end_time ||
      misplaced === undefined ||
      total === undefined
    ) {
      return NextResponse.json(
        {
          success: false,
          error: '필수 필드가 누락되었습니다. (study_duration, study_date, start_time, end_time, misplaced, total)',
        },
        { status: 400 },
      );
    }

    const result = await pool.query(
      `
        INSERT INTO pieces_quiz_sessions
          (study_duration, study_date, start_time, end_time, misplaced, total)
        VALUES ($1, $2, $3, $4, $5, $6)
        RETURNING id, study_duration, to_char(study_date, 'YYYY-MM-DD') AS study_date,
          start_time, end_time, misplaced, total, created_at
      `,
      [study_duration, study_date, start_time, end_time, misplaced, total],
    );

    return NextResponse.json({ success: true, data: result.rows[0] });
  } catch (error) {
    console.error('Error saving pieces quiz session:', error);
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 },
    );
  }
}

/** GET: 랜덤 퀴즈 학습 기록 조회 */
export async function GET(request: NextRequest) {
  try {
    await ensureTable();
    const searchParams = request.nextUrl.searchParams;
    const limit = parseInt(searchParams.get('limit') || '100', 10);
    const offset = parseInt(searchParams.get('offset') || '0', 10);
    const dateFrom = searchParams.get('date_from');
    const dateTo = searchParams.get('date_to');

    let query = `
      SELECT id, study_duration, to_char(study_date, 'YYYY-MM-DD') AS study_date,
        start_time, end_time, misplaced, total, created_at
      FROM pieces_quiz_sessions WHERE 1=1`;
    const values: Array<string | number> = [];
    let paramIndex = 1;

    if (dateFrom) {
      query += ` AND study_date >= $${paramIndex}::date`;
      values.push(dateFrom);
      paramIndex++;
    }
    if (dateTo) {
      query += ` AND study_date <= $${paramIndex}::date`;
      values.push(dateTo);
      paramIndex++;
    }

    query += ` ORDER BY created_at DESC LIMIT $${paramIndex} OFFSET $${paramIndex + 1}`;
    values.push(limit, offset);

    const result = await pool.query(query, values);

    return NextResponse.json({
      success: true,
      data: result.rows,
      count: result.rows.length,
    });
  } catch (error) {
    console.error('Error fetching pieces quiz sessions:', error);
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 },
    );
  }
}
