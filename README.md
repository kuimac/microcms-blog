# MicroCMSブログ - JAMstackサンプルアプリケーション

## 📋 プロジェクト概要

このプロジェクトは、**JAMstack**アーキテクチャを採用したMicroCMSを利用したブログアプリケーションです。Web開発者としてのスキル向上を目的として、以下の技術スタックとベストプラクティスを実践します。

### 主な特徴

- ✅ **JAMstackアーキテクチャ**: JavaScript、API、Markupによる高速な静的サイト生成
- ✅ **MicroCMS統合**: ヘッドレスCMSとしてコンテンツ管理
- ✅ **Next.js 15**: App Routerを使用したモダンなReactフレームワーク
- ✅ **TypeScript**: 型安全性の確保
- ✅ **セキュリティ対策**: APIキーの保護、環境変数管理、セキュリティヘッダー
- ✅ **CI/CD**: GitHub Actionsによる自動テストとデプロイ
- ✅ **テスト自動化**: Jest、React Testing Library、Playwrightによる包括的なテスト

### 学習目標

このプロジェクトを通じて、以下のスキルの習熟度を向上させます：

- 🤖 **AI駆動開発**: Cursorを活用した効率的な開発
- 🧪 **Test Driven Development (TDD)**: テストファーストの開発手法
- 🔧 **バックエンド**: API設計、データ取得、キャッシュ戦略
- 💾 **データベース**: ヘッドレスCMSとの連携、データ構造設計
- ✅ **テストの自動化**: ユニットテスト、統合テスト、E2Eテスト

## 🛠️ 技術スタック

### フロントエンド

- **Next.js 15+** (App Router)
- **TypeScript**
- **Tailwind CSS** (スタイリング)
- **React Server Components** (パフォーマンス最適化)

### CMS

- **MicroCMS** (ヘッドレスCMS)

### テスト

- **Jest** (ユニットテスト、統合テスト)
- **React Testing Library** (コンポーネントテスト)
- **Playwright** (E2Eテスト)

### 開発ツール

- **ESLint** (リンター)
- **Prettier** (コードフォーマッター)
- **Husky** (Gitフック管理)
- **lint-staged** (ステージングされたファイルのみチェック)
- **mise** (環境管理)
- **GitHub Actions** (CI/CD)

### 開発環境

- **MacBook Air**
- **Cursor** (AI駆動開発)
- **GitHub** (バージョン管理)

## 📁 プロジェクト構造

```
microcms-blog/
├── .github/
│   └── workflows/
│       ├── ci.yml          # CI/CD設定
│       └── deploy.yml      # デプロイ設定
├── app/                    # Next.js App Router
│   ├── api/                # API Routes（必要に応じて）
│   ├── blog/               # ブログページ
│   │   ├── [slug]/         # 個別記事ページ
│   │   └── page.tsx        # ブログ一覧ページ
│   ├── layout.tsx          # ルートレイアウト
│   └── page.tsx            # トップページ
├── components/             # Reactコンポーネント
│   ├── ui/                 # 汎用UIコンポーネント
│   └── blog/               # ブログ関連コンポーネント
├── lib/                    # ユーティリティ関数
│   ├── microcms.ts         # MicroCMS APIクライアント
│   └── utils.ts            # 汎用ユーティリティ
├── types/                  # TypeScript型定義
│   └── microcms.ts         # MicroCMS型定義
├── tests/                  # テストファイル
│   ├── unit/               # ユニットテスト
│   ├── integration/        # 統合テスト
│   └── e2e/                # E2Eテスト
├── .mise.toml              # mise設定
├── .env.example            # 環境変数テンプレート
├── jest.config.js          # Jest設定
├── playwright.config.ts    # Playwright設定
├── next.config.ts          # Next.js設定
├── package.json
├── tsconfig.json
├── README.md               # このファイル
└── DEVELOPMENT.md          # 開発方法・流れ
```

## 🚀 環境構築手順

### 前提条件

- macOS (MacBook Air)
- Git
- mise がインストールされていること

### 1. miseのインストール（未インストールの場合）

```bash
# インストールスクリプトを実行
curl https://mise.run | sh

# または Homebrew を使用
brew install mise
```

インストール後、ターミナルを再起動するか、以下のコマンドを実行：

```bash
# zshの場合（MacBook Airのデフォルト）
echo 'eval "$(mise activate zsh)"' >> ~/.zshrc
source ~/.zshrc
```

### 2. プロジェクトのクローンまたは初期化

```bash
# プロジェクトディレクトリに移動
cd /microcms-blog

# Gitリポジトリの初期化（まだの場合）
git init
```

### 3. miseによる環境構築

プロジェクトディレクトリで以下を実行：

```bash
# Node.js 24系をインストール
mise install
```

これにより、`.mise.toml`に定義されたNode.js 24.0.0がインストールされます。

### 4. 依存関係のインストール

```bash
# パッケージのインストール
npm install
npx playwright install
```

### 5. 環境変数の設定

プロジェクトルートに`.env.local`ファイルを作成し、以下の環境変数を設定してください：

```bash
# .env.localファイルを作成
touch .env.local
```

`.env.local`を編集して、MicroCMSのAPIキーとサービスドメインを設定：

```env
# MicroCMS API設定（必須）
# MicroCMSの管理画面から取得したAPIキーを設定
MICROCMS_API_KEY=your-api-key-here

# MicroCMSサービスドメイン（必須）
# 例: サービスURLが https://example.microcms.io の場合、ドメインは "example"
MICROCMS_SERVICE_DOMAIN=your-service-domain

# Next.js設定（オプション）
NEXT_PUBLIC_SITE_URL=http://localhost:3000

# セキュリティ設定（オプション）
NEXT_PUBLIC_APP_ENV=development
```

