import type { Metadata } from 'next';
import { BlogFilter } from '@/components/BlogFilter';
import { ContactCta } from '@/components/ContactCta';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { getAllPosts } from '@/lib/blog';
import { OG_IMAGE, SITE_NAME } from '@/lib/seo/site';

const PAGE_TITLE = '칼럼·소식';
const PAGE_DESCRIPTION =
  '동래구 온천동 말자람터 언어심리연구소의 칼럼과 소식입니다. 예비초등 읽기·화용언어, 감정 표현, 또래 관계 등 부모님이 자주 묻는 이야기를 정리합니다.';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: { canonical: '/blog' },
  openGraph: {
    type: 'website',
    url: '/blog',
    siteName: SITE_NAME,
    locale: 'ko_KR',
    title: `${PAGE_TITLE} | ${SITE_NAME}`,
    description: PAGE_DESCRIPTION,
    images: [OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${PAGE_TITLE} | ${SITE_NAME}`,
    description: PAGE_DESCRIPTION,
    images: [OG_IMAGE.url],
  },
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <>
      <SiteHeader />
      <main>
        <section className="border-b border-sage-100 bg-cream-100">
          <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
            <p className="text-[13px] font-bold tracking-wide text-sage-600">칼럼·소식</p>
            <h1 className="mt-2 text-[26px] font-bold leading-snug tracking-tight text-ink-900 sm:text-[32px]">
              아이의 말과 마음에 대한 이야기
            </h1>
            <p className="mt-3 max-w-2xl text-[15px] leading-[1.8] text-ink-700">
              동래구 온천동 말자람터 언어심리연구소가 부모님께 자주 드리는 이야기를 정리했습니다. 예비초등
              읽기·화용언어, 감정 표현, 또래 관계처럼 상담에서 자주 만나는 주제를 다룹니다.
            </p>
          </div>
        </section>

        <section className="bg-cream-50">
          <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-12">
            <BlogFilter posts={posts} />
          </div>
        </section>

        <ContactCta
          title="읽고 나서 더 궁금한 점이 있으신가요?"
          description="우리 아이는 지금 어디쯤인지, 무엇부터 보면 좋을지 편하게 상담해 보세요."
        />
      </main>
      <SiteFooter />
    </>
  );
}
