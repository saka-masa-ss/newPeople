# 研修用オンボーディング・アプリケーション

## プロジェクト概要
本プロジェクトは、社内研修およびオンボーディングを目的としたインタラクティブな学習アプリケーションです。
タクティカルなUIデザインを採用し、クイズ形式で知識の定着を図ります。

## 技術スタック
- **Frontend**: React 18+, TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS, Lucide React (Icons)
- **Animation**: Motion (framer-motion)
- **Deployment**: GitHub Pages

## セットアップ方法
1. リポジトリをクローンします。
2. 依存関係をインストールします。
   ```bash
   npm install
   ```

## 起動方法（開発用）
ローカルサーバーを起動してプレビューします。
```bash
npm run dev
```

## ビルド方法
本番環境用のファイルを生成します。
```bash
npm run build
```
出力先は `dist/` ディレクトリになります。

## ディレクトリ構成
```text
.
├── index.html          # エントリHTML
├── src/
│   ├── main.tsx        # エントリポイント
│   ├── App.tsx         # メインコンポーネント（認証・学習ロジック）
│   ├── constants.ts    # 学習コンテンツ（コース・チャプター）定義
│   ├── index.css       # グローバルスタイル（Tailwind設定）
│   ├── lib/
│   │   └── utils.ts    # 共通ユーティリティ
│   └── Picture/        # キャラクター・背景等の画像資産
├── vite.config.ts      # Vite設定
└── package.json        # 依存関係・スクリプト
```

## 公開方針
- **用途**: 社内利用限定（研修・オンボーディング）
- **公開先**: GitHub Pages
- **アクセス制限**: 
  - パブリックリポジトリとして公開されますが、URLは関係者のみに共有してください。
  - 外部へのURL共有は厳禁です。
  - アプリケーション起動時に簡易パスワード認証（4120）が必要です。

## 注意事項
- **APIキー**: 現時点ではフロントエンドのみですが、将来的にAPIを追加する場合は環境変数（.env）を適切に管理してください。
- **画像資産**: `src/Picture/` 内の画像は社内資産を含みます。無断転載・流用を禁止します。
- **URL**: GitHub PagesのURLは推測されにくい名称を推奨します。
