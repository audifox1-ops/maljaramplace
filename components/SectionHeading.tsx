type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
};

/** 섹션 공통 제목 — 작은 라벨 + 제목 + 보조 설명 */
export function SectionHeading({ eyebrow, title, description, align = 'left' }: SectionHeadingProps) {
  return (
    <div className={align === 'center' ? 'text-center' : ''}>
      <p className="text-[13px] font-bold tracking-wide text-sage-600">{eyebrow}</p>
      <h2 className="mt-2 text-[23px] font-bold leading-snug tracking-tight text-ink-900 sm:text-[28px]">{title}</h2>
      {description ? (
        <p className={`mt-3 text-[15px] leading-[1.8] text-ink-700 ${align === 'center' ? 'mx-auto max-w-2xl' : 'max-w-2xl'}`}>
          {description}
        </p>
      ) : null}
    </div>
  );
}
