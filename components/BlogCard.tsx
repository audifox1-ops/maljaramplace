import Image from 'next/image';
import Link from 'next/link';
import type { PostMeta } from '@/lib/blogShared';
import { formatDate } from '@/lib/blogShared';
import { ArrowRightIcon } from './Icons';

/** 칼럼 카드 — 홈 미리보기와 /blog 목록에서 함께 쓴다. */
export function BlogCard({ post, priority = false }: { post: PostMeta; priority?: boolean }) {
  return (
    <article className="group h-full overflow-hidden rounded-xl border border-sage-100 bg-white shadow-card transition-shadow hover:shadow-md">
      <Link href={`/blog/${post.slug}`} className="flex h-full flex-col">
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-sage-50">
          <Image
            src={post.cover}
            alt={post.coverAlt}
            fill
            sizes="(min-width: 768px) 440px, 100vw"
            priority={priority}
            className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </div>
        <div className="flex flex-1 flex-col p-5">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px]">
            <span className="rounded-lg bg-sage-100 px-2 py-0.5 font-semibold text-sage-800">{post.category}</span>
            <span className="text-ink-500">
              {formatDate(post.publishedAt)} · {post.readingMinutes}분 읽기
            </span>
          </div>
          <h3 className="mt-3 text-[17px] font-bold leading-snug tracking-tight text-ink-900 group-hover:text-sage-700">
            {post.title}
          </h3>
          <p className="mt-2 line-clamp-3 text-[14px] leading-relaxed text-ink-700">{post.description}</p>
          <span className="mt-4 inline-flex items-center gap-1 text-[13.5px] font-semibold text-sage-700">
            글 읽어보기
            <ArrowRightIcon className="h-4 w-4" />
          </span>
        </div>
      </Link>
    </article>
  );
}
