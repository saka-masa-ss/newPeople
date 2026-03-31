# デプロイ手順書 (GitHub Pages)

本プロジェクトを GitHub Pages にデプロイするための手順です。

## 1. vite.config.ts の設定
GitHub Pages で公開する場合、リポジトリ名がサブディレクトリとなるため、`base` 設定が必須です。

```typescript
// vite.config.ts
export default defineConfig({
  base: '/<repository-name>/', // リポジトリ名を指定
  // ...
})
```

## 2. デプロイの流れ

### 手動ビルドとプッシュ
1. プロジェクトをビルドします。
   ```bash
   npm run build
   ```
2. `dist` ディレクトリの内容を `gh-pages` ブランチにプッシュします。
   （`gh-pages` パッケージを使用すると便利です）
   ```bash
   npx gh-pages -d dist
   ```

### GitHub Actions による自動化（推奨）
`.github/workflows/deploy.yml` を作成し、`main` ブランチへのプッシュ時に自動ビルド・デプロイされるよう設定することを推奨します。

## 3. URL例
公開後のURLは以下の形式になります：
`https://<username>.github.io/<repository-name>/`

## 4. 更新手順
1. `src/constants.ts` 等のコンテンツを修正。
2. ローカルで `npm run dev` を行い動作確認。
3. 修正を `main` ブランチへコミット＆プッシュ。
4. 自動デプロイが完了するまで数分待機。

## 5. 注意事項
- デプロイ後、画像が表示されない場合は `vite.config.ts` の `base` 設定と、コード内での画像パス（`/Picture/...`）が合致しているか確認してください。
- 認証パスワード（4120）を変更する場合は、`src/App.tsx` 内の定数を修正して再デプロイしてください。
