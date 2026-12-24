import { FAQ } from '@/lib/site';
import { PlusIcon } from './Icons';

/** 자주 묻는 질문 — 접근 가능한 <details> 아코디언 6개 */
export function FaqSection() {
  return (
    <div className="mt-8 divide-y divide-sage-100 overflow-hidden rounded-xl border border-sage-100 bg-white shadow-card">
      {FAQ.map((item) => (
        <details key={item.question} className="group px-5 py-4 sm:px-6">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-[15px] font-semibold leading-snug text-ink-900 [&::-webkit-details-marker]:hidden">
            <span>
              <span className="mr-2 font-bold text-sage-600">Q.</span>
              {item.question}
            </span>
            <span
              aria-hidden
              className="flex h-6 w-6 flex-none items-center justify-center rounded-xl bg-sage-50 text-sage-700 transition-transform duration-200 group-open:rotate-45"
            >
              <PlusIcon className="h-4 w-4" />
            </span>
          </summary>
          <p className="mt-3 text-[14.5px] leading-[1.85] text-ink-700">
            <span className="mr-1.5 font-bold text-sage-600">A.</span>
            {item.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
