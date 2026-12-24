import { HOURS, INSTITUTION, LINKS } from '@/lib/site';
import { ArrowRightIcon, ChatIcon, ClockIcon, ParkingIcon, PhoneIcon, PinIcon } from './Icons';

type ContactCtaProps = {
  title?: string;
  description?: string;
};

/** 모든 페이지 하단에 같은 내용으로 붙는 확정 상담 CTA 블록 */
export function ContactCta({
  title = '우리 아이는 지금 어디쯤일까요?',
  description = '"우리 아이는 지금 어디쯤일까?" 궁금하시다면, 부담 없이 상담부터 시작해 보세요.',
}: ContactCtaProps) {
  return (
    <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16" aria-label="상담 안내">
      <div className="relative overflow-hidden rounded-xl bg-sage-700 px-6 py-8 text-white sm:px-10 sm:py-10">
        <div aria-hidden className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-sage-500/30 blur-2xl" />
        <div aria-hidden className="pointer-events-none absolute -bottom-24 -left-10 h-56 w-56 rounded-full bg-sage-400/20 blur-2xl" />

        <div className="relative grid gap-8 md:grid-cols-[1.05fr_0.95fr] md:items-center">
          <div>
            <p className="text-[13px] font-bold tracking-wide text-sage-200">상담 안내</p>
            <h2 className="mt-2 text-[24px] font-bold leading-snug tracking-tight sm:text-[30px]">{title}</h2>
            <p className="mt-3 text-[15px] leading-[1.8] text-sage-50">{description}</p>

            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
              <a
                href={LINKS.talktalk}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3.5 text-[15px] font-bold text-sage-800 transition-colors hover:bg-sage-50"
              >
                <ChatIcon className="h-5 w-5" />
                톡톡으로 상담하기
                <ArrowRightIcon className="h-4 w-4" />
              </a>
              <a
                href={INSTITUTION.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/35 px-5 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-white/10"
              >
                <PhoneIcon className="h-5 w-5" />
                전화 {INSTITUTION.phone}
              </a>
            </div>
            <p className="mt-3 text-[12.5px] leading-relaxed text-sage-100">
              수업 중에는 전화 연결이 어려울 수 있어, 문자·톡톡으로 남겨 주시면 확인 후 연락드립니다.
            </p>
          </div>

          <ul className="space-y-3 rounded-xl bg-white/10 p-5 text-[13.5px] leading-relaxed text-sage-50">
            <li className="flex gap-2.5">
              <PinIcon className="mt-0.5 h-5 w-5 flex-none text-sage-200" />
              <span>
                <strong className="font-semibold text-white">{INSTITUTION.address}</strong>
                <br />
                {INSTITUTION.landmarks}
              </span>
            </li>
            <li className="flex gap-2.5">
              <ClockIcon className="mt-0.5 h-5 w-5 flex-none text-sage-200" />
              <span>
                {HOURS.weekdays} · {HOURS.saturday}
                <br />
                {HOURS.sunday} ({HOURS.note})
              </span>
            </li>
            <li className="flex gap-2.5">
              <ParkingIcon className="mt-0.5 h-5 w-5 flex-none text-sage-200" />
              <span>{INSTITUTION.parking}</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
