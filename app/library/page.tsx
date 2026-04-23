import Link from 'next/link';
import {
  CalendarDays,
  CheckSquare,
  Clock4,
  Gavel,
  Search,
  SlidersHorizontal,
  Users,
} from 'lucide-react';
import { Nav } from '@/components/Nav';
import { Footer } from '@/components/Footer';
import {
  MOCK_MEETINGS,
  formatDate,
  formatDuration,
  sourceLabel,
} from '@/lib/mock-data';
import styles from './page.module.css';

export const metadata = {
  title: '議事録庫 | meeting-minutes-ai',
};

export default function LibraryPage() {
  const total = MOCK_MEETINGS.length;

  return (
    <>
      <Nav />
      <main className={styles.wrap}>
        <div className="container">
          <div className={styles.header}>
            <div className={styles.headerLeft}>
              <div className={styles.num}>03 / library</div>
              <div>
                <h1 className={styles.title}>
                  <em>議事録庫</em>
                </h1>
                <div className={styles.sub}>
                  demo data · 2026.04.11 – 2026.04.18 · {total} meetings
                </div>
              </div>
            </div>
            <div className={styles.headerActions}>
              <div className={styles.search}>
                <Search size={14} strokeWidth={1.75} />
                <span>議事録を検索…</span>
              </div>
              <button className={styles.btn}>
                <SlidersHorizontal size={14} strokeWidth={1.75} />
                絞り込み
              </button>
            </div>
          </div>

          <section className={styles.grid}>
            {MOCK_MEETINGS.map((m) => {
              const src = sourceLabel(m.source);
              return (
                <Link
                  key={m.id}
                  href={`/library/${m.id}`}
                  className={styles.card}
                >
                  <div className={styles.cardHead}>
                    <div className={styles.cardTitle}>{m.title}</div>
                    <div className={styles.cardSource} title={src.label}>
                      {src.short}
                    </div>
                  </div>
                  <div className={styles.cardMeta}>
                    <span className={styles.cardMetaItem}>
                      <CalendarDays size={11} strokeWidth={1.75} />
                      {formatDate(m.date)}
                    </span>
                    <span className={styles.cardMetaItem}>
                      <Clock4 size={11} strokeWidth={1.75} />
                      {m.startTime} · {formatDuration(m.durationMin)}
                    </span>
                    <span className={styles.cardMetaItem}>
                      <Users size={11} strokeWidth={1.75} />
                      {m.participants.length}名
                    </span>
                  </div>
                  <p className={styles.cardSummary}>{m.summary}</p>
                  <div className={styles.cardFoot}>
                    <div className={styles.cardStat}>
                      <Gavel
                        size={14}
                        strokeWidth={1.75}
                        style={{ color: 'var(--vermilion)' }}
                      />
                      <span className={styles.cardStatNum}>
                        {m.decisions.length}
                      </span>
                      <span className={styles.cardStatLabel}>決定</span>
                    </div>
                    <div className={styles.cardStat}>
                      <CheckSquare
                        size={14}
                        strokeWidth={1.75}
                        style={{ color: 'var(--teal)' }}
                      />
                      <span className={styles.cardStatNum}>
                        {m.actions.length}
                      </span>
                      <span className={styles.cardStatLabel}>ToDo</span>
                    </div>
                  </div>
                  {m.tags.length > 0 && (
                    <div className={styles.tagRow}>
                      {m.tags.map((t) => (
                        <span key={t} className={styles.tag}>
                          #{t}
                        </span>
                      ))}
                    </div>
                  )}
                </Link>
              );
            })}
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
