'use client';

import { useState, useEffect, useRef, useMemo } from 'react';
import {
  CheckCircle2,
  CheckSquare,
  FileText,
  Gavel,
  Mic,
  Upload,
  Users,
} from 'lucide-react';
import { Nav } from '@/components/Nav';
import { Footer } from '@/components/Footer';
import {
  MOCK_MEETINGS,
  findMockMeeting,
  formatDate,
  formatDuration,
  formatTime,
  sourceLabel,
} from '@/lib/mock-data';
import type { MeetingMinutes } from '@/lib/types';
import styles from './page.module.css';

type Phase = 'idle' | 'uploading' | 'transcribing' | 'summarizing' | 'done';
type Tab = 'summary' | 'transcript' | 'decisions' | 'actions';

const STEPS: { phase: Phase; label: string; pct: number }[] = [
  { phase: 'uploading', label: '録画ファイルを受領…', pct: 15 },
  { phase: 'uploading', label: 'オーディオを分離・前処理…', pct: 28 },
  { phase: 'transcribing', label: '日本語音声認識モデルで文字起こし…', pct: 52 },
  { phase: 'transcribing', label: '話者を識別・分離…', pct: 66 },
  { phase: 'summarizing', label: '要点を抽出・要約生成…', pct: 82 },
  { phase: 'summarizing', label: '決定事項・ToDoを構造化…', pct: 94 },
];

