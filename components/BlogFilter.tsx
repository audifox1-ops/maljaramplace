'use client';

import { useState } from 'react';
import type { PostMeta } from '@/lib/blogShared';
import { BlogCard } from './BlogCard';

/** /blog 목록 — 카테고리 칩으로 글을 걸러 본다. */
export function BlogFilter({ posts }: { posts: PostMeta[] }) {
  const categories = ['전체', ...Array.from(new Set(posts.map((post) => post.category)))];
  const [active, setActive] = useState('전체');
  const visible = active === '전체' ? posts : posts.filter((post) => post.category === active);

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="글 분류">
        {categories.map((category) => {
          const selected = active === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setActive(category)}
              aria-pressed={selected}
              className={`rounded-xl px-4 py-2 text-[14px] font-semibold transition-colors ${
                selected
                  ? 'bg-sage-600 text-white'
                  : 'border border-sage-100 bg-white text-ink-700 hover:bg-sage-50'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {visible.length > 0 ? (
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {visible.map((post, index) => (
            <BlogCard key={post.slug} post={post} priority={index === 0} />
          ))}
        </div>
      ) : (
        <p className="mt-10 rounded-xl border border-sage-100 bg-white p-8 text-center text-[14.5px] text-ink-700">
          아직 이 분류의 글이 없습니다. 곧 새 글로 찾아뵙겠습니다.
        </p>
      )}
    </div>
  );
}
