import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import type { Post, PostMeta } from './blogShared';

export type { Post, PostMeta } from './blogShared';
export { formatDate } from './blogShared';

/**
 * /blog 글 목록·상세가 읽는 데이터.
 * content/posts/<slug>.md 파일 하나만 추가하면 목록·상세·sitemap·정적 생성이 자동으로 따라온다.
 */

const POSTS_DIR = path.join(process.cwd(), 'content', 'posts');

/** frontmatter 날짜가 Date 로 파싱된 경우도 YYYY-MM-DD 문자열로 맞춘다. */
function toDateString(value: unknown): string {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString().slice(0, 10);
  }
  return typeof value === 'string' ? value.slice(0, 10) : '';
}

/** 본문 분량으로 대략적인 읽는 시간(분)을 계산한다. 한국어 기준 분당 약 500자. */
function calcReadingMinutes(body: string): number {
  const chars = body.replace(/\s+/g, '').length;
  return Math.max(1, Math.ceil(chars / 500));
}

function parsePostFile(fileName: string): Post {
  const slug = fileName.replace(/\.md$/, '');
  const raw = fs.readFileSync(path.join(POSTS_DIR, fileName), 'utf8');
  const { data, content } = matter(raw);

  const publishedAt = toDateString(data.publishedAt);
  const body = content.trim();

  return {
    slug,
    title: typeof data.title === 'string' ? data.title : slug,
    description: typeof data.description === 'string' ? data.description : '',
    category: typeof data.category === 'string' ? data.category : '칼럼',
    publishedAt,
    updatedAt: toDateString(data.updatedAt) || publishedAt,
    cover: typeof data.cover === 'string' ? data.cover : '/og.png',
    coverAlt: typeof data.coverAlt === 'string' ? data.coverAlt : '',
    aiNotice: data.aiNotice !== false,
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    readingMinutes: calcReadingMinutes(body),
    order: typeof data.order === 'number' ? data.order : undefined,
    body,
  };
}

function readAllPosts(): Post[] {
  if (!fs.existsSync(POSTS_DIR)) return [];
  return fs
    .readdirSync(POSTS_DIR)
    .filter((name) => name.endsWith('.md') && !name.startsWith('_'))
    .map(parsePostFile)
    .sort((a, b) => {
      if (a.publishedAt !== b.publishedAt) return a.publishedAt < b.publishedAt ? 1 : -1;
      const orderDiff = (a.order ?? 99) - (b.order ?? 99);
      return orderDiff !== 0 ? orderDiff : a.slug.localeCompare(b.slug);
    });
}

function toMeta(post: Post): PostMeta {
  const { body: _body, ...meta } = post;
  void _body;
  return meta;
}

/** 발행일 최신순 전체 글 목록 (본문 제외) */
export function getAllPosts(): PostMeta[] {
  return readAllPosts().map(toMeta);
}

/** 홈에 미리 보여 줄 최신 글 n편 */
export function getLatestPosts(count = 2): PostMeta[] {
  return getAllPosts().slice(0, count);
}

/** 슬러그로 글 하나를 찾는다. 없으면 null */
export function getPostBySlug(slug: string): Post | null {
  if (!/^[a-z0-9-]+$/.test(slug)) return null;
  const filePath = path.join(POSTS_DIR, `${slug}.md`);
  if (!fs.existsSync(filePath)) return null;
  return parsePostFile(`${slug}.md`);
}

/** 정적 생성에 쓸 전체 슬러그 */
export function getPostSlugs(): string[] {
  return getAllPosts().map((post) => post.slug);
}
