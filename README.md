# AIESG Inc. — Company Website

AI × Strategic Foresight × Cognitive Security

## Overview

AIESG株式会社の会社LP（ランディングページ）。GitHub Pagesでホスティング。

## Structure

```
index.html   — メインLP（7セクション構成）
style.css    — スタイルシート（レスポンシブ対応）
main.js      — ナビゲーション、アニメーション、フォーム
README.md    — 本ドキュメント
```

### Sections
- A: Hero（ファーストビュー）
- B: 課題提起（3つの統計数字）
- C: ソリューション（技術3本柱）
- D: Strategic Foresightアプローチ
- E: CEO紹介
- F: 実績・進行中プロジェクト
- G: お問い合わせフォーム

## Deployment

### GitHub Pages Setup

1. GitHubリポジトリ作成（例: `aiesg-inc/aiesg-website`）
2. ファイルをpush
3. Settings → Pages → Source: `main` branch, `/ (root)` を選択
4. Save → 数分でデプロイ完了

URL: `https://aiesg-inc.github.io/aiesg-website/`

### Custom Domain Setup (aiesg.co.jp)

#### Option A: Apex Domain (aiesg.co.jp)

1. DNSプロバイダで以下のAレコードを追加:
   ```
   185.199.108.153
   185.199.109.153
   185.199.110.153
   185.199.111.153
   ```

2. GitHubリポジトリ Settings → Pages → Custom domain に `aiesg.co.jp` を入力

3. リポジトリのルートに `CNAME` ファイルを作成:
   ```
   aiesg.co.jp
   ```

4. 「Enforce HTTPS」にチェック（SSL証明書は自動発行）

#### Option B: Subdomain (www.aiesg.co.jp)

1. DNSプロバイダでCNAMEレコードを追加:
   ```
   www  CNAME  aiesg-inc.github.io.
   ```

2. 同様にGitHub Pages設定でカスタムドメインを設定

#### DNS伝播確認
```bash
dig aiesg.co.jp +short
# 上記4つのIPが返ればOK
```

## Contact Form

Formspreeを使用。セットアップ手順:

1. https://formspree.io でアカウント作成
2. 新しいフォームを作成
3. 取得したエンドポイントURLで `index.html` の `action="https://formspree.io/f/placeholder"` を置換

## Tech Stack

- Pure HTML/CSS/JS（フレームワーク不使用）
- Google Fonts: Noto Sans JP, Inter
- Formspree（お問い合わせフォーム）

## Design

- カラー: ネイビー (#1a1a2e) + ホワイト基調
- フォント: Noto Sans JP (日本語), Inter (英語)
- レスポンシブ: モバイル対応済み
- アニメーション: スクロール連動フェードイン
