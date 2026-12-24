# 말자람터 언어심리연구소 — 공식 홈페이지 + /blog

부산 동래구 온천동 **말자람터 언어심리연구소**의 새 공식 홈페이지입니다.
Next.js 15 (App Router) + TypeScript + Tailwind CSS 로 만들었고, Vercel 에 연결하면 바로 배포됩니다.
`/blog` 는 `content/posts/*.md` 파일 하나만 추가하면 목록·상세·sitemap 까지 자동으로 발행되는 구조입니다.

> 기존 저장소(`slp-maljaram`, `MALJARAM`)와 `maljaram.lovable.app` 은 건드리지 않습니다. 이 저장소는 별도의 새 홈페이지입니다.

---

## 1. 확정 공식 정보 (모든 문구의 기준)

| 항목 | 값 |
|---|---|
| 기관명 | 말자람터 언어심리연구소 |
| 전화번호 | `051-791-0512` |
| 운영시간 | 월~금 09:00~19:00 · 토 09:00~17:00 · 일요일 정기휴무 (점심시간 구분 없이 연속 운영) |
| 위치 | 부산 동래구 금강로 27, 2층 (온천동) · 온천초등학교 바로 옆 · 명륜역 5번 출구 도보 약 629m |
| 주차 | 건물 1층 카스토리 뒤 주차 가능 |
| 프로그램 | 1:1 언어·인지·화용·사회성 중재, 심리·놀이 치료(운영 중), 짝수업, 객관적 평가·부모 상담 |
| 경력·수상 | 15년 이상 경력 언어재활사 / 2026 로컬어워즈 동래구 우수 언어심리센터 |
| 상담 링크 | 네이버 플레이스 톡톡 문의 `https://naver.me/FxCBwRgO` |
| 병행 채널 | 네이버 블로그 `https://blog.naver.com/audifox` · 인스타그램 `@slp_seo_mom`(표기만) |

### 쓰면 안 되는 표현 (테스트 `tests/seo.test.ts` 가 자동 검사)

- 출처 없는 수치: `95%`, `92%`, `100%`, `1,000+` 등
- 과장·효과 단정: `완치`, `기적`, `골든타임`, 치료 보장 표현
- 구 번호: `0507-1464-0543`, `010-4438-5595`
- 주차 대수 숫자(예: `2대`), 운영시간 안내의 `휴게` 표현(→ `점심시간 구분 없이 연속 운영`)
- 원장 실명, 미확정 바우처 단정 안내

문구를 고칠 때는 `lib/site.ts`(기관 정보·FAQ·프로그램·고민)와 `content/posts/*.md` 를 수정합니다.

---

## 2. 페이지·기능 구성

| 경로 | 설명 |
|---|---|
| `/` | 히어로(대상·고민·상담 버튼) · 신뢰 포인트 3 · 고민별 체크 3 · 프로그램 4카드 · 최신 칼럼 2편 · FAQ 6(`<details>` 아코디언) · 오시는 길 · 하단 상담 CTA · 푸터 |
| `/blog` | 칼럼 카드 목록 + 카테고리 필터(전체 / 화용·감정 / 예비초등·읽기) |
| `/blog/[slug]` | 글 상세(정적 생성) · Markdown 본문 · 이미지 + AI 연출 고지 · 하단 CTA · `Article` JSON-LD · 목록으로 버튼 |
| `/robots.txt` | `app/robots.ts` — AI 크롤러 7종 명시 허용(GPTBot·OAI-SearchBot·ClaudeBot·Claude-SearchBot·PerplexityBot·Google-Extended·Applebot-Extended) + Sitemap |
| `/sitemap.xml` | `app/sitemap.ts` — 홈·`/blog`·모든 글 자동 포함 |
| `/llms.txt` | `public/llms.txt` — 기관 정보·프로그램·운영시간·위치·상담 링크·칼럼 링크를 AI 검색이 읽기 쉬운 텍스트로 정리 |
| `/og.png` | 1200×630 공유 미리보기 이미지 (`scripts/make-og.py` 로 생성) |
| `/icon.svg` | 파비콘 (세이지 잎사귀) |

### SEO / GEO

