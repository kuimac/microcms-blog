# 開発方法・流れ

このドキュメントでは、MicroCMSブログプロジェクトの開発方法と開発フローについて説明します。

## 📋 目次

1. [開発環境のセットアップ](#開発環境のセットアップ)
2. [開発フロー](#開発フロー)
3. [AI駆動開発（Cursor活用）](#ai駆動開発cursor活用)
4. [Test Driven Development (TDD)](#test-driven-development-tdd)
5. [コーディング規約](#コーディング規約)
6. [Git運用](#git運用)
7. [デバッグ方法](#デバッグ方法)
8. [トラブルシューティング](#トラブルシューティング)

## 開発環境のセットアップ

### 1. 必要なツールの確認

```bash
# Node.jsのバージョン確認（mise経由）
node --version  # v24.x.x であることを確認

# npmのバージョン確認
npm --version

# Gitのバージョン確認
git --version

# miseのバージョン確認
mise --version
```

### 2. エディタの設定

**Cursor**を使用する場合：

1. Cursorを開く
2. プロジェクトディレクトリを開く
3. 拡張機能の推奨：
   - ESLint
   - Prettier
   - TypeScript and JavaScript Language Features
   - Tailwind CSS IntelliSense

### 3. 開発サーバーの起動

```bash
# 開発サーバーを起動
mise run dev
# または
npm run dev
```

`http://localhost:3000`でアクセス可能になります。

## 開発フロー

### 1. Issue駆動開発

機能追加やバグ修正は、GitHub Issueから開始します。

#### Issueの作成

1. GitHubリポジトリでIssueを作成
2. タイトルと説明を記入
3. ラベルを設定（`feature`, `bug`, `enhancement`など）
4. マイルストーンを設定（必要に応じて）

#### Issueの例

```
タイトル: ブログ一覧ページの実装

説明:
- ブログ記事の一覧を表示するページを実装
- MicroCMSから記事を取得して表示
- ページネーション機能を含める

ラベル: feature
```

### 2. ブランチの作成

```bash
# メインブランチから最新を取得
git checkout main
git pull origin main

# 機能ブランチを作成
git checkout -b feature/blog-list-page

# またはIssue番号を含める
git checkout -b feature/issue-1-blog-list-page
```

### 3. TDDでの開発

詳細は[Test Driven Development (TDD)](#test-driven-development-tdd)セクションを参照。

### 4. コミット

#### コミットメッセージの規約

[Conventional Commits](https://www.conventionalcommits.org/)に従います：

```
<type>(<scope>): <subject>

<body>

<footer>
```

#### タイプ

- `feat`: 新機能
- `fix`: バグ修正
- `docs`: ドキュメントのみの変更
- `style`: コードの動作に影響しない変更（フォーマットなど）
- `refactor`: バグ修正や機能追加を伴わないコード変更
- `test`: テストの追加・修正
- `chore`: ビルドプロセスやツールの変更

#### 例

```bash
git add .
git commit -m "feat(blog): ブログ一覧ページを実装

- MicroCMSから記事を取得するAPIを実装
- ブログ一覧コンポーネントを作成
- ページネーション機能を追加

Closes #1"
```

### 5. プッシュとプルリクエスト

```bash
# ブランチをプッシュ
git push origin feature/blog-list-page
```

GitHubでプルリクエストを作成：

1. プルリクエストのタイトルと説明を記入
2. 関連するIssueをリンク（`Closes #1`など）
3. レビュアーを指定（必要に応じて）
4. CI/CDの結果を確認
5. レビュー後にマージ

## AI駆動開発（Cursor活用）

### Cursorの活用方法

#### 1. コード生成

CursorのAI機能を使用して、以下のようなコード生成が可能です：

- コンポーネントの生成
- APIルートの実装
- テストコードの生成
- 型定義の作成

#### 2. リファクタリング

- コードの改善提案
- パフォーマンス最適化
- 可読性の向上

#### 3. バグ修正

- エラーの特定と修正提案
- デバッグの支援

#### 4. ドキュメント生成

- コードコメントの生成
- READMEの更新
- 型定義の説明

### ベストプラクティス

1. **明確な指示**: AIに明確で具体的な指示を与える
2. **段階的な実装**: 一度に大きな変更を求めず、小さなステップで進める
3. **レビュー**: AIが生成したコードは必ずレビューする
4. **テスト**: AIが生成したコードにはテストを追加する

## Test Driven Development (TDD)

### TDDのサイクル

1. **Red**: 失敗するテストを書く
2. **Green**: テストが通る最小限の実装を行う
3. **Refactor**: コードをリファクタリングして改善

### テストの種類

#### 1. ユニットテスト

個別の関数やコンポーネントをテストします。

**例: ユーティリティ関数のテスト**

```typescript
// lib/utils.test.ts
import { formatDate } from './utils';

describe('formatDate', () => {
  it('日付を正しい形式でフォーマットする', () => {
    const date = new Date('2024-01-01');
    expect(formatDate(date)).toBe('2024年1月1日');
  });
});
```

#### 2. コンポーネントテスト

Reactコンポーネントの動作をテストします。

**例: ブログカードコンポーネントのテスト**

```typescript
// components/blog/BlogCard.test.tsx
import { render, screen } from '@testing-library/react';
import { BlogCard } from './BlogCard';

describe('BlogCard', () => {
  it('ブログ記事の情報を正しく表示する', () => {
    const blog = {
      id: '1',
      title: 'テスト記事',
      publishedAt: '2024-01-01',
    };
    
    render(<BlogCard blog={blog} />);
    expect(screen.getByText('テスト記事')).toBeInTheDocument();
  });
});
```

#### 3. 統合テスト

複数のコンポーネントやAPIの連携をテストします。

#### 4. E2Eテスト

実際のブラウザでユーザーの操作をシミュレートします。

**例: ブログ一覧ページのE2Eテスト**

```typescript
// tests/e2e/blog-list.spec.ts
import { test, expect } from '@playwright/test';

test('ブログ一覧ページが正しく表示される', async ({ page }) => {
  await page.goto('/blog');
  await expect(page.locator('h1')).toContainText('ブログ');
  await expect(page.locator('[data-testid="blog-card"]')).toHaveCount(10);
});
```

### テストの実行

```bash
# すべてのテストを実行
npm run test

# ウォッチモード
npm run test:watch

# カバレッジレポート
npm run test:coverage

# E2Eテスト
npm run test:e2e
```

## コーディング規約

### TypeScript

- 型を明示的に定義する
- `any`の使用を避ける
- インターフェースとタイプエイリアスを適切に使用

### React/Next.js

- 関数コンポーネントを使用
- React Server Componentsを積極的に活用
- カスタムフックでロジックを分離

### ファイル命名規則

- コンポーネント: `PascalCase.tsx`（例: `BlogCard.tsx`）
- ユーティリティ: `camelCase.ts`（例: `formatDate.ts`）
- 型定義: `camelCase.ts`（例: `blog.ts`）

### ディレクトリ構造

```
app/
  blog/
    [slug]/
      page.tsx
    page.tsx
components/
  blog/
    BlogCard.tsx
    BlogList.tsx
lib/
  microcms.ts
  utils.ts
types/
  blog.ts
```

## Git運用

### ブランチ戦略

- `main`: 本番環境にデプロイされるブランチ
- `develop`: 開発用のブランチ（必要に応じて）
- `feature/*`: 機能追加用のブランチ
- `fix/*`: バグ修正用のブランチ
- `hotfix/*`: 緊急修正用のブランチ

### コミット頻度

- 小さな変更ごとにコミット
- 1つのコミットに1つの変更内容
- 動作する状態でコミット

### プルリクエスト

- 小さなPRを作成（レビューしやすくするため）
- 説明を丁寧に記述
- スクリーンショットや動画を添付（UI変更の場合）

## デバッグ方法

### 1. コンソールログ

```typescript
console.log('デバッグ情報:', data);
```

### 2. デバッガー

- VS Code/Cursorのデバッガーを使用
- ブレークポイントを設定
- 変数の値を確認

### 3. React DevTools

- ブラウザの拡張機能をインストール
- コンポーネントの状態を確認

### 4. Networkタブ

- ブラウザの開発者ツールでAPIリクエストを確認
- レスポンスの内容を確認

## トラブルシューティング

### よくある問題

#### 1. 環境変数が読み込まれない

```bash
# .env.localファイルが存在するか確認
ls -la .env.local

# 環境変数が正しく設定されているか確認
cat .env.local

# サーバーを再起動
npm run dev
```

#### 2. MicroCMS APIがエラーを返す

- APIキーが正しいか確認
- サービスドメインが正しいか確認
- コンテンツモデルが正しく設定されているか確認
- ネットワークタブでエラーレスポンスを確認

#### 3. 型エラーが発生する

```bash
# 型チェックを実行
npm run type-check

# TypeScriptの設定を確認
cat tsconfig.json
```

#### 4. テストが失敗する

```bash
# テストを個別に実行
npm run test -- BlogCard.test.tsx

# カバレッジレポートを確認
npm run test:coverage
```

## 📚 参考資料

- [Next.js公式ドキュメント](https://nextjs.org/docs)
- [MicroCMS公式ドキュメント](https://document.microcms.io/)
- [Jest公式ドキュメント](https://jestjs.io/docs/getting-started)
- [Playwright公式ドキュメント](https://playwright.dev/)
- [Conventional Commits](https://www.conventionalcommits.org/)

---

**開発を楽しみましょう！🚀**

