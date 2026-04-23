import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  CalendarDays,
  CheckSquare,
  Clock4,
  Download,
  FileDown,
  Gavel,
  Mic,
  Users,
  Video,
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
import styles from './page.module.css';

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return MOCK_MEETINGS.map((m) => ({ id: m.id }));
}

export async function generateMetadata({ params }: PageProps) {
  const { id } = await params;
  const meeting = findMockMeeting(id);
  return {
    title: meeting ? `${meeting.title} | meeting-minutes-ai` : '議事録',
  };
}

export default async function MeetingDetailPage({ params }: PageProps) {
  const { id } = await params;
  const meeting = findMockMeeting(id);
  if (!meeting) notFound();

  const src = sourceLabel(meeting.source);
  const today = '2026-04-18';
  const isLate = (d: string | null) => !!d && d < today;

  return (
    <>
      <Nav />
      <main className={styles.wrap}>
        <div className="container">
          <Link href="/library" className={styles.back}>
            <ArrowLeft size={14} strokeWidth={1.75} />
            議事録庫に戻る
          </Link>

          <header className={styles.head}>
            <div>
              <h1 className={styles.title}>{meeting.title}</h1>
              <div className={styles.meta}>
                <span className={styles.metaItem}>
                  <CalendarDays size={13} strokeWidth={1.75} />
                  {formatDate(meeting.date)}
                </span>
                <span className={styles.metaItem}>
                  <Clock4 size={13} strokeWidth={1.75} />
                  {meeting.startTime} — {formatDuration(meeting.durationMin)}
                </span>
                <span className={styles.metaItem}>
                  <Video size={13} strokeWidth={1.75} />
                  {src.label}
                </span>
                <span className={styles.metaItem}>
                  <Users size={13} strokeWidth={1.75} />
                  {meeting.participants.length}名
                </span>
              </div>
            </div>
            <div className={styles.headActions}>
              <button className={styles.btn}>
                <FileDown size={13} strokeWidth={1.75} />
                Markdown
              </button>
              <button className={styles.btn}>
                <Download size={13} strokeWidth={1.75} />
                PDF
              </button>
              <button className={styles.btnPrimary}>
                <CheckSquare size={13} strokeWidth={1.75} />
                Slackに共有
              </button>
            </div>
          </header>

          <div className={styles.layout}>
            <div className={styles.main}>
              {/* 要約 */}
              <section className={styles.section}>
                <div className={styles.sectionHead}>
                  <span className={styles.sectionNum}>01</span>
                  <h2 className={styles.sectionTitle}>要約</h2>
                </div>
                <p className={styles.summary}>{meeting.summary}</p>
              </section>

              {/* 目次・要点 */}
              <section className={styles.section}>
                <div className={styles.sectionHead}>
                  <span className={styles.sectionNum}>02</span>
                  <h2 className={styles.sectionTitle}>目次・要点</h2>
                </div>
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
              </section>

              {/* 決定事項 */}
              <section className={styles.section}>
                <div className={styles.sectionHead}>
                  <span className={styles.sectionNum}>03</span>
                  <h2 className={styles.sectionTitle}>決定事項</h2>
                  <span className={styles.sectionCount}>
                    {meeting.decisions.length} items
                  </span>
                </div>
                <div className={styles.decisionList}>
                  {meeting.decisions.map((d, i) => (
                    <div key={i} className={styles.decisionItem}>
                      <div className={styles.itemIcon}>
                        <Gavel size={16} strokeWidth={1.5} />
                      </div>
                      <div>{d.text}</div>
                      <div className={styles.itemMeta}>
                        {d.decidedBy ? d.decidedBy : '合意'}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* ToDo */}
              <section className={styles.section}>
                <div className={styles.sectionHead}>
                  <span className={styles.sectionNum}>04</span>
                  <h2 className={styles.sectionTitle}>ToDo</h2>
                  <span className={styles.sectionCount}>
                    {meeting.actions.length} items
                  </span>
                </div>
                <div className={styles.actionList}>
                  {meeting.actions.map((a, i) => (
                    <div key={i} className={styles.actionItem}>
                      <div
                        className={styles.itemIcon}
                        style={{ color: 'var(--teal-2)' }}
                      >
                        <CheckSquare size={16} strokeWidth={1.5} />
                      </div>
                      <div>
                        {a.text}
                        <div
                          style={{
                            fontSize: '0.78rem',
                            color: 'var(--ink-4)',
                            marginTop: 2,
                            fontFamily: 'var(--font-mono-stack)',
                          }}
                        >
                          担当: {a.assignee}
                        </div>
                      </div>
                      <div
                        className={`${styles.itemMeta} ${
                          isLate(a.dueDate)
                            ? styles.itemMetaLate
                            : styles.itemMetaDate
                        }`}
                      >
                        {a.dueDate ? formatDate(a.dueDate) : '期限なし'}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* 発言録 */}
              <section className={styles.section}>
                <div className={styles.sectionHead}>
                  <span className={styles.sectionNum}>05</span>
                  <h2 className={styles.sectionTitle}>発言録</h2>
                  <span className={styles.sectionCount}>
                    {meeting.transcript.length} lines
                  </span>
                </div>
                <div className={styles.transcript}>
                  {meeting.transcript.map((t, i) => (
                    <div key={i} className={styles.transcriptItem}>
                      <div className={styles.transcriptTime}>
                        {formatTime(t.timeSec)}
                      </div>
                      <div className={styles.transcriptSpeaker}>
                        <Mic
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
              </section>
            </div>

            <aside className={styles.side} aria-label="会議サマリー">
              <div className={styles.sideCard}>
                <div className={styles.sideTitle}>参加者</div>
                <div className={styles.participants}>
                  {meeting.participants.map((p) => (
                    <div key={p.name} className={styles.participant}>
                      <div className={styles.avatar}>{p.initial}</div>
                      <div className={styles.participantInfo}>
                        <div className={styles.participantName}>{p.name}</div>
                        <div className={styles.participantRole}>{p.role}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className={styles.sideCard}>
                <div className={styles.sideTitle}>集計</div>
                <div className={styles.sideStats}>
                  <div className={styles.sideStat}>
                    <div className={styles.sideStatNum}>
                      {meeting.decisions.length}
                    </div>
                    <div className={styles.sideStatLabel}>決定</div>
                  </div>
                  <div className={styles.sideStat}>
                    <div className={styles.sideStatNum}>
                      {meeting.actions.length}
                    </div>
                    <div className={styles.sideStatLabel}>ToDo</div>
                  </div>
                  <div className={styles.sideStat}>
                    <div className={styles.sideStatNum}>
                      {meeting.transcript.length}
                    </div>
                    <div className={styles.sideStatLabel}>発言</div>
                  </div>
                  <div className={styles.sideStat}>
                    <div className={styles.sideStatNum}>
                      {meeting.durationMin}
                    </div>
                    <div className={styles.sideStatLabel}>分</div>
                  </div>
                </div>
              </div>

              {meeting.tags.length > 0 && (
                <div className={styles.sideCard}>
                  <div className={styles.sideTitle}>タグ</div>
                  <div className={styles.tagList}>
                    {meeting.tags.map((t) => (
                      <span key={t} className={styles.tag}>
                        #{t}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </aside>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