- `LocalBusiness` + `EducationalOrganization` JSON-LD (주소·전화·운영시간·프로그램·`sameAs`)
- `FAQPage` JSON-LD (화면 FAQ 6문항과 동일 내용)
- 글 상세 `Article` JSON-LD (제목·날짜·대표 이미지·발행자)
- canonical·OG·Twitter 카드 모두 `NEXT_PUBLIC_SITE_URL` 기준
- Pretendard Variable 셀프 호스팅(92개 유니코드 서브셋, `public/fonts/pretendard`) — 외부 폰트 요청 없음
- 모바일 하단 고정 상담 바(톡톡 상담·전화) + 모든 페이지 하단 동일 CTA 블록

### 폴더 구조

```
app/                 layout, 홈(page.tsx), blog, blog/[slug], robots.ts, sitemap.ts, icon.svg
components/          SiteHeader, SiteFooter, MobileCtaBar, ContactCta, FaqSection, BlogCard,
                     BlogFilter, PostBody, JsonLd, SectionHeading, Icons
content/posts/       글 Markdown 파일 (*.md) — 파일 1개 추가 = 글 1편 발행
lib/site.ts          기관 정보·프로그램·고민 체크·FAQ
lib/blog.ts          Markdown 글 읽기·정렬·슬러그 조회 (서버 전용)
lib/blogShared.ts    글 타입·날짜 포맷 (클라이언트 공용)
lib/seo/             site.ts(사이트 상수) · jsonld.ts(구조화 데이터)
public/images/blog/  글 대표·본문 이미지 (압축 JPEG)
public/og.png        공유 미리보기 이미지
public/llms.txt      AI 검색용 기관 소개 텍스트
scripts/make-og.py   OG 이미지 재생성 스크립트
tests/seo.test.ts    robots·sitemap·JSON-LD·금지 문구 자동 검사 (Vitest)
```

---

## 3. 로컬에서 실행하기

Node.js 18.18 이상이 필요합니다.

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck  # TypeScript 검사
npm run lint       # ESLint (0 errors / 0 warnings)
npm run test       # SEO·콘텐츠 자동 검사 (Vitest)
npm run build      # 프로덕션 빌드 (정적 페이지 생성 확인)
npm run start      # 빌드 결과로 실행 (기본 3000 포트)
```

OG 이미지를 다시 만들려면 (한글 폰트가 있는 환경):

```bash
python3 scripts/make-og.py [한글폰트.ttf] [배경사진.jpg]
# 기본: /usr/share/fonts/pickle-hwp/NotoSansCJKkr-Regular.ttf, public/images/blog/winter-prep-cover.jpg
```

---

## 4. Vercel 배포 (2단계)

### 1단계 — GitHub 저장소 연결

이 저장소는 GitHub `audifox1-ops/maljaramplace` (public)에 올라가 있습니다.
새로 만든 상태라면 [github.com/audifox1-ops/maljaramplace](https://github.com/audifox1-ops/maljaramplace) 이 보이는지만 확인해 주세요.

### 2단계 — Vercel 에서 Import

1. [vercel.com/new](https://vercel.com/new) → **Import Git Repository** → `audifox1-ops/maljaramplace` 선택
2. Framework Preset 은 **Next.js** 로 자동 인식됩니다. 빌드 명령(`next build`)·출력 설정은 그대로 두고 **Deploy** 클릭
3. 배포가 끝나면 `https://<프로젝트명>.vercel.app` 주소가 생깁니다. 이름을 바꾸지 않고 Deploy 하면 `https://maljaramplace.vercel.app` 이며, 기본값(`FALLBACK_SITE_URL`)도 이 주소로 맞춰 두었습니다.

### 배포 후 꼭 할 일 — 사이트 주소(환경변수) 설정

canonical·`og:image`·`sitemap.xml`·`robots.txt`·JSON-LD 주소가 모두 이 값 기준으로 만들어집니다.

1. Vercel 프로젝트 → **Settings → Environment Variables**
2. 이름 `NEXT_PUBLIC_SITE_URL`, 값 `https://<프로젝트명>.vercel.app` (커스텀 도메인을 연결하면 `https://그-도메인`) → Environments: Production 체크 → **Save**
3. **Deployments → 최신 배포 → ⋯ → Redeploy** (환경변수를 반영하려면 재배포 1회 필요)

### 커스텀 도메인 연결 (선택)

