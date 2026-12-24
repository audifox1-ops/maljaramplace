import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { MobileCtaBar } from '@/components/MobileCtaBar';
import {
  OG_IMAGE,
  SITE_DESCRIPTION,
  SITE_KEYWORDS,
  SITE_NAME,
  SITE_TITLE,
  siteOrigin,
} from '@/lib/seo/site';
// Pretendard Variable 을 유니코드 서브셋(92조각)으로 셀프 호스팅한다. 쓰는 글자가 든 조각만 내려받는다.
import './pretendard.css';
import './globals.css';

export const metadata: Metadata = {
  // 공유 카드·canonical 주소의 기준. 배포 도메인이 바뀌면 NEXT_PUBLIC_SITE_URL 로 덮어쓴다.
  metadataBase: new URL(siteOrigin()),
  title: {
    default: SITE_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: SITE_KEYWORDS,
  // 홈·하위 페이지가 각자 자기 주소를 canonical 로 지정한다. 여기 값은 홈 기준이다.
  alternates: { canonical: '/' },
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
    apple: '/icon.svg',
  },
  openGraph: {
    type: 'website',
    locale: 'ko_KR',
    url: '/',
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE.url],
  },
  robots: {
    index: true,
    follow: true,
  },
  // 네이버 서치어드바이저 소유확인 메타태그 (사이트 등록 시 발급)
  verification: {
    other: {
      'naver-site-verification': '2e5bd546420bbc2149a6a08d4e7ea51bf1c31eff',
    },
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#517847',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ko">
      <body className="min-h-screen bg-cream-50 font-sans text-ink-900 antialiased">
        {children}
        <MobileCtaBar />
      </body>
    </html>
  );
}
