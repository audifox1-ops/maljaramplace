import Image from 'next/image';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

/**
 * Markdown 본문에 넣은 이미지의 원본 크기.
 * 새 본문 이미지를 추가할 때 public/images/blog/ 파일의 가로×세로를 여기에 한 줄 적는다.
 * (목록에 없으면 1200×800 으로 표시한다.)
 */
const IMAGE_DIMENSIONS: Record<string, { width: number; height: number }> = {
  '/images/blog/body-1.jpg': { width: 1400, height: 1120 },
  '/images/blog/body-2.jpg': { width: 1400, height: 933 },
  '/images/blog/late-talker-body.jpg': { width: 1200, height: 800 },
  '/images/blog/multi-step-body.jpg': { width: 1200, height: 800 },
  '/images/blog/dialogic-reading-body.jpg': { width: 1200, height: 800 },
  '/images/blog/story-sequencing-body.jpg': { width: 1200, height: 800 },
  '/images/blog/why-questions-body.jpg': { width: 1200, height: 800 },
};

/** /blog/[slug] 본문 — 읽기 편한 모바일 타이포그래피로 Markdown 을 렌더링한다. */
export function PostBody({ body }: { body: string }) {
  return (
    <div className="post-body text-[15.5px] leading-[1.9] text-ink-700 sm:text-base">
      <ReactMarkdown
        // remark-gfm 은 기본값(singleTilde: true)에서 한 줄에 ~가 두 번 있으면 그 사이를 취소선(<del>)으로 바꾼다.
        // "월~금 09:00~19:00" 같은 운영시간·나이 범위(5~6세) 표기가 깨지지 않도록 singleTilde 를 끈다.
        remarkPlugins={[[remarkGfm, { singleTilde: false }]]}
        components={{
          h2: ({ children }) => (
            <h2 className="mb-3 mt-10 scroll-mt-24 text-[21px] font-bold leading-snug tracking-tight text-ink-900 sm:text-[23px]">
              {children}
            </h2>
          ),
          h3: ({ children }) => (
            <h3 className="mb-2 mt-8 text-[18px] font-bold leading-snug tracking-tight text-ink-900 sm:text-[19px]">
              {children}
            </h3>
          ),
          // 마크다운 이미지는 문단(<p>) 안에 들어오므로, img 를 <figure>(블록 요소)로 바꾸면
          // <p><figure>…</figure></p> 라는 잘못된 중첩이 되어 하이드레이션 오류(#418)가 난다.
          // 이미지만 단독으로 든 문단은 <p> 를 벗겨 figure 의 여백(my-7)만 남긴다.
          p: ({ children, node }) => {
            const hasImage = node?.children.some(
              (child) => child.type === 'element' && child.tagName === 'img',
            );
            if (hasImage) return <>{children}</>;
            return <p className="my-3.5">{children}</p>;
          },
          strong: ({ children }) => <strong className="font-semibold text-ink-900">{children}</strong>,
          ul: ({ children }) => <ul className="my-4 list-disc space-y-2 pl-5 marker:text-sage-500">{children}</ul>,
          ol: ({ children }) => (
            <ol className="my-4 list-decimal space-y-2.5 pl-5 marker:font-semibold marker:text-sage-600">{children}</ol>
          ),
          li: ({ children }) => <li className="pl-0.5 leading-[1.85]">{children}</li>,
          blockquote: ({ children }) => (
            <blockquote className="my-5 rounded-xl border-l-4 border-sage-400 bg-sage-50 px-4 py-3 [&>p]:my-1">
              {children}
            </blockquote>
          ),
          hr: () => <hr className="my-8 border-sage-100" />,
          a: ({ href, children }) => (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-sage-700 underline underline-offset-2 hover:text-sage-800"
            >
              {children}
            </a>
          ),
          img: ({ src, alt }) => {
            const source = typeof src === 'string' ? src : '';
            if (!source) return null;
            const dimension = IMAGE_DIMENSIONS[source] ?? { width: 1200, height: 800 };
            const altText = alt ?? '';
            return (
              <figure className="my-7">
                <div className="overflow-hidden rounded-xl border border-sage-100 bg-sage-50">
                  <Image
                    src={source}
                    alt={altText}
                    width={dimension.width}
                    height={dimension.height}
                    sizes="(min-width: 768px) 720px, 100vw"
                    className="h-auto w-full"
                  />
                </div>
                {altText ? (
                  <figcaption className="mt-2 text-center text-[12.5px] text-ink-500">{altText}</figcaption>
                ) : null}
              </figure>
            );
          },
        }}
      >
        {body}
      </ReactMarkdown>
    </div>
  );
}
