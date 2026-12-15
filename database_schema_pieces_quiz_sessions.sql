-- 조각으로 랜덤 퀴즈(키워드 제자리 찾기) 학습 시간
CREATE TABLE IF NOT EXISTS pieces_quiz_sessions (
    id SERIAL PRIMARY KEY,
    study_duration INTEGER NOT NULL,   -- 걸린 시간(초)
    study_date DATE NOT NULL,          -- 학습일자 YYYY-MM-DD
    start_time VARCHAR(8) NOT NULL,    -- 시작 HH:mm:ss
    end_time VARCHAR(8) NOT NULL,      -- 완료 HH:mm:ss
    misplaced INTEGER NOT NULL,        -- 옮겨야 했던 키워드 수
    total INTEGER NOT NULL,            -- 전체 키워드 수
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_pieces_quiz_sessions_study_date
    ON pieces_quiz_sessions(study_date);
CREATE INDEX IF NOT EXISTS idx_pieces_quiz_sessions_created_at
    ON pieces_quiz_sessions(created_at);