1. Vercel 프로젝트 → **Settings → Domains → Add** → 사용할 도메인 입력
2. 안내에 따라 도메인 등록기관에서 DNS 레코드 추가 (`A` 또는 `CNAME`)
3. 연결 후 `NEXT_PUBLIC_SITE_URL` 도 `https://그-도메인` 으로 바꾸고 Redeploy
4. `public/llms.txt` 의 홈페이지·칼럼 링크 세 곳(`https://maljaramplace.vercel.app/...`)도 같은 도메인으로 바꿔 주세요.

---

## 5. 새 글 추가하는 방법 (파일 1개 → 자동 발행)

1. `content/posts/` 에 `<영문-슬러그>.md` 파일을 하나 만듭니다. 파일 이름이 곧 주소 `/blog/<영문-슬러그>` 가 됩니다.
   (영문 소문자·숫자·하이픈만 사용, 예: `winter-reading-checklist.md`)
2. 파일 맨 위에 아래 frontmatter 를 넣고, 그 아래에 Markdown 본문을 씁니다.

```markdown
---
title: "글 제목 (지역·검색어를 앞에: 동래구 언어치료 | …)"
description: "목록·검색 결과·공유 카드에 보이는 1~2문장 요약"
category: "예비초등·읽기"      # /blog 필터 칩으로 자동 추가됩니다
publishedAt: "2026-12-24"     # YYYY-MM-DD
order: 3                      # 같은 날짜 글의 순서 (작을수록 먼저, 선택)
cover: "/images/blog/파일명.jpg"
coverAlt: "대표 이미지 설명 (AI 연출 이미지)"
aiNotice: true
tags: ["동래구언어치료", "온천동언어치료"]
---

첫 문단…

## 소제목

- [ ] 체크리스트 항목
- 일반 목록

![본문 이미지 설명 (AI 연출 이미지)](/images/blog/body-3.jpg)
```

3. 이미지는 `public/images/blog/` 에 넣습니다. 대표·목록 카드는 16:10 비율로 잘려 보이므로 1200×750~1200×900 정도를 권합니다.
   본문 이미지를 새로 넣으면 `components/PostBody.tsx` 의 `IMAGE_DIMENSIONS` 에 가로×세로를 한 줄 추가해 주세요(없으면 1200×800 로 표시).
4. `git add` → `git commit` → `git push` (또는 PR 생성 후 머지) 하면 Vercel 이 자동으로 다시 배포합니다.
   `/blog` 목록, `/blog/<슬러그>`, `sitemap.xml` 은 자동 반영되고, `public/llms.txt` 의 "칼럼·소식" 목록에는 링크 한 줄을 직접 추가하면 좋습니다.
5. 커밋 전에 `npm run test` 와 `npm run build` 를 한 번 돌려 주세요. 금지 문구가 들어가면 테스트가 잡아 줍니다.

### 글 쓸 때 지켜 주세요

- 확정 공식 정보(위 1번 표)만 씁니다. 전화 `051-791-0512`, 운영시간 `월~금 09:00~19:00 · 토 09:00~17:00 · 일요일 정기휴무`.
- 효과를 단정하거나 불안을 자극하는 표현(`완치`, `기적`, `골든타임`, `100%`, `치료 보장`)은 쓰지 않습니다.
- "아이마다 발달 속도와 개인차가 있습니다" 안내를 한 줄 넣습니다.
- 본문·대표 이미지가 AI 연출 이미지이면 `aiNotice: true` 와 alt 문구 `(AI 연출 이미지)` 를 유지합니다.
- 바우처(발달재활·교육청 치료지원 등)는 적용 범위가 확정되기 전까지 넣지 않습니다.

---

## 6. 검증 기록 (2026-12-24)

- `npm run typecheck` — 통과
- `npm run lint` — 0 errors / 0 warnings
- `npm run test` — 10개 테스트 통과 (robots·sitemap·JSON-LD·금지 문구·확정 정보)
- `npm run build` — 정적 생성 10/10 성공 (`/`, `/blog`, 글 2편, robots, sitemap 등)
- Playwright (360×800 모바일 / 1280×720 데스크톱): 홈·`/blog`·글 2편 가로 넘침 0px, 이미지 로드 정상(깨진 이미지 0), 금지 문구 0건, 콘솔 오류 0, FAQ 펼침·카테고리 필터 동작 확인
- 산출 스크린샷: `downloads/maljaramteo-site-home-360.png`, `downloads/maljaramteo-site-blog-360.png`, `downloads/maljaramteo-site-desktop-1280.png`, `downloads/maljaramteo-site-og.png`

---

© 2026 말자람터 언어심리연구소