export default function DemoPage() {
  const [selectedId, setSelectedId] = useState<string>(MOCK_MEETINGS[0].id);
  const [phase, setPhase] = useState<Phase>('idle');
  const [stepIdx, setStepIdx] = useState(0);
  const [tab, setTab] = useState<Tab>('summary');
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const meeting = useMemo(
    () => findMockMeeting(selectedId) ?? MOCK_MEETINGS[0],
    [selectedId],
  );

  const clearAllTimers = () => {
    for (const t of timersRef.current) clearTimeout(t);
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearAllTimers();
  }, []);

  const run = () => {
    clearAllTimers();
    setPhase('uploading');
    setStepIdx(0);
    STEPS.forEach((step, i) => {
      timersRef.current.push(
        setTimeout(() => {
          setPhase(step.phase);
          setStepIdx(i);
        }, 500 * (i + 1)),
      );
    });
    timersRef.current.push(
      setTimeout(() => {
        setPhase('done');
        setTab('summary');
      }, 500 * (STEPS.length + 1)),
    );
  };

  const selectAndRun = (id: string) => {
    setSelectedId(id);
    clearAllTimers();
    setPhase('idle');
    setStepIdx(0);
    timersRef.current.push(setTimeout(() => run(), 50));
  };

  const isProcessing =
    phase === 'uploading' || phase === 'transcribing' || phase === 'summarizing';

  return (
    <>
      <Nav />
      <main className={styles.wrap}>
        <div className="container">
          <div className={styles.header}>
            <div className={styles.num}>demo / live</div>
            <h1 className={styles.title}>
              録画ファイルを
              <em>投げてみる</em>。
            </h1>
          </div>
          <p className={styles.lead}>
            下の領域をクリックするとサンプル会議（{MOCK_MEETINGS[0].title}）が仮投入され、文字起こし・要約・ToDo抽出までを30秒で体験できます。複数サンプルの切替も可能です。
          </p>

          {/* Upload area / processing / result */}
          {phase === 'idle' && (
            <button
              className={styles.uploadArea}
              onClick={run}
              aria-label="録画ファイルをアップロードしてデモを開始"
            >
              <div className={styles.uploadIcon}>
                <Upload size={48} strokeWidth={1.25} />
              </div>
              <div className={styles.uploadTitle}>
                録画ファイルをアップロード
              </div>
              <div className={styles.uploadSub}>
                mp4 / mp3 / クラウド録画URL
                <br />
                ここをクリックして、デモの会議ファイルを送信
              </div>
              <div className={styles.uploadServices}>
                <span className={styles.uploadService}>Zoom</span>
                <span className={styles.uploadService}>Microsoft Teams</span>
                <span className={styles.uploadService}>Google Meet</span>
                <span className={styles.uploadService}>
                  mp4 / mp3 アップロード
                </span>
              </div>
            </button>
          )}

          {isProcessing && (
            <div className={styles.processing}>
              <div className={styles.spinner} aria-hidden="true" />
              <div className={styles.processingMeta}>
                <div className={styles.processingTitle}>
                  AI が会議を読み取っています
                </div>
                <div className={styles.processingStep}>
                  {STEPS[stepIdx]?.label}
                </div>
                <div className={styles.progressBar}>
                  <div
                    className={styles.progressFill}
                    style={{ width: `${STEPS[stepIdx]?.pct ?? 0}%` }}
                  />
                </div>
              </div>
            </div>
          )}

          {phase === 'done' && (
            <ResultPanel meeting={meeting} tab={tab} setTab={setTab} onRerun={run} />
          )}

          {/* Sample switcher */}
          <section className={styles.switcher} aria-label="サンプル切替">
            <div className={styles.switcherHead}>
              <h2 className={styles.switcherTitle}>
                他のサンプル会議も試す（{MOCK_MEETINGS.length}件）
              </h2>
              <span className={styles.switcherSub}>
                経営会議・プロジェクト・営業・採用・品質レビュー
              </span>
            </div>
            <div className={styles.switcherGrid}>
              {MOCK_MEETINGS.map((m) => (
                <button
                  key={m.id}
                  className={`${styles.switcherBtn} ${
                    selectedId === m.id && phase === 'done'
                      ? styles.switcherBtnActive
                      : ''
                  }`}
                  onClick={() => selectAndRun(m.id)}
                  disabled={isProcessing}
                >
                  <span className={styles.switcherBtnName}>{m.title}</span>
                  <span className={styles.switcherBtnMeta}>
                    {formatDate(m.date)} · {formatDuration(m.durationMin)} ·{' '}
                    {sourceLabel(m.source).label}
                  </span>
                </button>
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}

function ResultPanel({
  meeting,
  tab,
  setTab,
  onRerun,
}: {
  meeting: MeetingMinutes;
  tab: Tab;
  setTab: (t: Tab) => void;
  onRerun: () => void;
}) {
  return (
    <article className={styles.result}>
      <header className={styles.resultHead}>
        <div>
          <div className={styles.resultTitle}>{meeting.title}</div>
          <div className={styles.resultSub}>
            {formatDate(meeting.date)} · {meeting.startTime} (
            {formatDuration(meeting.durationMin)}) ·{' '}
            {sourceLabel(meeting.source).label} · 参加者
            {meeting.participants.length}名
          </div>
        </div>
        <span className={styles.resultStatus}>
          <CheckCircle2 size={12} strokeWidth={2.5} />
          要約完了
        </span>
      </header>

      <nav className={styles.tabs} aria-label="議事録セクション">
        <button
          className={`${styles.tab} ${tab === 'summary' ? styles.tabActive : ''}`}
          onClick={() => setTab('summary')}
        >
          <FileText size={14} strokeWidth={1.75} />
          要約・目次
        </button>
        <button
          className={`${styles.tab} ${tab === 'decisions' ? styles.tabActive : ''}`}
          onClick={() => setTab('decisions')}
        >
          <Gavel size={14} strokeWidth={1.75} />
          決定事項
          <span className={styles.tabCount}>({meeting.decisions.length})</span>
        </button>
        <button
          className={`${styles.tab} ${tab === 'actions' ? styles.tabActive : ''}`}
          onClick={() => setTab('actions')}
        >
          <CheckSquare size={14} strokeWidth={1.75} />
          ToDo
          <span className={styles.tabCount}>({meeting.actions.length})</span>
        </button>
        <button
          className={`${styles.tab} ${tab === 'transcript' ? styles.tabActive : ''}`}
          onClick={() => setTab('transcript')}
        >
          <Mic size={14} strokeWidth={1.75} />
          発言録
          <span className={styles.tabCount}>({meeting.transcript.length})</span>
        </button>
      </nav>

      <div className={styles.tabBody}>
        {tab === 'summary' && (
          <>
            <p className={styles.summary}>{meeting.summary}</p>
            {meeting.outline.map((block) => (
              <div key={block.heading} className={styles.outlineBlock}>
                <div className={styles.outlineHeading}>{block.heading}</div>
                <div className={styles.outlinePoints}>
                  {block.points.map((p, i) => (
                    <div key={i} className={styles.outlinePoint}>
                      {p}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </>
        )}

        {tab === 'decisions' && (
          <div className={styles.decisionsList}>
            {meeting.decisions.map((d, i) => (
              <div key={i} className={styles.decisionItem}>
                <div className={styles.decisionIcon}>
                  <Gavel size={18} strokeWidth={1.5} />
                </div>
                <div className={styles.decisionText}>{d.text}</div>
                <div className={styles.decisionMeta}>
                  {d.decidedBy ? `決定 / ${d.decidedBy}` : '合意'}
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === 'actions' && (
          <div className={styles.actionsList}>
            {meeting.actions.map((a, i) => (
              <div key={i} className={styles.actionItem}>
                <div className={styles.actionIcon}>
                  <CheckSquare size={18} strokeWidth={1.5} />
                </div>
                <div className={styles.actionText}>{a.text}</div>
                <div className={styles.actionMeta}>
                  <span>{a.assignee}</span>
                  <br />
                  <span
                    className={
                      a.dueDate && a.dueDate < '2026-04-18'
                        ? styles.actionMetaLate
                        : styles.actionMetaDate
                    }
                  >
                    {a.dueDate ? `期限 ${formatDate(a.dueDate)}` : '期限なし'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === 'transcript' && (
          <div className={styles.transcriptList}>
            {meeting.transcript.map((t, i) => (
              <div key={i} className={styles.transcriptItem}>
                <div className={styles.transcriptTime}>
                  {formatTime(t.timeSec)}
                </div>
                <div className={styles.transcriptSpeaker}>
                  <Users
                    size={11}
                    strokeWidth={1.75}
                    style={{
                      display: 'inline',
                      marginRight: 4,
                      verticalAlign: '-1px',
                      color: 'var(--ink-4)',
                    }}
                  />
                  {t.speaker}
                </div>
                <div className={styles.transcriptText}>{t.text}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
