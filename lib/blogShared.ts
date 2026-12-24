/**
 * 글 데이터의 타입과 날짜 포맷 — 서버(fs 읽기)와 클라이언트 컴포넌트가 함께 쓰는 순수 모듈.
 * (node:fs 를 쓰는 lib/blog.ts 와 분리해 클라이언트 번들에 서버 모듈이 섞이지 않게 한다.)
 */

export type PostMeta = {
  slug: string;
  title: string;
  description: string;
  category: string;
  /** YYYY-MM-DD */
  publishedAt: string;
  /** YYYY-MM-DD (없으면 publishedAt) */
  updatedAt: string;
  cover: string;
  coverAlt: string;
  aiNotice: boolean;
  tags: string[];
  readingMinutes: number;
  /** 같은 날짜의 글 순서를 정하는 선택 값 (작을수록 먼저) */
  order?: number;
};

export type Post = PostMeta & { body: string };

/** '2026-12-24' → '2026년 12월 24일' (시간대 변환 없이 문자열 그대로) */
export function formatDate(isoDate: string): string {
  const [year, month, day] = isoDate.split('-');
  if (!year || !month || !day) return isoDate;
  return `${year}년 ${Number(month)}월 ${Number(day)}일`;
}
