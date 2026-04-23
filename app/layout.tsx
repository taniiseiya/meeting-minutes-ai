import type { Metadata } from 'next';
import { Noto_Sans_JP, Noto_Serif_JP, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';

const notoSans = Noto_Sans_JP({
  variable: '--font-sans',
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  display: 'swap',
});

const notoSerif = Noto_Serif_JP({
  variable: '--font-serif',
  subsets: ['latin'],
  weight: ['400', '600', '900'],
  display: 'swap',
});

const plexMono = IBM_Plex_Mono({
  variable: '--font-mono',
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'meeting-minutes-ai | 会議を、要点だけ残す。',
  description:
    'Zoom・Teams・Google Meet の会議録画をアップロードするだけで、AIが文字起こし・要約・決定事項・ToDoを自動生成。BLUETRUCK AI の北陸中小企業向けAIプロダクト。',
  openGraph: {
    title: 'meeting-minutes-ai',
    description: '会議を、要点だけ残す。',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="ja"
      className={`${notoSans.variable} ${notoSerif.variable} ${plexMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
