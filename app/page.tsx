import Link from 'next/link';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="z-10 max-w-5xl w-full items-center justify-between font-mono text-sm">
        <h1 className="text-4xl font-bold mb-8">MicroCMSブログ</h1>
        <p className="mb-8">
          JAMstackアーキテクチャを採用したMicroCMSブログアプリケーション
        </p>
        <div className="flex gap-4">
          <Link
            href="/blog"
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            ブログ一覧へ
          </Link>
        </div>
      </div>
    </main>
  );
}

