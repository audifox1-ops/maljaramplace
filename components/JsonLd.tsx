import { serializeJsonLd } from '@/lib/seo/jsonld';

/**
 * 구조화 데이터(JSON-LD)를 <script> 태그로 넣는다.
 * Next 15 의 비동기 페이지에서 <script> 가 body 최상위 자식이면 하이드레이션 때 한 번 더 붙는
 * 사례가 있어, 컨테이너로 감싸 같은 위치에서 한 번만 유지되게 한다.
 */
export function JsonLd({ data }: { data: unknown }) {
  return (
    <div data-jsonld="">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }} />
    </div>
  );
}
