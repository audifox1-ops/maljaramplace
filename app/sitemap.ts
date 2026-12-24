import type { MetadataRoute } from 'next';
import { getAllPosts } from '@/lib/blog';
import { absoluteUrl } from '@/lib/seo/site';

/**
 * /sitemap.xml — 홈·칼럼 목록·발행된 모든 /blog/[slug] 글을 절대 URL 로 지정한다.
 * content/posts 에 글 파일을 추가하면 자동으로 포함된다.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  const latestPostDate = posts[0]?.updatedAt;

  return [
    { url: absoluteUrl('/'), lastModified: latestPostDate, changeFrequency: 'weekly', priority: 1 },
    { url: absoluteUrl('/blog'), lastModified: latestPostDate, changeFrequency: 'weekly', priority: 0.8 },
    ...posts.map((post) => ({
      url: absoluteUrl(`/blog/${post.slug}`),
      lastModified: post.updatedAt,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ];
}
