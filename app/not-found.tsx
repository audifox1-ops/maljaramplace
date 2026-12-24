import Link from 'next/link';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto flex max-w-5xl flex-col items-center px-4 py-24 text-center sm:px-6">
        <p className="text-[13px] font-bold tracking-wide text-sage-600">404</p>
        <h1 className="mt-2 text-[24px] font-bold tracking-tight text-ink-900 sm:text-[28px]">
          찾으시는 페이지를 찾을 수 없습니다
        </h1>
        <p className="mt-3 text-[15px] leading-relaxed text-ink-700">
          주소가 바뀌었거나 글 주소가 정확하지 않을 수 있습니다. 홈이나 칼럼 목록에서 다시 찾아 주세요.
        </p>
        <div className="mt-6 flex gap-2">
          <Link
            href="/"
            className="rounded-xl bg-sage-600 px-5 py-3 text-[14.5px] font-semibold text-white hover:bg-sage-700"
          >
            홈으로 가기
          </Link>
          <Link
            href="/blog"
            className="rounded-xl border border-sage-200 bg-white px-5 py-3 text-[14.5px] font-semibold text-sage-800 hover:bg-sage-50"
          >
            칼럼 목록 보기
          </Link>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
