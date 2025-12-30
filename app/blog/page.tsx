import { getBlogList } from '@/lib/microcms';
import Link from 'next/link';
import Image from 'next/image';

export default async function BlogListPage() {
  // サーバーサイドでMicroCMSからデータを取得
  const { contents } = await getBlogList({
    limit: 10,
    orders: '-publishedAt',
  });

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">ブログ一覧</h1>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {contents.map((blog) => (
          <Link
            key={blog.id}
            href={`/blog/${blog.slug}`}
            className="block p-6 border rounded-lg hover:shadow-lg transition-shadow"
          >
            {blog.thumbnail && (
              <Image
                src={blog.thumbnail.url}
                alt={blog.title}
                className="w-full h-48 object-cover rounded mb-4"
              />
            )}
            <h2 className="text-xl font-bold mb-2">{blog.title}</h2>
            {blog.description && <p className="text-gray-600 mb-4">{blog.description}</p>}
            <p className="text-sm text-gray-500">
              {new Date(blog.publishedAt).toLocaleDateString('ja-JP')}
            </p>
          </Link>
        ))}
      </div>
      {contents.length === 0 && (
        <p className="text-center text-gray-500 mt-8">
          まだ記事がありません。MicroCMSで記事を作成してください。
        </p>
      )}
    </div>
  );
}
