import Link from 'next/link';
import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.inner}>
          <div className={styles.brand}>
            <div className={styles.brandName}>
              <span className={styles.brandMark} aria-hidden="true" />
              <span>meeting-minutes-ai</span>
            </div>
            <p className={styles.brandDesc}>
              Zoom・Teams・Google Meet
              の会議録画をアップするだけで、AIが文字起こし・要約・決定事項・ToDoを自動生成。
              BLUETRUCK AI が提供する北陸中小企業向けAIプロダクトの第2弾。
            </p>
          </div>

          <div>
            <div className={styles.colTitle}>プロダクト</div>
            <ul className={styles.list}>
              <li>
                <Link href="/">概要</Link>
              </li>
              <li>
                <Link href="/demo">デモ体験</Link>
              </li>
              <li>
                <Link href="/library">議事録庫</Link>
              </li>
            </ul>
          </div>

          <div>
            <div className={styles.colTitle}>リンク</div>
            <ul className={styles.list}>
              <li>
                <a
                  href="https://github.com/taniiseiya/meeting-minutes-ai"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </a>
              </li>
              <li>
                <span>お問い合わせ: BLUETRUCK AI</span>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <div>© 2026 BLUETRUCK AI / meeting-minutes-ai</div>
          <div className={styles.bottomMeta}>
            <span>demo build</span>
            <span>·</span>
            <span>v0.1.0</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
