/**
 * SEO·GEO 공통 사이트 상수.
 * layout, robots, sitemap, JSON-LD, llms.txt, OG 이미지가 모두 같은 이름과 주소를 쓰도록 한 곳에 모은다.
 */

export const SITE_NAME = '말자람터 언어심리연구소';
export const SITE_SHORT_NAME = '말자람터';

/** 검색 결과·공유 카드의 기본 제목 */
export const SITE_TITLE = '말자람터 언어심리연구소 | 동래구 온천동 1:1 언어·심리·놀이 중재';

/** 홈 메타 설명 (지역·대상·프로그램·운영시간 포함) */
export const SITE_DESCRIPTION =
  '부산 동래구 온천동, 온천초등학교 바로 옆 말자람터 언어심리연구소입니다. 영유아부터 청소년까지 1:1 언어·인지·화용·사회성 중재, 심리·놀이 치료, 짝수업을 운영하며 15년 이상 경력 언어재활사가 직접 상담합니다. 월~금 09:00~19:00 · 토 09:00~17:00 · 일요일 정기휴무.';

/** 홈 메타 keywords */
export const SITE_KEYWORDS = [
  '동래구 언어치료',
  '온천동 언어치료',
  '동래구 아동심리',
  '온천동 놀이치료',
  '화용언어',
  '사회성',
  '예비초등 언어',
  '부산 언어치료',
  '말자람터 언어심리연구소',
];

/** 배포 도메인 기본값. Vercel 배포 후 NEXT_PUBLIC_SITE_URL 로 바꾼다. */
export const FALLBACK_SITE_URL = 'https://maljaramteo-web.vercel.app';

/** canonical·sitemap·robots 주소의 기준이 되는 origin */
export function siteOrigin(): string {
  try {
    return new URL(process.env.NEXT_PUBLIC_SITE_URL || FALLBACK_SITE_URL).origin;
  } catch {
    return new URL(FALLBACK_SITE_URL).origin;
  }
}

/** 경로를 절대 URL 로 만든다 (canonical·JSON-LD·sitemap 공용) */
export function absoluteUrl(path = '/'): string {
  return new URL(path, siteOrigin()).toString();
}

/** 공유 이미지 (public/og.png, 1200×630) */
export const OG_IMAGE = {
  url: '/og.png',
  width: 1200,
  height: 630,
  alt: '말자람터 언어심리연구소 — 동래구 온천동 1:1 언어·심리·놀이 중재',
};