**重要**: `.env.local`ファイルはGitにコミットしないでください（`.gitignore`に含まれています）。

#### MicroCMSの設定方法

1. [MicroCMS](https://microcms.io/)にアカウントを作成
2. 新しいサービスを作成
3. API設定からAPIキーを取得
4. ブログ用のコンテンツモデルを作成（後述の「コンテンツモデル設計」を参照）

### 6. 開発サーバーの起動

```bash
# miseタスクを使用
mise run dev

# または直接npmコマンドを使用
npm run dev
```

ブラウザで `http://localhost:3000` を開いて確認

### 7. ビルドの確認

```bash
# 本番ビルドの実行
npm run build

# 本番サーバーの起動
npm run start
```

## 🔒 セキュリティ対策

このプロジェクトでは、以下のセキュリティ対策を実装しています：

### 1. 環境変数の管理

- APIキーは`.env.local`に保存（Gitにコミットしない）
- `.env.example`にテンプレートを提供
- 本番環境では環境変数を適切に設定

### 2. APIキーの保護

- MicroCMS APIキーはサーバーサイドでのみ使用
- クライアントサイドにAPIキーを露出しない
- Next.jsの環境変数プレフィックス（`NEXT_PUBLIC_`）を適切に使用

### 3. セキュリティヘッダー

- Next.jsの設定でセキュリティヘッダーを設定
- XSS対策、CSRF対策を実装

### 4. 入力検証

- ユーザー入力のバリデーション
- 型安全性の確保（TypeScript）

## 🧪 テストの実行

### ユニットテスト

```bash
npm run test
```

### ウォッチモード

```bash
npm run test:watch
```

### カバレッジレポート

```bash
npm run test:coverage
```

### E2Eテスト

```bash
npm run test:e2e
```

## 🔧 Gitフック（Husky）

このプロジェクトでは、**Husky**を使用してGitフックを管理しています。コミットやプッシュの前に自動的にコード品質チェックが実行されます。

### Pre-commitフック

コミット前に以下のチェックが自動実行されます：

1. **Lintチェック**: ESLintによるコード品質チェック
2. **フォーマットチェック**: Prettierによるコードフォーマット確認
3. **型チェック**: TypeScriptの型エラー検出
4. **Jestテスト**: ユニットテストの実行
5. **Playwright E2Eテスト**: E2Eテストの実行

すべてのチェックが成功した場合のみコミットが完了します。

### Pre-pushフック

プッシュ前に以下のチェックが自動実行されます：

1. **ビルドチェック**: 本番ビルドが成功することを確認

ビルドが成功した場合のみプッシュが完了します。

### フックのスキップ（緊急時のみ）

緊急時など、フックをスキップする必要がある場合は以下の環境変数を設定してください：

```bash
# pre-commitフックをスキップ
HUSKY=0 git commit -m "your message"

# pre-pushフックをスキップ
HUSKY=0 git push
```

**注意**: フックをスキップするのは緊急時のみにしてください。通常はすべてのチェックを通過させることが重要です。

## 📊 CI/CD パイプライン

GitHub Actionsにより、以下の処理が自動実行されます：

1. **Lintチェック**: コード品質の確認
2. **型チェック**: TypeScriptの型エラー検出
3. **ユニットテスト**: 自動テストの実行
4. **E2Eテスト**: プルリクエスト時のE2Eテスト
5. **ビルド確認**: 本番ビルドの成功確認

詳細は`.github/workflows/ci.yml`を参照してください。

### GitHub Actionsのシークレット設定

CI/CDを正常に動作させるため、GitHubリポジトリのSettings > Secrets and variables > Actionsで以下のシークレットを設定してください：

- `MICROCMS_API_KEY`: MicroCMSのAPIキー
- `MICROCMS_SERVICE_DOMAIN`: MicroCMSのサービスドメイン

設定方法：

1. GitHubリポジトリのページにアクセス
2. Settings > Secrets and variables > Actions を開く
3. "New repository secret" をクリック
4. 名前と値を入力して保存

## 📚 コンテンツモデル設計

MicroCMSで以下のコンテンツモデルを作成してください：

### ブログ（blog）

- **タイトル** (title): テキストフィールド
- **スラッグ** (slug): テキストフィールド（一意）
- **本文** (content): リッチエディタ
- **公開日** (publishedAt): 日時フィールド
- **更新日** (updatedAt): 日時フィールド（自動）
- **カテゴリ** (category): 参照フィールド（カテゴリモデル）
- **サムネイル** (thumbnail): 画像フィールド
- **説明** (description): テキストフィールド

### カテゴリ（category）

- **名前** (name): テキストフィールド
- **スラッグ** (slug): テキストフィールド（一意）
- **説明** (description): テキストフィールド

## 🎯 次のステップ

1. **MicroCMSの設定**: 上記のコンテンツモデルを作成
2. **環境変数の設定**: `.env.local`にAPIキーを設定
3. **開発開始**: [DEVELOPMENT.md](./DEVELOPMENT.md)を参照して開発を開始
4. **テストの実装**: TDDで機能を実装
5. **CI/CDの確認**: GitHub Actionsの動作確認

## 📖 参考資料

- [Next.js公式ドキュメント](https://nextjs.org/docs)
- [MicroCMS公式ドキュメント](https://document.microcms.io/)
- [JAMstack公式サイト](https://jamstack.org/)
- [TypeScript公式ドキュメント](https://www.typescriptlang.org/docs/)

## 🤝 コントリビューション

このプロジェクトは個人のスキル向上を目的としていますが、改善提案やフィードバックは歓迎します。

## 📄 ライセンス

MIT License

---

**Happy Coding! 🚀**
