import { getBlogList, getBlogBySlug } from '@/lib/microcms';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Image from 'next/image';

type Props = {
  params: Promise<{ slug: string }>;
};

// 静的生成のためのパスを生成
export async function generateStaticParams() {
  try {
    const { contents } = await getBlogList({ limit: 100 });
    return contents
      .filter((blog) => blog.slug && typeof blog.slug === 'string')
      .map((blog) => ({
        slug: blog.slug,
      }));
  } catch (error) {
    // MicroCMSにデータが存在しない、またはAPIエラーの場合
    // 空の配列を返してビルドを続行
    console.warn('Failed to fetch blog list for generateStaticParams:', error);
    return [];
  }
}

// メタデータを生成
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;

  try {
    const blog = await getBlogBySlug(slug);
    return {
      title: blog.title,
      description: blog.description || blog.title,
    };
  } catch {
    return {
      title: '記事が見つかりません',
    };
  }
}

export default async function BlogDetailPage({ params }: Props) {
  const { slug } = await params;

  let blog;
  try {
    blog = await getBlogBySlug(slug);
  } catch {
    notFound();
  }

  return (
    <article className="container mx-auto px-4 py-8 max-w-4xl">
      <header className="mb-8">
        <h1 className="text-4xl font-bold mb-4">{blog.title}</h1>
        <div className="flex items-center gap-4 text-sm text-gray-600">
          <time dateTime={blog.publishedAt}>
            {new Date(blog.publishedAt).toLocaleDateString('ja-JP', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </time>
          {blog.category && (
            <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full">
              {blog.category.name}
            </span>
          )}
        </div>
      </header>

      {blog.thumbnail && (
        <div className="mb-8">
          <Image src={blog.thumbnail.url} alt={blog.title} className="w-full h-auto rounded-lg" />
        </div>
      )}

      <div
        className="prose prose-lg max-w-none"
        dangerouslySetInnerHTML={{ __html: blog.content }}
      />
    </article>
  );
}
