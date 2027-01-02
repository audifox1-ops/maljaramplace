import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import robots from '../app/robots';
import sitemap from '../app/sitemap';
import { getAllPosts, getPostBySlug, getPostSlugs } from '../lib/blog';
import { articleJsonLd, faqPageJsonLd, localBusinessJsonLd, serializeJsonLd } from '../lib/seo/jsonld';
import { siteOrigin } from '../lib/seo/site';
import { FAQ, HOURS, INSTITUTION, PRESS_ITEMS } from '../lib/site';

const ROOT = process.cwd();

describe('robots.txt', () => {
  it('전체 크롤러와 AI 크롤러 7종을 명시 허용하고 sitemap 을 지정한다', () => {
    const r = robots();
    const rules = Array.isArray(r.rules) ? r.rules : [r.rules];
    const agents = rules.flatMap((rule) => (Array.isArray(rule.userAgent) ? rule.userAgent : [rule.userAgent]));
    for (const bot of [
      '*',
      'GPTBot',
      'OAI-SearchBot',
      'ClaudeBot',
      'Claude-SearchBot',
      'PerplexityBot',
      'Google-Extended',
      'Applebot-Extended',
    ]) {
      expect(agents).toContain(bot);
    }
    for (const rule of rules) expect(rule.allow).toBe('/');
    expect(r.sitemap).toBe(`${siteOrigin()}/sitemap.xml`);
  });
});

describe('sitemap.xml', () => {
  it('홈·/blog·발행된 글 8편을 절대 URL 로 담는다', () => {
    const urls = sitemap().map((entry) => entry.url);
    expect(urls).toEqual([
      `${siteOrigin()}/`,
      `${siteOrigin()}/blog`,
      `${siteOrigin()}/blog/endless-why-questions-parent-talk`,
      `${siteOrigin()}/blog/story-sequencing-narrative`,
      `${siteOrigin()}/blog/dialogic-picture-book-reading`,
      `${siteOrigin()}/blog/multi-step-instructions-school-prep`,
      `${siteOrigin()}/blog/late-talker-4-signs-18-36m`,
      `${siteOrigin()}/blog/school-peer-social-language`,
      `${siteOrigin()}/blog/winter-vacation-elementary-prep`,
      `${siteOrigin()}/blog/language-and-emotion-peers`,
    ]);
  });
});

describe('JSON-LD 구조화 데이터', () => {
  it('LocalBusiness 가 주소·전화·운영시간·프로그램 4개를 담는다', () => {
    const org = localBusinessJsonLd();
    expect(org['@type']).toEqual(['LocalBusiness', 'EducationalOrganization']);
    expect(org.telephone).toBe('051-791-0512');
    expect(org.address.streetAddress).toBe('금강로 27, 2층');
    expect(org.openingHoursSpecification).toHaveLength(2);
    expect(org.hasOfferCatalog.itemListElement).toHaveLength(4);
    expect(org['@id']).toBe(`${siteOrigin()}/#organization`);
  });

  it('FAQPage 가 화면 FAQ 6문항과 같은 질문·답변을 쓴다', () => {
    const faq = faqPageJsonLd(FAQ);
    expect(FAQ).toHaveLength(6);
    expect(faq.mainEntity).toHaveLength(6);
    expect(faq.mainEntity[0].name).toBe(FAQ[0].question);
    expect(faq.mainEntity[5].acceptedAnswer.text).toBe(FAQ[5].answer);
  });

  it('Article 이 글 제목·날짜·대표 이미지·발행자를 담는다', () => {
    const post = getPostBySlug('winter-vacation-elementary-prep');
    expect(post).not.toBeNull();
    if (!post) return;
    const article = articleJsonLd(post);
    expect(article['@type']).toBe('Article');
    expect(article.headline).toBe(post.title);
    expect(article.datePublished).toBe(post.publishedAt);
    expect(article.image[0]).toBe(`${siteOrigin()}${post.cover}`);
    expect(article.mainEntityOfPage['@id']).toBe(`${siteOrigin()}/blog/${post.slug}`);
  });

  it('직렬화는 </script> 를 태그로 닫지 못하게 이스케이프한다', () => {
    const out = serializeJsonLd({ text: '</script><script>alert(1)</script> & \u2028' });
    expect(out).not.toContain('</script>');
    expect(out).toContain('\\u003c/script\\u003e');
    expect(out).toContain('\\u0026');
  });
});

