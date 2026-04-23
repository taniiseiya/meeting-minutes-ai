import type { MeetingMinutes } from './types';

/**
 * 北陸中小企業を想定した架空の会議議事録モック。
 * すべてデモ用のダミーデータ。人名・会社名はフィクション。
 */
export const MOCK_MEETINGS: MeetingMinutes[] = [
  {
    id: 'mtg-001',
    title: '2026年4月度 定例経営会議',
    date: '2026-04-18',
    startTime: '10:00',
    durationMin: 52,
    source: 'zoom',
    participants: [
      { name: '中村 誠一', role: '代表取締役', initial: '中' },
      { name: '藤田 洋子', role: '管理本部長', initial: '藤' },
      { name: '山岸 俊介', role: '工務部長', initial: '山' },
      { name: '森本 亮', role: '営業部長', initial: '森' },
    ],
    summary:
      '2026年3月度実績の報告、4月の営業計画、石川能登支店の改装案件進捗、採用活動の現況を議論。定例的な承認事項3件に加え、石川能登支店の改装予算を追加承認。次回の経営会議で採用計画の再提案を行うことを決定。',
    outline: [
      {
        heading: '1. 3月度実績報告',
        points: [
          '売上高 1.38億円、前年同月比 +8.4%',
          '建設部門の受注額が好調、一方で製造部門は材料費高騰の影響',
          '営業利益は計画比 +3.2%',
        ],
      },
      {
        heading: '2. 4月営業計画',
        points: [
          '能登・加賀エリアを重点化（森本部長）',
          '既存顧客への追加提案を週次で回す',
          '展示会出展を5月第2週に決定',
        ],
      },
      {
        heading: '3. 能登支店改装案件',
        points: [
          '設計は3案のうちB案で確定',
          '予算超過分（+180万円）の追加承認',
          '工期は6月末を目処に',
        ],
      },
      {
        heading: '4. 採用活動の現況',
        points: [
          '求人媒体3社での応募は現時点で18名',
          '地方向けの特別手当を検討（次回再提案）',
        ],
      },
    ],
    decisions: [
      { text: '能登支店改装の予算超過 +180万円を承認', decidedBy: '中村 誠一' },
      {
        text: '5月第2週の金沢産業展示会に出展を正式決定',
        decidedBy: '中村 誠一',
      },
      { text: '採用計画は4月末までに管理本部で再提案', decidedBy: '藤田 洋子' },
    ],
    actions: [
      {
        text: '展示会の出展内容・デザイン案を確定',
        assignee: '森本 亮',
        dueDate: '2026-04-25',
      },
      {
        text: '能登支店改装の発注先確定・契約書案作成',
        assignee: '山岸 俊介',
        dueDate: '2026-04-30',
      },
      {
        text: '採用計画の再提案ドラフト作成',
        assignee: '藤田 洋子',
        dueDate: '2026-04-28',
      },
      {
        text: '次回経営会議（5月度）のアジェンダ案準備',
        assignee: '藤田 洋子',
        dueDate: '2026-05-08',
      },
    ],
    transcript: [
      {
        speaker: '中村 誠一',
        timeSec: 0,
        text: 'それでは、2026年4月度の定例経営会議を始めます。よろしくお願いします。',
      },
      {
        speaker: '藤田 洋子',
        timeSec: 18,
        text: 'よろしくお願いします。まずは3月度の実績から報告します。',
      },
      {
        speaker: '藤田 洋子',
        timeSec: 32,
        text: '3月度の売上高は1.38億円、前年同月比で+8.4%となりました。営業利益も計画比プラス3.2%です。',
      },
      {
        speaker: '山岸 俊介',
        timeSec: 78,
        text: '建設部門は好調でしたが、製造側は材料費高騰の影響が残っています。',
      },
      {
        speaker: '中村 誠一',
        timeSec: 112,
        text: '製造の粗利率はどうなっていますか。',
      },
      {
        speaker: '山岸 俊介',
        timeSec: 126,
        text: '前月比マイナス1.4ポイントです。ただ、4月から一部値上げを取引先に打診しています。',
      },
      {
        speaker: '森本 亮',
        timeSec: 178,
        text: '営業の方から4月計画をご報告します。能登と加賀を重点化します。',
      },
      {
        speaker: '森本 亮',
        timeSec: 224,
        text: '既存顧客への追加提案を週次で回し、同時に5月第2週の金沢産業展示会への出展を準備しています。',
      },
      {
        speaker: '中村 誠一',
        timeSec: 286,
        text: '展示会は、正式に出展で進めてください。',
      },
      {
        speaker: '山岸 俊介',
        timeSec: 342,
        text: '能登支店改装の件ですが、B案で確定したいと思います。予算が180万円超過します。',
      },
      {
        speaker: '中村 誠一',
        timeSec: 388,
        text: '承認します。工期は6月末でしたね。契約書案の準備をお願いします。',
      },
      {
        speaker: '藤田 洋子',
        timeSec: 456,
        text: '最後に採用活動の現況です。求人媒体3社で応募は18名、採用は3名決まっていますが目標には届いていません。',
      },
      {
        speaker: '藤田 洋子',
        timeSec: 512,
        text: '地方向けの特別手当を検討していますが、次回の経営会議で再提案させてください。',
      },
      {
        speaker: '中村 誠一',
        timeSec: 558,
        text: 'わかりました。4月末までにドラフトをお願いします。',
      },
    ],
    status: 'completed',
    tags: ['定例', '経営会議', '予算承認'],
  },
  {
    id: 'mtg-002',
    title: '能登支店改装プロジェクト キックオフ',
    date: '2026-04-17',
    startTime: '14:00',
    durationMin: 38,
    source: 'teams',
    participants: [
      { name: '山岸 俊介', role: '工務部長', initial: '山' },
      { name: '島田 和歌', role: '設計担当', initial: '島' },
      { name: '北川 徹', role: '施工管理', initial: '北' },
    ],
    summary:
      '能登支店改装案件のキックオフ。設計案B（外装を現行の瓦屋根風に統一、内装は共用部拡張）で確定、スケジュールを週次で管理することで合意。建材は金沢建材工業に一次見積依頼。',
    outline: [
      {
        heading: '設計の方向性',
        points: [
          'B案で確定（瓦屋根風外装＋共用部拡張）',
          '能登の景観条例に準拠する意匠',
        ],
      },
      {
        heading: '工程管理',
        points: [
          '週次で進捗会議を設定',
          '工期は6月末、遅延時は月曜朝のMTGで共有',
        ],
      },
      {
        heading: '発注',
        points: ['金沢建材工業に建材の一次見積依頼', '電気工事は再見積'],
      },
    ],
    decisions: [
      { text: '設計B案で正式確定', decidedBy: '山岸 俊介' },
      { text: '週次進捗会議を月曜9時に固定' },
    ],
    actions: [
      {
        text: '金沢建材工業に見積依頼',
        assignee: '島田 和歌',
        dueDate: '2026-04-22',
      },
      {
        text: '施工スケジュール詳細を作成',
        assignee: '北川 徹',
        dueDate: '2026-04-24',
      },
    ],
    transcript: [
      {
        speaker: '山岸 俊介',
        timeSec: 0,
        text: '能登支店改装のキックオフを始めます。まず設計のご説明をお願いします。',
      },
      {
        speaker: '島田 和歌',
        timeSec: 14,
        text: 'B案で進めます。外装は現行の瓦屋根の意匠に合わせ、内装は共用部を拡張します。',
      },
      {
        speaker: '北川 徹',
        timeSec: 96,
        text: '施工スケジュールは今週中に詳細を作ります。週次の進捗会議を月曜9時で固定しましょう。',
      },
    ],
    status: 'completed',
    tags: ['プロジェクト', '能登', 'キックオフ'],
  },
  {
    id: 'mtg-003',
    title: '富山製薬 新規取引 初回ミーティング',
    date: '2026-04-16',
    startTime: '11:30',
    durationMin: 46,
    source: 'meet',
    participants: [
      { name: '森本 亮', role: '営業部長', initial: '森' },
      { name: '富山製薬 / 長谷川 様', role: '購買部', initial: '長' },
      { name: '富山製薬 / 久保田 様', role: '品質管理部', initial: '久' },
    ],
    summary:
      '富山製薬様との新規取引可能性について初回打合せ。原薬分析の受託業務について、初年度は2ラインで進める方針に合意。NDA草案を4月中に締結、トライアル発注を5月連休明けを目処に。',
    outline: [
      {
        heading: '業務スコープ',
        points: [
          '原薬分析の受託（初年度は2ライン）',
          '品質管理レポートの月次提出',
        ],
      },
      {
        heading: '契約・納期',
        points: [
          'NDA草案は4月中に締結',
          '初回トライアル発注は5月連休明けを想定',
        ],
      },
    ],
    decisions: [
      { text: '初年度は2ライン体制で受託を開始' },
      { text: 'NDA草案を4月中に締結' },
    ],
    actions: [
      {
        text: 'NDA草案を長谷川様へ送付',
        assignee: '森本 亮',
        dueDate: '2026-04-22',
      },
      {
        text: 'トライアル発注の条件表を作成',
        assignee: '森本 亮',
        dueDate: '2026-04-30',
      },
    ],
    transcript: [
      {
        speaker: '森本 亮',
        timeSec: 0,
        text: '本日はお時間いただきありがとうございます。',
      },
      {
        speaker: '富山製薬 / 長谷川 様',
        timeSec: 12,
        text: 'こちらこそ。まず業務スコープのすり合わせからお願いします。',
      },
    ],
    status: 'completed',
    tags: ['新規取引', '製薬', '富山'],
  },
  {
    id: 'mtg-004',
    title: '採用チーム 進捗共有',
    date: '2026-04-15',
    startTime: '09:30',
    durationMin: 28,
    source: 'zoom',
    participants: [
      { name: '藤田 洋子', role: '管理本部長', initial: '藤' },
      { name: '東 真由美', role: '採用担当', initial: '東' },
    ],
    summary:
      '4月の採用進捗確認。応募は18名、一次選考通過9名、最終内定3名。媒体別ではIndeedが最多。地方向けの特別手当の草案を4月末までに作成することで合意。',
    outline: [
      {
        heading: '媒体別応募数',
        points: ['Indeed: 11名', 'リクナビ: 4名', '自社サイト: 3名'],
      },
      {
        heading: '選考ステータス',
        points: ['一次通過 9名 / 最終内定 3名', '辞退は4名'],
      },
    ],
    decisions: [{ text: '地方向け特別手当を検討、4月末までに草案' }],
    actions: [
      {
        text: '特別手当の試算・他社事例調査',
        assignee: '東 真由美',
        dueDate: '2026-04-25',
      },
      {
        text: '辞退者のアンケート回収',
        assignee: '東 真由美',
        dueDate: '2026-04-20',
      },
    ],
    transcript: [
      {
        speaker: '藤田 洋子',
        timeSec: 0,
        text: '4月の採用進捗を共有します。',
      },
      {
        speaker: '東 真由美',
        timeSec: 8,
        text: 'Indeed経由が最も多く、11名です。一次通過は9名でした。',
      },
    ],
    status: 'completed',
    tags: ['採用', '進捗'],
  },
  {
    id: 'mtg-005',
    title: '金沢産業展示会 出展準備',
    date: '2026-04-14',
    startTime: '15:00',
    durationMin: 41,
    source: 'upload',
    participants: [
      { name: '森本 亮', role: '営業部長', initial: '森' },
      { name: '西村 綾', role: 'マーケ担当', initial: '西' },
      { name: '島田 和歌', role: '設計担当', initial: '島' },
    ],
    summary:
      '5月第2週の金沢産業展示会出展の準備。ブース設計、配布資料、デモ機材の3領域で4月中に準備を完了させる方針。展示コンセプトは「北陸発の経理DX」に決定。',
    outline: [
      {
        heading: 'ブース設計',
        points: [
          '間口3間×奥行1間',
          'デモPCを2台常設、来場者に体験可能なフロー',
        ],
      },
      {
        heading: '配布物',
        points: ['A4 8Pのパンフレット', '導入事例カード 3種'],
      },
      {
        heading: 'デモ機材',
        points: ['ノートPC 2台、モニター 1台', 'ネットワーク手配は別途'],
      },
    ],
    decisions: [
      { text: '展示コンセプトは「北陸発の経理DX」で確定' },
    ],
    actions: [
      {
        text: 'ブース平面図を確定',
        assignee: '島田 和歌',
        dueDate: '2026-04-22',
      },
      {
        text: 'パンフレット最終稿',
        assignee: '西村 綾',
        dueDate: '2026-04-28',
      },
      {
        text: 'デモ機材の手配・動作確認',
        assignee: '森本 亮',
        dueDate: '2026-05-06',
      },
    ],
    transcript: [
      { speaker: '森本 亮', timeSec: 0, text: '展示会の準備会議、始めます。' },
      {
        speaker: '西村 綾',
        timeSec: 10,
        text: '配布物は A4 8P のパンフレットと、導入事例カード3種でどうでしょう。',
      },
    ],
    status: 'completed',
    tags: ['展示会', 'マーケ'],
  },
  {
    id: 'mtg-006',
    title: '月次 品質改善レビュー',
    date: '2026-04-11',
    startTime: '13:00',
    durationMin: 33,
    source: 'teams',
    participants: [
      { name: '山岸 俊介', role: '工務部長', initial: '山' },
      { name: '北川 徹', role: '施工管理', initial: '北' },
      { name: '大島 葵', role: '品質保証', initial: '大' },
    ],
    summary:
      '3月度の品質インシデントは軽微3件、中度1件。中度1件については発注ルートを変更することで合意。月次の品質レビューは継続し、データを累積管理する。',
    outline: [
      {
        heading: '3月度インシデント',
        points: ['軽微 3件（図面相違の指摘）', '中度 1件（材料規格違い）'],
      },
    ],
    decisions: [{ text: '材料発注ルートを変更、金沢建材工業へ一元化' }],
    actions: [
      {
        text: '発注ルート変更の通知を各現場に',
        assignee: '北川 徹',
        dueDate: '2026-04-18',
      },
    ],
    transcript: [
      {
        speaker: '大島 葵',
        timeSec: 0,
        text: '3月の品質インシデントは軽微3件、中度1件でした。',
      },
    ],
    status: 'completed',
    tags: ['品質', '月次'],
  },
];

export function findMockMeeting(id: string): MeetingMinutes | undefined {
  return MOCK_MEETINGS.find((m) => m.id === id);
}

export function formatDuration(min: number): string {
  const h = Math.floor(min / 60);
  const m = min % 60;
  if (h === 0) return `${m}分`;
  return `${h}時間${m}分`;
}

export function formatTime(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function formatDate(s: string): string {
  return s.replace(/-/g, '.');
}

export function sourceLabel(
  s: MeetingMinutes['source'],
): { label: string; short: string } {
  switch (s) {
    case 'zoom':
      return { label: 'Zoom', short: 'Z' };
    case 'teams':
      return { label: 'Microsoft Teams', short: 'T' };
    case 'meet':
      return { label: 'Google Meet', short: 'G' };
    case 'upload':
      return { label: 'ファイルアップロード', short: '↑' };
  }
}
