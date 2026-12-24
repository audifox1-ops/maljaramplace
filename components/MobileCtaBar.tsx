import { INSTITUTION, LINKS } from '@/lib/site';
import { ChatIcon, PhoneIcon } from './Icons';

/**
 * 모바일 하단 고정 상담 동선.
 * 화면이 좁을 때 어느 위치에서든 한 번에 톡톡 상담·전화로 이어지게 한다.
 */
export function MobileCtaBar() {
  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-sage-100 bg-white/95 px-3 pb-[calc(0.65rem+env(safe-area-inset-bottom))] pt-2.5 backdrop-blur md:hidden">
        <div className="mx-auto flex max-w-5xl gap-2">
          <a
            href={LINKS.talktalk}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 flex-[1.05] items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-sage-600 px-2 text-[15px] font-semibold text-white active:bg-sage-700"
          >
            <ChatIcon className="h-5 w-5 flex-none" />
            톡톡 상담하기
          </a>
          <a
            href={INSTITUTION.phoneHref}
            aria-label={`전화 상담 ${INSTITUTION.phone}`}
            className="inline-flex h-12 flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-sage-200 bg-sage-50 px-2 text-[14px] font-semibold text-sage-800 active:bg-sage-100"
          >
            <PhoneIcon className="h-5 w-5 flex-none" />
            {INSTITUTION.phone}
          </a>
        </div>
      </div>
      {/* 고정 바가 푸터를 가리지 않도록 같은 높이의 여백을 둔다 */}
      <div aria-hidden className="h-[76px] md:hidden" />
    </>
  );
}
