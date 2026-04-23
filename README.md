# meeting-minutes-ai

Zoom・Teams・Google Meet の会議録画をアップロードするだけで、AIが文字起こし・要約・決定事項・ToDoを自動生成する会議議事録自動化ツール。BLUETRUCK AI の北陸中小企業向けAIプロダクト第2弾。

> **本リポジトリは営業提案用のデモ版です。** 実際のAPI連携（文字起こしモデル・Zoom/Teams/Meet連携・Slack/Notion連携）はオフになっており、すべてモックデータで動作します。

## デモサイト

- `/` — ランディング（Hero / KPI / Problem-Solution / Features / Flow / CTA）
- `/demo` — 模擬ファイルアップロード → 文字起こし → 要約・タブ付き議事録表示（6サンプル切替）
- `/library` — 議事録庫（グリッド表示・決定事項/ToDo件数・タグ）
- `/library/[id]` — 議事録詳細（要約・目次・決定・ToDo・発言録・参加者）

## 出力される議事録の構成

| セクション | 内容 |
|---|---|
| 要約 | 会議全体を3〜5文で |
| 目次・要点 | 議題ごとの見出しと箇条書き |
| 決定事項 | 承認・合意事項の一覧（決定者付き） |
| ToDo | 担当者・期限付きのアクション項目 |
| 発言録 | タイムスタンプ＋話者分離の全文トランスクリプト |

## 開発

```bash
npm install
npm run dev         # http://localhost:3000
npm run build       # プロダクションビルド
```

## 技術スタック

- Next.js 16 (App Router) / TypeScript / Node.js 24
- Lucide React（アイコン）
- Noto Serif JP / Noto Sans JP / IBM Plex Mono
- CSS Modules（Tailwind不使用）

## 本番運用

本番版は以下のAPI連携が必要です：

- 文字起こし: Whisper / Google STT / AssemblyAI などの日本語対応モデル
- 要約・構造化: Claude Sonnet 4.6 など LLM
- Zoom / Microsoft Graph / Google Meet API で録画取得
- Slack / Notion / メール配信 API

## ライセンス

MIT
