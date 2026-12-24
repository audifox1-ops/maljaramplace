import Link from 'next/link';
import { INSTITUTION, LINKS } from '@/lib/site';
import { ChatIcon, LeafIcon } from './Icons';

const NAV = [
  { href: '/#concerns', label: '고민별 점검' },
  { href: '/#programs', label: '프로그램' },
  { href: '/blog', label: '칼럼·소식' },
  { href: '/#visit', label: '오시는 길' },
  { href: '/#faq', label: '자주 묻는 질문' },
];

/** 상단 고정 헤더 — 로고·주요 메뉴·톡톡 상담 버튼 */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-sage-100/80 bg-cream-50/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link href="/" className="flex flex-none items-center gap-2.5" aria-label={`${INSTITUTION.name} 홈`}>
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-sage-600 text-white">
            <LeafIcon className="h-5 w-5" />
          </span>
          <span className="leading-tight">
            <span className="block text-[15px] font-bold tracking-tight text-ink-900">말자람터</span>
            <span className="block text-[11px] font-medium tracking-tight text-ink-500">언어심리연구소</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-0.5 md:flex" aria-label="주요 메뉴">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-xl px-3 py-2 text-[14px] font-medium text-ink-700 transition-colors hover:bg-sage-50 hover:text-sage-800"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex flex-none items-center gap-1.5">
          <Link
            href="/blog"
            className="rounded-xl px-3 py-2 text-[14px] font-semibold text-sage-700 hover:bg-sage-50 md:hidden"
          >
            칼럼
          </Link>
          <a
            href={LINKS.talktalk}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl bg-sage-600 px-3.5 py-2 text-[14px] font-semibold text-white transition-colors hover:bg-sage-700"
          >
            <ChatIcon className="h-4 w-4" />
            톡톡 상담
          </a>
        </div>
      </div>
    </header>
  );
}
