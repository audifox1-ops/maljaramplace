import Image from 'next/image';
import Link from 'next/link';
import { BlogCard } from '@/components/BlogCard';
import { ContactCta } from '@/components/ContactCta';
import { FaqSection } from '@/components/FaqSection';
import {
  ArrowRightIcon,
  BookIcon,
  ChatIcon,
  CheckIcon,
  ClipboardIcon,
  ClockIcon,
  HeartIcon,
  ParkingIcon,
  PhoneIcon,
  PinIcon,
  SparkIcon,
  UsersIcon,
} from '@/components/Icons';
import { JsonLd } from '@/components/JsonLd';
import { SectionHeading } from '@/components/SectionHeading';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { getLatestPosts } from '@/lib/blog';
import { faqPageJsonLd, localBusinessJsonLd } from '@/lib/seo/jsonld';
import { CONCERNS, HOURS, INSTITUTION, LINKS, PRESS_ITEMS, PROGRAMS, TRUST_POINTS } from '@/lib/site';

const CONCERN_ICONS = [ChatIcon, BookIcon, HeartIcon];
const PROGRAM_ICONS = [ChatIcon, SparkIcon, UsersIcon, ClipboardIcon];

export default function HomePage() {
  const latestPosts = getLatestPosts(2);

  return (
    <>
      <JsonLd data={localBusinessJsonLd()} />
      <JsonLd data={faqPageJsonLd()} />

      <SiteHeader />

      <main>
        {/* ── 히어로 ────────────────────────────────────────────── */}
        <section className="relative overflow-hidden border-b border-sage-100 bg-cream-50">
          <div aria-hidden className="pointer-events-none absolute -left-24 top-8 h-72 w-72 rounded-full bg-sage-100/70 blur-3xl" />
          <div aria-hidden className="pointer-events-none absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-cream-200/80 blur-3xl" />

          <div className="relative mx-auto grid max-w-5xl gap-10 px-4 pb-12 pt-10 sm:px-6 md:grid-cols-[1.05fr_0.95fr] md:items-center md:gap-12 md:pb-20 md:pt-16">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-xl bg-sage-100 px-3 py-1.5 text-[12.5px] font-semibold text-sage-800">
                <PinIcon className="h-4 w-4" />
                동래구 온천동 · 온천초등학교 바로 옆
              </span>

              <h1 className="mt-5 text-[28px] font-bold leading-[1.3] tracking-tight text-ink-900 sm:text-[36px] md:text-[42px]">
                동래구 온천동,
                <br />
                영유아~청소년{' '}
                <span className="text-sage-700">1:1 언어·심리·놀이 중재</span>
              </h1>

              <p className="mt-4 text-[15.5px] leading-[1.8] text-ink-700 sm:text-base">
                말이 늦는 아이부터 읽기와 이해가 막히는 예비초등, 친구와 감정 표현이 서툰 아이까지.
                15년 이상 경력 언어재활사가 아이의 언어와 마음을 함께 살피고, 부모님과 함께 방향을 정합니다.
              </p>

              <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
                <a
                  href={LINKS.talktalk}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-sage-600 px-5 py-3.5 text-[15.5px] font-bold text-white shadow-card transition-colors hover:bg-sage-700"
                >
                  <ChatIcon className="h-5 w-5" />
                  톡톡으로 상담하기
                  <ArrowRightIcon className="h-4 w-4" />
                </a>
                <a
                  href={INSTITUTION.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-sage-200 bg-white px-5 py-3.5 text-[15.5px] font-semibold text-sage-800 transition-colors hover:bg-sage-50"
                >
                  <PhoneIcon className="h-5 w-5" />
                  전화 문의 {INSTITUTION.phone}
                </a>
              </div>

              <p className="mt-4 flex items-start gap-2 text-[13px] leading-relaxed text-ink-500">
                <ClockIcon className="mt-0.5 h-4 w-4 flex-none text-sage-600" />
                <span>
                  {HOURS.weekdays} · {HOURS.saturday} · {HOURS.sunday}
                  <br />
                  {HOURS.note}
                </span>
              </p>
            </div>

            <div className="relative">
              {/* 실제 공간 사진(1200×628 가로형)을 16:10 프레임에 가운데 정렬로 담아 간판 글자와 원장님 얼굴이 잘리지 않게 한다. */}
              <div className="overflow-hidden rounded-xl border border-sage-100 bg-white shadow-card">
                <Image
                  src="/images/center/director-wall.jpg"
                  alt="말자람터 언어심리연구소 내부 로고 벽면과 상담 공간"
                  width={1200}
                  height={628}
                  priority
                  sizes="(min-width: 768px) 440px, 100vw"
                  className="aspect-[16/10] w-full object-cover object-center"
                />
              </div>
              <p className="mt-2 text-right text-[11px] text-ink-500">
                말자람터 언어심리연구소 실제 공간 사진입니다.
              </p>
            </div>
          </div>
        </section>

        {/* ── 신뢰 포인트 3개 ─────────────────────────────────────── */}
        <section className="border-b border-sage-100 bg-white/80" aria-label="신뢰 포인트">
          <div className="mx-auto grid max-w-5xl gap-4 px-4 py-7 sm:grid-cols-3 sm:gap-6 sm:px-6">
            {TRUST_POINTS.map((point, index) => (
              <div key={point.title} className="flex items-start gap-3">
                <span className="flex h-8 w-8 flex-none items-center justify-center rounded-xl bg-sage-100 text-[12.5px] font-bold text-sage-700">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <p className="text-[14.5px] font-bold tracking-tight text-ink-900">{point.title}</p>
                  <p className="mt-0.5 text-[13px] leading-relaxed text-ink-700">{point.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── 언론 보도·선정 소식 ─────────────────────────────────── */}
        <section aria-label="언론 보도·선정 소식" className="border-b border-sage-100 bg-sage-50">
          <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-14">
            <SectionHeading eyebrow="언론 보도 · 선정 소식" title="지역 언론에 소개된 말자람터" />

            <div className="mt-6 space-y-4">
              {PRESS_ITEMS.map((item) => (
                <article
                  key={`${item.outlet}-${item.date}`}
                  className="grid gap-5 rounded-xl border border-sage-100 bg-white p-5 shadow-card sm:grid-cols-[200px_1fr] sm:items-center sm:p-6"
                >
                  {item.image ? (
                    <div className="overflow-hidden rounded-xl bg-cream-100">
                      <Image
                        src={item.image}
                        alt={item.imageAlt ?? ''}
                        width={1200}
                        height={1200}
                        sizes="(min-width: 640px) 200px, 100vw"
                        className="aspect-square w-full object-cover object-top"
                      />
                    </div>
                  ) : null}

                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-lg bg-sage-100 px-2.5 py-1 text-[12px] font-bold text-sage-800">
                        {item.outlet}
                      </span>
                      <time dateTime={item.date} className="text-[12.5px] font-medium text-ink-500">
                        {item.date.replaceAll('-', '.')}
                      </time>
                    </div>
                    <h3 className="mt-3 text-[17px] font-bold leading-snug tracking-tight text-ink-900 sm:text-[19px]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-[1.75] text-ink-700">{item.summary}</p>
                    {item.url ? (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex items-center gap-1.5 rounded-xl border border-sage-200 bg-cream-50 px-4 py-2.5 text-[13.5px] font-semibold text-sage-800 transition-colors hover:bg-sage-50"
                      >
                        기사 원문 보기
                        <ArrowRightIcon className="h-4 w-4" />
                      </a>
                    ) : null}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── 고민별 체크 ────────────────────────────────────────── */}
        <section id="concerns" className="scroll-mt-20 bg-cream-100">
          <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
            <SectionHeading
              eyebrow="고민별 점검"
              title="혹시 이런 고민으로 상담을 찾으시나요?"
              description="한 가지라도 자주 반복된다면, 아이가 말을 몰라서가 아니라 지금 배우는 중일 수 있습니다. 아이마다 발달 속도와 개인차가 있습니다."
            />

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {CONCERNS.map((concern, index) => {
                const Icon = CONCERN_ICONS[index] ?? ChatIcon;
                return (
                  <article
                    key={concern.title}
                    className="flex flex-col rounded-xl border border-sage-100 bg-white p-6 shadow-card"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sage-100 text-sage-700">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="rounded-lg bg-sage-50 px-2 py-1 text-[11.5px] font-semibold text-sage-700">
                        {concern.tag}
                      </span>
                    </div>
                    <h3 className="mt-4 text-[18px] font-bold tracking-tight text-ink-900">{concern.title}</h3>
                    <ul className="mt-3 space-y-2">
                      {concern.items.map((item) => (
                        <li key={item} className="flex gap-2 text-[14px] leading-relaxed text-ink-700">
                          <CheckIcon className="mt-0.5 h-4 w-4 flex-none text-sage-500" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── 프로그램 4카드 ──────────────────────────────────────── */}
        <section id="programs" className="scroll-mt-20 bg-white">
          <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
            <SectionHeading
              eyebrow="프로그램"
              title="아이의 수준에 맞춰, 언어와 마음을 함께 봅니다"
              description="객관적인 검사와 관찰로 아이의 현재 수준을 먼저 살피고, 필요에 맞는 중재를 함께 정합니다."
            />

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {PROGRAMS.map((program, index) => {
                const Icon = PROGRAM_ICONS[index] ?? ChatIcon;
                return (
                  <article
                    key={program.title}
                    className="rounded-xl border border-sage-100 bg-cream-50 p-6 transition-shadow hover:shadow-card"
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sage-600 text-white">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="text-[12px] font-bold tracking-wider text-sage-400">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <h3 className="mt-4 text-[18px] font-bold tracking-tight text-ink-900">{program.title}</h3>
                    <p className="mt-2 text-[14.5px] leading-[1.8] text-ink-700">{program.description}</p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {program.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg border border-sage-100 bg-white px-2.5 py-1 text-[12px] font-medium text-sage-700"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── 최신 칼럼 미리보기 ──────────────────────────────────── */}
        <section className="bg-cream-100">
          <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
            <div className="flex items-end justify-between gap-4">
              <SectionHeading eyebrow="칼럼·소식" title="부모님이 자주 묻는 이야기" />
              <Link
                href="/blog"
                className="hidden flex-none items-center gap-1 pb-1 text-[14px] font-semibold text-sage-700 hover:text-sage-800 sm:inline-flex"
              >
                전체 글 보기
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {latestPosts.map((post) => (
                <BlogCard key={post.slug} post={post} />
              ))}
            </div>

            <Link
              href="/blog"
              className="mt-6 inline-flex items-center gap-1 text-[14px] font-semibold text-sage-700 hover:text-sage-800 sm:hidden"
            >
              전체 글 보기
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </section>

        {/* ── 자주 묻는 질문 ─────────────────────────────────────── */}
        <section id="faq" className="scroll-mt-20 bg-white">
          <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
            <SectionHeading
              eyebrow="자주 묻는 질문"
              title="상담 전에 가장 많이 묻는 6가지"
              description="더 궁금한 점은 네이버 플레이스 톡톡이나 전화로 편하게 물어보세요."
            />
            <FaqSection />
          </div>
        </section>

        {/* ── 오시는 길 ──────────────────────────────────────────── */}
        <section id="visit" className="scroll-mt-20 bg-cream-100">
          <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
            <SectionHeading
              eyebrow="오시는 길"
              title="온천초등학교 바로 옆, 명륜역 5번 출구 도보 약 629m"
              description="방문 전 전화나 톡톡으로 편하게 문의해 주세요."
            />

            <div className="mt-8 grid gap-4 md:grid-cols-[1.1fr_0.9fr]">
              <dl className="space-y-4 rounded-xl border border-sage-100 bg-white p-6 text-[14.5px] shadow-card sm:p-7">
                <div className="flex gap-3">
                  <dt className="flex-none">
                    <PinIcon className="mt-0.5 h-5 w-5 text-sage-600" />
                    <span className="sr-only">주소</span>
                  </dt>
                  <dd>
                    <p className="font-bold text-ink-900">{INSTITUTION.address}</p>
                    <p className="mt-0.5 text-[13.5px] leading-relaxed text-ink-700">{INSTITUTION.landmarks}</p>
                  </dd>
                </div>
                <div className="flex gap-3">
                  <dt className="flex-none">
                    <ClockIcon className="mt-0.5 h-5 w-5 text-sage-600" />
                    <span className="sr-only">운영시간</span>
                  </dt>
                  <dd>
                    <p className="font-bold text-ink-900">{HOURS.weekdays}</p>
                    <p className="mt-0.5 text-[13.5px] leading-relaxed text-ink-700">
                      {HOURS.saturday} · {HOURS.sunday}
                      <br />
                      {HOURS.note}
                    </p>
                  </dd>
                </div>
                <div className="flex gap-3">
                  <dt className="flex-none">
                    <ParkingIcon className="mt-0.5 h-5 w-5 text-sage-600" />
                    <span className="sr-only">주차</span>
                  </dt>
                  <dd>
                    <p className="font-bold text-ink-900">주차 안내</p>
                    <p className="mt-0.5 text-[13.5px] leading-relaxed text-ink-700">{INSTITUTION.parking}</p>
                  </dd>
                </div>
                <div className="flex gap-3">
                  <dt className="flex-none">
                    <PhoneIcon className="mt-0.5 h-5 w-5 text-sage-600" />
                    <span className="sr-only">연락처</span>
                  </dt>
                  <dd>
                    <p className="font-bold text-ink-900">
                      <a href={INSTITUTION.phoneHref} className="hover:underline">
                        {INSTITUTION.phone}
                      </a>
                    </p>
                    <p className="mt-0.5 text-[13.5px] leading-relaxed text-ink-700">
                      수업 중에는 전화 연결이 어려울 수 있어 문자·톡톡으로 남겨 주시면 확인 후 연락드립니다.
                    </p>
                  </dd>
                </div>

                <div className="flex flex-col gap-2 pt-2 sm:flex-row">
                  <a
                    href={LINKS.talktalk}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-sage-600 px-4 py-3 text-[14.5px] font-semibold text-white transition-colors hover:bg-sage-700"
                  >
                    <ChatIcon className="h-4 w-4" />
                    톡톡으로 상담하기
                  </a>
                  <a
                    href={INSTITUTION.phoneHref}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-sage-200 bg-cream-50 px-4 py-3 text-[14.5px] font-semibold text-sage-800 transition-colors hover:bg-sage-50"
                  >
                    <PhoneIcon className="h-4 w-4" />
                    전화 문의
                  </a>
                </div>
              </dl>

              <div className="relative overflow-hidden rounded-xl bg-sage-700 p-6 text-white sm:p-7">
                <div aria-hidden className="pointer-events-none absolute -right-12 -top-14 h-40 w-40 rounded-full bg-sage-500/30 blur-2xl" />
                <p className="relative text-[12.5px] font-bold tracking-wide text-sage-200">한눈에 보기</p>
                <p className="relative mt-3 text-[22px] font-bold leading-snug tracking-tight">
                  온천초등학교 바로 옆
                  <br />
                  금강로 27, 2층
                </p>
                <ul className="relative mt-5 space-y-2.5 text-[13.5px] leading-relaxed text-sage-50">
                  <li>· 명륜역 5번 출구에서 도보 약 629m</li>
                  <li>· 건물 1층 카스토리 뒤 주차 가능</li>
                  <li>· 월~금 09:00~19:00 · 토 09:00~17:00</li>
                  <li>· 일요일 정기휴무 (점심시간 구분 없이 연속 운영)</li>
                </ul>
                <p className="relative mt-6 text-[12px] leading-relaxed text-sage-200">
                  네이버 지도·플레이스에서 ‘말자람터 언어심리연구소’를 검색하시면 위치와 상담 버튼을 바로 확인하실 수 있습니다.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── 하단 상담 CTA ─────────────────────────────────────── */}
        <ContactCta />
      </main>

      <SiteFooter />
    </>
  );
}
