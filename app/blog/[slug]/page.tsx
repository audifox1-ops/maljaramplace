import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ContactCta } from '@/components/ContactCta';
import { JsonLd } from '@/components/JsonLd';
import { PostBody } from '@/components/PostBody';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { formatDate, getPostBySlug, getPostSlugs } from '@/lib/blog';
import { articleJsonLd } from '@/lib/seo/jsonld';
import { OG_IMAGE, SITE_NAME } from '@/lib/seo/site';

type PageProps = {
  // Next.js 15 부터 라우트 params 는 Promise 로 전달된다.
  params: Promise<{ slug: string }>;
};

/** 빌드 시점에 content/posts/*.md 슬러그로 모든 상세 페이지를 정적 생성한다. */
export function generateStaticParams() {
  return getPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  const path = `/blog/${post.slug}`;
  return {
    title: post.title,
    description: post.description,
    keywords: post.tags,
    alternates: { canonical: path },
    openGraph: {
      type: 'article',
      url: path,
      siteName: SITE_NAME,
      locale: 'ko_KR',
      title: post.title,
      description: post.description,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      tags: post.tags,
      images: [{ url: post.cover, alt: post.coverAlt || OG_IMAGE.alt }],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
      images: [post.cover],
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  return (
    <>
      <JsonLd data={articleJsonLd(post)} />
      <SiteHeader />

      <main>
        <article className="bg-cream-50">
          <header className="border-b border-sage-100 bg-cream-100">
            <div className="mx-auto max-w-3xl px-4 pb-8 pt-8 sm:px-6 sm:pb-10 sm:pt-10">
              <nav aria-label="위치" className="flex items-center gap-1.5 text-[13px] text-ink-500">
                <Link href="/" className="hover:text-sage-700">
                  홈
                </Link>
                <span aria-hidden>/</span>
                <Link href="/blog" className="hover:text-sage-700">
                  칼럼·소식
                </Link>
              </nav>

              <div className="mt-5 flex flex-wrap items-center gap-2 text-[12.5px]">
                <span className="rounded-lg bg-sage-100 px-2.5 py-1 font-semibold text-sage-800">
                  {post.category}
                </span>
                <span className="text-ink-500">
                  {formatDate(post.publishedAt)} · {post.readingMinutes}분 읽기
                </span>
              </div>

              <h1 className="mt-3 text-[25px] font-bold leading-[1.35] tracking-tight text-ink-900 sm:text-[33px]">
                {post.title}
              </h1>
              <p className="mt-4 text-[15px] leading-[1.8] text-ink-700 sm:text-[16px]">{post.description}</p>
            </div>
          </header>

          <div className="mx-auto max-w-3xl px-4 pb-12 pt-7 sm:px-6 sm:pb-16">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-sage-100 bg-sage-50 shadow-card">
              <Image
                src={post.cover}
                alt={post.coverAlt}
                fill
                priority
                sizes="(min-width: 768px) 720px, 100vw"
                className="object-cover"
              />
            </div>
            {post.coverAlt ? (
              <p className="mt-2 text-center text-[12px] text-ink-500">{post.coverAlt}</p>
            ) : null}

            <div className="mt-8">
              <PostBody body={post.body} />
            </div>

            {post.tags.length > 0 ? (
              <div className="mt-8 flex flex-wrap gap-1.5 border-t border-sage-100 pt-6">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg bg-sage-50 px-2.5 py-1 text-[12px] font-medium text-sage-700"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            ) : null}

            {post.aiNotice ? (
              <p className="mt-6 rounded-xl bg-cream-100 px-4 py-3 text-[12.5px] leading-relaxed text-ink-500">
                ※ 본문 사진은 이해를 돕기 위한 AI 연출 이미지입니다. 아이마다 발달 속도와 개인차가 있습니다.
              </p>
            ) : null}

            <div className="mt-8">
              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 rounded-xl border border-sage-200 bg-white px-4 py-2.5 text-[14px] font-semibold text-sage-800 transition-colors hover:bg-sage-50"
              >
                ← 칼럼 목록으로
              </Link>
            </div>
          </div>
        </article>

        <ContactCta />
      </main>

      <SiteFooter />
    </>
  );
}
