import type { Post } from '@/lib/blog';
import { FAQ, HOURS, INSTITUTION, LINKS, PROGRAMS, TRUST_POINTS } from '@/lib/site';
import { absoluteUrl, SITE_DESCRIPTION, SITE_NAME, siteOrigin } from './site';

const SCHEMA_CONTEXT = 'https://schema.org';

/**
 * LocalBusiness(+EducationalOrganization): 기관의 이름·주소·전화·운영시간·프로그램을 하나의 엔티티로 알린다.
 * 의료 행위를 단정하는 MedicalClinic 유형 대신 법적으로 안전한 LocalBusiness 계열을 쓴다.
 */
export function localBusinessJsonLd() {
  const origin = siteOrigin();
  return {
    '@context': SCHEMA_CONTEXT,
    '@type': ['LocalBusiness', 'EducationalOrganization'],
    '@id': `${origin}/#organization`,
    name: INSTITUTION.name,
    alternateName: INSTITUTION.shortName,
    description: SITE_DESCRIPTION,
    url: absoluteUrl('/'),
    telephone: INSTITUTION.phone,
    image: absoluteUrl('/og.png'),
    logo: absoluteUrl('/icon.svg'),
    address: {
      '@type': 'PostalAddress',
      streetAddress: INSTITUTION.streetAddress,
      addressLocality: INSTITUTION.addressLocality,
      addressRegion: INSTITUTION.addressRegion,
      addressCountry: INSTITUTION.addressCountry,
    },
    areaServed: [
      { '@type': 'AdministrativeArea', name: '부산광역시 동래구' },
      { '@type': 'Place', name: '부산광역시 동래구 온천동' },
    ],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '19:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Saturday'],
        opens: '09:00',
        closes: '17:00',
      },
    ],
    sameAs: [LINKS.blog, LINKS.place],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `${INSTITUTION.name} 프로그램`,
      itemListElement: PROGRAMS.map((program) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: program.title,
          description: program.description,
        },
      })),
    },
    knowsAbout: TRUST_POINTS.map((point) => point.title),
  };
}

/** FAQPage: 화면에 `<details>` 로 보여 주는 FAQ 6문항과 같은 내용을 구조화한다. */
export function faqPageJsonLd(items: ReadonlyArray<{ question: string; answer: string }> = FAQ) {
  return {
    '@context': SCHEMA_CONTEXT,
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
}

/** Article: /blog/[slug] 글 상세의 제목·날짜·저자·대표 이미지를 구조화한다. */
export function articleJsonLd(post: Post) {
  const url = absoluteUrl(`/blog/${post.slug}`);
  const origin = siteOrigin();
  return {
    '@context': SCHEMA_CONTEXT,
    '@type': 'Article',
    '@id': `${url}#article`,
    headline: post.title,
    description: post.description,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    image: [absoluteUrl(post.cover)],
    url,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    inLanguage: 'ko',
    articleSection: post.category,
    keywords: post.tags.join(', '),
    author: { '@type': 'Organization', name: SITE_NAME, url: absoluteUrl('/') },
    publisher: {
      '@type': 'Organization',
      '@id': `${origin}/#organization`,
      name: SITE_NAME,
      logo: { '@type': 'ImageObject', url: absoluteUrl('/icon.svg') },
    },
  };
}

/** 운영시간을 화면·llms.txt 에서 재사용할 요약 문자열 */
export const HOURS_SUMMARY = HOURS.summary;

/**
 * JSON-LD 를 <script> 안에 안전하게 넣을 문자열로 바꾼다.
 * 데이터에 "</script>" 같은 문자가 들어와도 태그가 닫히지 않도록 이스케이프한다.
 */
export function serializeJsonLd(value: unknown): string {
  return JSON.stringify(value)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}
