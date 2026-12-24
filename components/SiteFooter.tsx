import Link from 'next/link';
import { AI_IMAGE_NOTICE, DISCLAIMER, HOURS, INSTITUTION, LINKS, PRIVACY_NOTICE } from '@/lib/site';
import { LeafIcon } from './Icons';

/** 하단 푸터 — 기관 정보·운영시간·채널·안내 문구 */
export function SiteFooter() {
  return (
    <footer className="border-t border-sage-100 bg-white">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-12">
        <div className="grid gap-8 md:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-sage-600 text-white">
                <LeafIcon className="h-5 w-5" />
              </span>
              <span className="leading-tight">
                <span className="block text-[15px] font-bold tracking-tight text-ink-900">{INSTITUTION.name}</span>
                <span className="block text-[11px] font-medium text-ink-500">동래구 온천동 · 온천초등학교 바로 옆</span>
              </span>
            </div>
            <p className="mt-4 text-[13.5px] leading-relaxed text-ink-700">
              영유아부터 청소년까지, 1:1 언어·인지·화용·사회성 중재와 심리·놀이 치료, 짝수업을 운영합니다.{' '}
              {INSTITUTION.career}가 직접 상담합니다.
            </p>
            <p className="mt-3 text-[13px] text-ink-500">인스타그램 {INSTITUTION.instagram}</p>
          </div>

          <div>
            <h2 className="text-[13px] font-bold tracking-wide text-ink-900">연락처·오시는 길</h2>
            <ul className="mt-3 space-y-1.5 text-[13.5px] leading-relaxed text-ink-700">
              <li>
                전화{' '}
                <a href={INSTITUTION.phoneHref} className="font-semibold text-sage-700 hover:underline">
                  {INSTITUTION.phone}
                </a>
              </li>
              <li>
                <a href={LINKS.talktalk} target="_blank" rel="noopener noreferrer" className="font-semibold text-sage-700 hover:underline">
                  네이버 플레이스 톡톡 문의
                </a>
              </li>
              <li>{INSTITUTION.address}</li>
              <li>{INSTITUTION.landmarks}</li>
              <li>{INSTITUTION.parking}</li>
            </ul>
          </div>

          <div>
            <h2 className="text-[13px] font-bold tracking-wide text-ink-900">운영시간·채널</h2>
            <ul className="mt-3 space-y-1.5 text-[13.5px] leading-relaxed text-ink-700">
              <li>{HOURS.weekdays}</li>
              <li>{HOURS.saturday}</li>
              <li>{HOURS.sunday}</li>
              <li className="text-[12.5px] text-ink-500">{HOURS.note}</li>
              <li className="pt-1">
                <a href={LINKS.blog} target="_blank" rel="noopener noreferrer" className="text-sage-700 hover:underline">
                  네이버 블로그
                </a>
                <span className="text-ink-500"> · </span>
                <Link href="/blog" className="text-sage-700 hover:underline">
                  홈페이지 칼럼
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 space-y-1.5 border-t border-sage-100 pt-6 text-[12px] leading-relaxed text-ink-500">
          <p>※ {DISCLAIMER}</p>
          <p>※ {PRIVACY_NOTICE}</p>
          <p>※ {AI_IMAGE_NOTICE}</p>
          <p className="pt-2 text-ink-500">© 2026 {INSTITUTION.name}</p>
        </div>
      </div>
    </footer>
  );
}
