import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckSquare,
  ChevronRight,
  Clock4,
  FileText,
  ListChecks,
  Mic,
  Sparkles,
  Users,
  Video,
} from 'lucide-react';
import { Nav } from '@/components/Nav';
import { Footer } from '@/components/Footer';
import styles from './page.module.css';

export default function LandingPage() {
  return (
    <>
      <Nav />
      <main>
        {/* Hero */}
        <section className={`${styles.hero} paper-bg`}>
          <div className="container">
            <div className={styles.heroGrid}>
              <div>
                <div className={styles.heroEyebrow}>
                  <span className={styles.eyebrowDot} />
                  <span>bluetruck ai / product no.02</span>
                  <span className={styles.eyebrowDivider} />
                  <span>会議議事録AI</span>
                </div>
                <h1 className={styles.heroTitle}>
                  会議を、
                  <br />
                  <em>要点だけ</em>残す。
                </h1>
                <p className={styles.heroLead}>
                  Zoom・Teams・Google Meet
                  の録画ファイルをアップするだけで、AIが文字起こし・要約・決定事項・ToDoを自動生成。
                  50分の会議が、30秒で読める議事録に。
                </p>
                <div className={styles.heroActions}>
                  <Link className={styles.btnPrimary} href="/demo">
                    デモを体験する
                    <ArrowRight size={16} strokeWidth={1.75} />
                  </Link>
                  <Link className={styles.btnGhost} href="/library">
                    議事録庫を見る
                    <ChevronRight size={16} strokeWidth={1.75} />
                  </Link>
                </div>
              </div>

              <div className={styles.heroVisual}>
                <article className={styles.minutesCard} aria-hidden="true">
                  <header className={styles.minutesHead}>
                    <div>
                      <div className={styles.minutesTitle}>
                        2026年4月度
                        <br />
                        定例経営会議
                      </div>
                    </div>
                    <div className={styles.minutesMeta}>
                      2026.04.18
                      <br />
                      10:00—10:52
                    </div>
                  </header>

                  <div className={styles.minutesSection}>
                    <div className={styles.minutesSectionLabel}>要約</div>
                    <p className={styles.minutesText}>
                      3月度実績、4月営業計画、能登支店改装、採用活動の4議題。予算超過180万円を承認、展示会出展を正式決定。
                    </p>
                  </div>

                  <div className={styles.minutesSection}>
                    <div className={styles.minutesSectionLabel}>決定事項</div>
                    <ul className={styles.minutesList}>
                      <li className={styles.minutesListItem}>
                        能登支店改装の予算超過+180万円を承認
                      </li>
                      <li className={styles.minutesListItem}>
                        金沢産業展示会に正式出展
                      </li>
                    </ul>
                  </div>

                  <div className={styles.minutesSection}>
                    <div className={styles.minutesSectionLabel}>ToDo</div>
                    <ul className={styles.minutesList}>
                      <li className={styles.minutesListItem}>
                        展示会内容の確定 · 森本 · 04.25
                      </li>
                      <li className={styles.minutesListItem}>
                        発注先確定 · 山岸 · 04.30
                      </li>
                    </ul>
                  </div>

                  <div className={styles.stamp}>要 約 済</div>
                </article>
              </div>
            </div>
          </div>
        </section>

        {/* KPI */}
        <section className={styles.kpiStrip}>
          <div className="container">
            <div className={styles.kpiGrid}>
              <div className={styles.kpi}>
                <div className={styles.kpiNumber}>
                  30<em>秒</em>
                </div>
                <div className={styles.kpiLabel}>読める要約の所要時間</div>
              </div>
              <div className={styles.kpi}>
                <div className={styles.kpiNumber}>
                  12<em>時間</em>
                </div>
                <div className={styles.kpiLabel}>月20会議で削減される記録工数</div>
              </div>
              <div className={styles.kpi}>
                <div className={styles.kpiNumber}>
                  4<em>種</em>
                </div>
                <div className={styles.kpiLabel}>要約・決定・ToDo・話者別</div>
              </div>
              <div className={styles.kpi}>
                <div className={styles.kpiNumber}>
                  3<em>通り</em>
                </div>
                <div className={styles.kpiLabel}>Zoom / Teams / Meet 対応</div>
              </div>
            </div>
          </div>
        </section>

        {/* Problem / Solution */}
        <section className={styles.sec}>
          <div className="container">
            <div className={styles.secHead}>
              <div className={styles.secNum}>01 / problem</div>
              <h2 className={styles.secTitle}>
                会議の議事録係、
                <em>誰も立候補しない</em>のでは？
              </h2>
            </div>

            <div className={styles.compare}>
              <div className={`${styles.compareCol} ${styles.compareBefore}`}>
                <div className={styles.compareLabel}>before</div>
                <h3 className={styles.compareTitle}>
                  従来の議事録作業
                  <br />
                  1会議あたり 30〜60分の後処理。
                </h3>
                <ul className={styles.compareList}>
                  <li className={styles.compareItem}>
                    <ChevronRight size={16} strokeWidth={1.75} />
                    録画を聞き直しながら書き起こし
                  </li>
                  <li className={styles.compareItem}>
                    <ChevronRight size={16} strokeWidth={1.75} />
                    決定事項・ToDoを手動で抜き出す
                  </li>
                  <li className={styles.compareItem}>
                    <ChevronRight size={16} strokeWidth={1.75} />
                    担当者を割り振って Slack/メール で周知
                  </li>
                  <li className={styles.compareItem}>
                    <ChevronRight size={16} strokeWidth={1.75} />
                    ファイルが散在、後から参照しづらい
                  </li>
                </ul>
              </div>

              <div className={styles.compareArrow} aria-hidden="true">
                <ArrowRight size={28} strokeWidth={1.5} />
              </div>

              <div className={`${styles.compareCol} ${styles.compareAfter}`}>
                <div className={styles.compareLabel}>after</div>
                <h3 className={styles.compareTitle}>
                  meeting-minutes-ai 導入後
                  <br />
                  アップするだけ、残りはAIが。
                </h3>
                <ul className={styles.compareList}>
                  <li className={styles.compareItem}>
                    <Check size={16} strokeWidth={2} />
                    録画ファイルをドラッグ＆ドロップ
                  </li>
                  <li className={styles.compareItem}>
                    <Check size={16} strokeWidth={2} />
                    文字起こし・要約・決定事項・ToDoを自動生成
                  </li>
                  <li className={styles.compareItem}>
                    <Check size={16} strokeWidth={2} />
                    話者別発言タイムラインで誰が何を言ったか一目
                  </li>
                  <li className={styles.compareItem}>
                    <Check size={16} strokeWidth={2} />
                    検索可能な議事録庫に自動で蓄積
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className={styles.sec}>
          <div className="container">
            <div className={styles.secHead}>
              <div className={styles.secNum}>02 / features</div>
              <h2 className={styles.secTitle}>
                <em>要点・決定・ToDo</em>を、
                AIが構造化して記録します。
              </h2>
            </div>

            <div className={styles.features}>
              <Feat
                num="01"
                icon={<Video size={22} strokeWidth={1.5} />}
                title="Zoom・Teams・Meet 録画に対応"
                body="主要3プラットフォームに加え、mp4/mp3の直接アップロードも可能。会議ツールを選びません。"
              />
              <Feat
                num="02"
                icon={<Mic size={22} strokeWidth={1.5} />}
                title="高精度な日本語文字起こし"
                body="専門用語・固有名詞・方言にも強い日本語特化モデル。タイムスタンプ付き全文を保存。"
              />
              <Feat
                num="03"
                icon={<Users size={22} strokeWidth={1.5} />}
                title="話者分離でタイムライン化"
                body="誰がいつ何を言ったかを自動で識別。議事の流れを後から追いやすい形で保存します。"
              />
              <Feat
                num="04"
                icon={<Sparkles size={22} strokeWidth={1.5} />}
                title="要約・構造化"
                body="50分の会議を3センテンスの要約＋目次＋要点リストに。冒頭30秒で会議の全体像がつかめます。"
              />
              <Feat
                num="05"
                icon={<CheckSquare size={22} strokeWidth={1.5} />}
                title="決定事項・ToDo 自動抽出"
                body="発言から決定事項と担当者付きToDoを抽出。誰がいつまでに何をやるかが明確に。"
              />
              <Feat
                num="06"
                icon={<ListChecks size={22} strokeWidth={1.5} />}
                title="議事録庫で検索・再利用"
                body="日付・会議名・参加者・タグで全文検索。半年前の決定事項も一発で引き出せます。"
              />
            </div>
          </div>
        </section>

        {/* Flow */}
        <section className={styles.sec}>
          <div className="container">
            <div className={styles.secHead}>
              <div className={styles.secNum}>03 / how it works</div>
              <h2 className={styles.secTitle}>
                会議が終わったら、
                <em>ファイルを1つ投げるだけ</em>。
              </h2>
            </div>
            <div className={styles.flow}>
              <FlowStep
                n={1}
                title="録画をアップロード"
                body="Zoom/Teams/Meet のクラウド録画URLを貼るか、ローカルのmp4/mp3をドラッグ＆ドロップ。"
                meta="user action · 10 sec"
              />
              <FlowStep
                n={2}
                title="AIが文字起こし→構造化"
                body="日本語特化モデルで文字起こし、話者を分離、要約・決定事項・ToDoを抽出。"
                meta="ai processing · 30–90 sec"
              />
              <FlowStep
                n={3}
                title="議事録庫に保存・共有"
                body="自動で議事録庫に保存。参加者にSlack/メールで通知、Notionにもエクスポート可能。"
                meta="system action · 5 sec"
              />
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className={styles.cta}>
          <div className="container">
            <div className={styles.ctaInner}>
              <div>
                <h2 className={styles.ctaTitle}>
                  会議の記録を、
                  <br />
                  <em>チームの資産に</em>。
                </h2>
                <p className={styles.ctaBody}>
                  本サイトはデモ版です。実際のAPI連携（録画サービス・文字起こしモデル・Slack/Notion連携）の導入相談は
                  BLUETRUCK AI まで。
                </p>
              </div>
              <div className={styles.ctaActions}>
                <Link href="/demo" className={styles.ctaBtn}>
                  <span>デモを試してみる</span>
                  <ArrowRight size={18} strokeWidth={1.75} />
                </Link>
                <a
                  href="https://github.com/taniiseiya/meeting-minutes-ai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${styles.ctaBtn} ${styles.ctaBtnGhost}`}
                >
                  <span>GitHubでコードを見る</span>
                  <ArrowUpRight size={18} strokeWidth={1.75} />
                </a>
              </div>
            </div>
          </div>
          <div className={styles.ctaDeco} aria-hidden="true">
            MINUTES
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

interface FeatProps {
  num: string;
  icon: React.ReactNode;
  title: string;
  body: string;
}

function Feat({ num, icon, title, body }: FeatProps) {
  return (
    <article className={styles.feat}>
      <span className={styles.featNum}>{num}</span>
      <div className={styles.featIcon}>{icon}</div>
      <h3 className={styles.featTitle}>{title}</h3>
      <p className={styles.featBody}>{body}</p>
    </article>
  );
}

interface FlowStepProps {
  n: number;
  title: string;
  body: string;
  meta: string;
}

function FlowStep({ n, title, body, meta }: FlowStepProps) {
  return (
    <article className={styles.flowStep}>
      <div className={styles.flowNum}>{String(n).padStart(2, '0')}</div>
      <h3 className={styles.flowTitle}>{title}</h3>
      <p className={styles.flowBody}>{body}</p>
      <div className={styles.flowMeta}>
        <Clock4
          size={11}
          strokeWidth={1.75}
          style={{
            display: 'inline-block',
            verticalAlign: 'middle',
            marginRight: 6,
          }}
        />
        {meta}
      </div>
    </article>
  );
}