describe('블로그 콘텐츠', () => {
  it('발행된 글 8편의 슬러그가 정해진 값과 같다', () => {
    expect(getPostSlugs().sort()).toEqual([
      'dialogic-picture-book-reading',
      'endless-why-questions-parent-talk',
      'language-and-emotion-peers',
      'late-talker-4-signs-18-36m',
      'multi-step-instructions-school-prep',
      'school-peer-social-language',
      'story-sequencing-narrative',
      'winter-vacation-elementary-prep',
    ]);
  });


  it('끝없는 왜 질문 글에 4가지 마음·대화 예시·관찰 포인트·하루 10분 팁·FAQ·확정 안내·AI 연출 이미지 고지가 들어 있다', () => {
    const post = getPostBySlug('endless-why-questions-parent-talk');
    expect(post).not.toBeNull();
    if (!post) return;
    expect(post.aiNotice).toBe(true);
    expect(post.category).toBe('영유아·언어발달');
    expect(post.publishedAt).toBe('2027-01-02');
    expect(post.cover).toBe('/images/blog/why-questions-cover.jpg');
    expect(`${post.coverAlt}\n${post.body}`).toContain('이해를 돕기 위한 AI 연출 이미지입니다.');
    expect(post.body).toContain('## 1. 끝없는 "왜?" 뒤에 담긴 4가지 마음 (관찰 기록용)');
    expect(post.body).toContain('## 2. 부모가 자주 하는 막힘 반응 vs 생각을 넓히는 대화 예시');
    expect(post.body).toContain('## 3. 단순 호기심과 구별해 살펴볼 관찰 포인트');
    expect(post.body).toContain("## 4. 집에서 하루 10분 '왜?' 놀이·대화 팁 4가지");
    expect(post.body).toContain('## 5. 상담·평가를 고려해 볼 수 있는 때');
    expect(post.body).toContain('## 자주 묻는 질문');
    expect(post.body).toContain('## 말자람터 언어심리연구소 안내');
    expect(post.body).toContain('051-791-0512');
    expect(post.body).toContain('점심시간 구분 없이 연속 운영');
    expect(post.body).toContain('![거실 원목 테이블에 돋보기와 작은 화분, 펼친 그림책과 원목 블록을 두고 엄마와 아이가 식물을 함께 살펴보며 이야기를 나누는 모습 (이해를 돕기 위한 AI 연출 이미지입니다.)](/images/blog/why-questions-body.jpg)');
  });

  it('이야기 순서대로 말하기 글에 관찰 기록 4가지·이야기 순서 이해·놀이 연습 4가지·FAQ·확정 안내·AI 연출 이미지 고지가 들어 있다', () => {
    const post = getPostBySlug('story-sequencing-narrative');
    expect(post).not.toBeNull();
    if (!post) return;
    expect(post.aiNotice).toBe(true);
    expect(post.category).toBe('예비초등·읽기');
    expect(post.publishedAt).toBe('2027-01-01');
    expect(post.cover).toBe('/images/blog/story-sequencing-cover.jpg');
    expect(`${post.coverAlt}\n${post.body}`).toContain('이해를 돕기 위한 AI 연출 이미지입니다.');
    expect(post.body).toContain("## 1. 단순한 피로·흥분과 구별해 살펴볼 4가지 신호 (관찰 기록용)");
    expect(post.body).toContain("## 2. 초등 발표·일기·독해로 이어지는 '이야기 순서' 이해");
    expect(post.body).toContain('## 3. 겨울방학 집에서 바로 해보는 4가지 놀이 연습 (하루 10분)');
    expect(post.body).toContain('## 4. 상담·평가를 고려해 볼 수 있는 때');
    expect(post.body).toContain('## 자주 묻는 질문');
    expect(post.body).toContain('## 말자람터 언어심리연구소 안내');
    expect(post.body).toContain('051-791-0512');
    expect(post.body).toContain('점심시간 구분 없이 연속 운영');
    expect(post.body).toContain('![소파 앞 러그에 앉아 원목 블록과 노란 장난감 버스, 인형을 놓고 엄마와 아이가 눈을 맞추며 이야기를 재현하는 모습 (이해를 돕기 위한 AI 연출 이미지입니다.)](/images/blog/story-sequencing-body.jpg)');
  });

  it('여러 단계 듣고 따르기 글에 관찰 기록 4가지·놀이 연습 4가지·FAQ·확정 안내·AI 연출 이미지 고지가 들어 있다', () => {
    const post = getPostBySlug('multi-step-instructions-school-prep');
    expect(post).not.toBeNull();
    if (!post) return;
    expect(post.aiNotice).toBe(true);
    expect(post.category).toBe('예비초등·읽기');
    expect(post.publishedAt).toBe('2026-12-30');
    expect(post.cover).toBe('/images/blog/multi-step-cover.jpg');
    expect(`${post.coverAlt}\n${post.body}`).toContain('이해를 돕기 위한 AI 연출 이미지입니다.');
    expect(post.body).toContain('## 1. \'여러 단계 듣고 따르기\'에서 놓치기 쉬운 4가지 신호 (관찰 기록용)');
    expect(post.body).toContain('## 2. 겨울방학 동안 집에서 해보는 4가지 놀이 연습 (하루 5분)');
    expect(post.body).toContain('## 3. 상담·평가를 고려해 볼 수 있는 때');
    expect(post.body).toContain('## 자주 묻는 질문');
    expect(post.body).toContain('## 말자람터 언어심리연구소 안내');
    expect(post.body).toContain('051-791-0512');
    expect(post.body).toContain('점심시간 구분 없이 연속 운영');
    expect(post.body).toContain('![원목 교구 선반 앞에서 블록을 정리하며 손가락으로 순서를 짚어 주는 부모와 아이 (이해를 돕기 위한 AI 연출 이미지입니다.)](/images/blog/multi-step-body.jpg)');
  });

  it('대화식 그림책 읽기 글에 관찰 기록 4가지·실천 습관 4가지·FAQ·확정 안내·AI 연출 이미지 고지가 들어 있다', () => {
    const post = getPostBySlug('dialogic-picture-book-reading');
    expect(post).not.toBeNull();
    if (!post) return;
    expect(post.aiNotice).toBe(true);
    expect(post.category).toBe('영유아·언어발달');
    expect(post.publishedAt).toBe('2026-12-31');
    expect(post.cover).toBe('/images/blog/dialogic-reading-cover.jpg');
    expect(`${post.coverAlt}\n${post.body}`).toContain('이해를 돕기 위한 AI 연출 이미지입니다.');
    expect(post.body).toContain("## 1. '읽어 주기'에서 '함께 대화하기'로 — 확인해 볼 4가지 신호 (관찰 기록용)");
    expect(post.body).toContain("## 2. 집에서 바로 해보는 '대화식 그림책 읽기' 4가지 습관 (하루 10분)");
    expect(post.body).toContain('## 3. 상담·평가를 고려해 볼 수 있는 때');
    expect(post.body).toContain('## 자주 묻는 질문');
    expect(post.body).toContain('## 말자람터 언어심리연구소 안내');
    expect(post.body).toContain('051-791-0512');
    expect(post.body).toContain('점심시간 구분 없이 연속 운영');
    expect(post.body).toContain('![원목 매트에 앉아 그림책을 펼쳐 두고, 아이가 엄마를 올려다보며 그림 이야기를 꺼내고 엄마가 고개를 기울여 경청하는 모습 (이해를 돕기 위한 AI 연출 이미지입니다.)](/images/blog/dialogic-reading-body.jpg)');
  });

  it('영유아 말늦음 글에 관찰 가이드 4가지·놀이 습관 3가지·AI 연출 이미지 고지가 들어 있다', () => {
    const post = getPostBySlug('late-talker-4-signs-18-36m');
    expect(post).not.toBeNull();
    if (!post) return;
    expect(post.aiNotice).toBe(true);
    expect(post.category).toBe('영유아·언어발달');
    expect(post.publishedAt).toBe('2026-12-29');
    expect(`${post.coverAlt}\n${post.body}`).toContain('이해를 돕기 위한 AI 연출 이미지입니다.');
    expect(post.body).toContain('## 1. 단어 수보다 먼저 볼 4가지 (관찰 기록용)');
    expect(post.body).toContain('## 2. 집에서 바로 해볼 수 있는 3가지 놀이 습관');
    expect(post.body).toContain('## 3. 상담을 고려해 볼 수 있는 때');
    expect(post.body).toContain('## 자주 묻는 질문');
    expect(post.body).toContain('## 말자람터 언어심리연구소 안내');
    expect(post.body).toContain('![장난감 사과와 바나나를 양손에 들고 아이의 선택을 기다리는 부모 (이해를 돕기 위한 AI 연출 이미지입니다.)](/images/blog/late-talker-body.jpg)');
  });

  it('새 글에 AI 연출 이미지 고지와 다듬은 표현이 들어 있다', () => {
    const post = getPostBySlug('school-peer-social-language');
    expect(post).not.toBeNull();
    if (!post) return;
    expect(post.aiNotice).toBe(true);
    expect(`${post.coverAlt}\n${post.body}`).toContain('이해를 돕기 위한 AI 연출 이미지입니다.');
    expect(post.body).toContain('이번엔 네 차례야.');
    expect(post.body).toContain('지금은 싫어. 다음에 하자.');
    expect(post.body).toContain('아이마다 편안한 소통 방식과 적응 속도는 다릅니다.');
  });

  it('모든 글에 제목·설명·카테고리·대표 이미지·본문이 있다', () => {
    for (const post of getAllPosts()) {
      expect(post.title.length).toBeGreaterThan(5);
      expect(post.description.length).toBeGreaterThan(20);
      expect(post.category.length).toBeGreaterThan(0);
      expect(post.cover.startsWith('/images/')).toBe(true);
      const full = getPostBySlug(post.slug);
      expect(full?.body.length).toBeGreaterThan(200);
    }
  });

  it('금지 문구(구 번호·주차 대수·출처 없는 수치·과장 표현)가 글·기관 정보·llms.txt 에 없다', () => {
    const forbidden = /2대|0507|010-4438|95%|92%|100%|휴게|완치|기적|골든타임/;
    const sources: string[] = [
      fs.readFileSync(path.join(ROOT, 'lib/site.ts'), 'utf8'),
      fs.readFileSync(path.join(ROOT, 'public/llms.txt'), 'utf8'),
      ...getAllPosts().map((post) => getPostBySlug(post.slug)?.body ?? ''),
      ...getAllPosts().map((post) => `${post.title}\n${post.description}`),
    ];
    for (const source of sources) {
      // lib/site.ts 주석에 적힌 "넣지 않는다" 안내 문구는 제외하고 본문만 검사한다.
      const cleaned = source.replace(/\/\/.*$/gm, '').replace(/\/\*[\s\S]*?\*\//g, '');
      expect(forbidden.test(cleaned)).toBe(false);
    }
  });

  it('확정 운영정보(전화·운영시간·주소)가 기관 정보에 그대로 있다', () => {
    expect(INSTITUTION.phone).toBe('051-791-0512');
    expect(INSTITUTION.address).toContain('금강로 27');
    expect(HOURS.summary).toBe('월~금 09:00~19:00 · 토 09:00~17:00 · 일요일 정기휴무');
  });
});

describe('언론 보도·선정 소식(PRESS_ITEMS)', () => {
  it('베스트타임즈 보도 1건이 확인된 제목·날짜·실사진을 담고, 원문 URL 미확인 상태를 가짜 주소로 채우지 않는다', () => {
    expect(PRESS_ITEMS).toHaveLength(1);
    const [first] = PRESS_ITEMS;
    expect(first.outlet).toBe('베스트타임즈');
    expect(first.date).toBe('2026-09-04');
    expect(first.title).toBe(
      '말자람터 언어심리연구소, 2026 동래구 우수 언어심리센터로 선정...언어 너머 마음까지 살피는 발달 지원',
    );
    expect(first.summary.length).toBeGreaterThan(20);
    expect(first.image).toBe('/images/center/director-desk.jpg');
    expect(first.url).toBeUndefined();

    for (const item of PRESS_ITEMS) {
      expect(item.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      // url 은 값이 있을 때만 https 절대 주소여야 한다. 빈 문자열·상대 경로·추측 주소는 허용하지 않는다.
      if (item.url !== undefined) expect(item.url).toMatch(/^https:\/\/[^\s]+$/);
      if (item.image) expect(fs.existsSync(path.join(ROOT, 'public', item.image))).toBe(true);
    }
  });

  it('보도 항목에 금지 문구·발행승인자 실명이 없다', () => {
    const forbidden = /2대|0507|010-4438|95%|92%|100%|휴게|완치|기적|골든타임|김은지/;
    const text = PRESS_ITEMS.flatMap((item) => [item.outlet, item.title, item.summary, item.imageAlt ?? ''])
      .join('\n');
    expect(forbidden.test(text)).toBe(false);
  });

  it('홈 히어로·보도 카드가 쓰는 실사진 2종이 public/images/center 에 있다', () => {
    const wall = path.join(ROOT, 'public/images/center/director-wall.jpg');
    const desk = path.join(ROOT, 'public/images/center/director-desk.jpg');
    for (const file of [wall, desk]) {
      expect(fs.existsSync(file)).toBe(true);
      expect(fs.statSync(file).size).toBeGreaterThan(10_000);
    }
  });
});
