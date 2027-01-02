/**
 * 말자람터 언어심리연구소의 확정 공식 정보.
 * 홈·칼럼·JSON-LD·llms.txt·테스트가 모두 이 한 곳의 값을 쓴다.
 * 모든 문구는 2026-12-24 기준 확정 값이며, 출처 없는 수치·과장 표현·구 번호는 넣지 않는다.
 */

export const INSTITUTION = {
  name: '말자람터 언어심리연구소',
  shortName: '말자람터',
  kind: '언어심리연구소',
  phone: '051-791-0512',
  phoneHref: 'tel:051-791-0512',
  address: '부산 동래구 금강로 27, 2층 (온천동)',
  addressFull: '부산광역시 동래구 금강로 27, 2층 (온천동)',
  addressCountry: 'KR',
  addressRegion: '부산광역시',
  addressLocality: '동래구',
  streetAddress: '금강로 27, 2층',
  landmarks: '온천초등학교 바로 옆 · 명륜역 5번 출구 도보 약 629m',
  parking: '건물 1층 카스토리 뒤 주차 가능',
  career: '15년 이상 경력 언어재활사',
  award: '2026 로컬어워즈 동래구 우수 언어심리센터',
  instagram: '@slp_seo_mom',
} as const;

export const HOURS = {
  weekdays: '월~금 09:00~19:00',
  saturday: '토 09:00~17:00',
  sunday: '일요일 정기휴무',
  summary: '월~금 09:00~19:00 · 토 09:00~17:00 · 일요일 정기휴무',
  note: '점심시간 구분 없이 연속 운영합니다.',
} as const;

export const LINKS = {
  talktalk: 'https://naver.me/FxCBwRgO',
  blog: 'https://blog.naver.com/audifox',
  place: 'https://naver.me/FxCBwRgO',
} as const;

/** 히어로 아래 신뢰 포인트 3개 */
export const TRUST_POINTS = [
  {
    title: '15년 이상 경력 언어재활사',
    description: '직접 1:1 중재와 부모 상담을 진행합니다.',
  },
  {
    title: '2026 로컬어워즈',
    description: '동래구 우수 언어심리센터로 선정되었습니다.',
  },
  {
    title: '온천초 바로 옆 · 명륜역 5번 출구',
    description: '도보 약 629m, 건물 1층 카스토리 뒤 주차 가능합니다.',
  },
] as const;

/**
 * 언론 보도·선정 소식 항목.
 * url 은 기사 원문 주소가 확인된 뒤에만 채운다. 비어 있으면 화면에서 '기사 원문 보기' 버튼을 숨긴다.
 */
export interface PressItem {
  outlet: string;
  date: string;
  title: string;
  summary: string;
  image?: string;
  imageAlt?: string;
  url?: string;
}

/** 언론 보도·선정 소식 (2026-09-04 베스트타임즈 기사 캡처에서 확인된 제목·날짜만 사용) */
export const PRESS_ITEMS: PressItem[] = [
  {
    outlet: '베스트타임즈',
    date: '2026-09-04',
    title:
      '말자람터 언어심리연구소, 2026 동래구 우수 언어심리센터로 선정...언어 너머 마음까지 살피는 발달 지원',
    summary:
      '2026 로컬어워즈 동래구 우수 언어심리센터로 선정된 소식이 베스트타임즈에 보도되었습니다. 언어·인지·심리·놀이를 함께 살피는 발달 지원을 소개합니다.',
    image: '/images/center/director-desk.jpg',
    imageAlt: '말자람터 언어심리연구소 상담실에서 자료를 살피는 모습',
    url: undefined,
  },
];

/** 고민별 체크 섹션 3개 */
export const CONCERNS = [
  {
    tag: '영유아·유아',
    title: '말이 늦은 아이',
    items: [
      '또래보다 말이 늦고 표현하는 단어가 적어요',
      '하고 싶은 말을 말로 못 해서 울거나 떼로 표현해요',
      '발음이 어눌하거나 문장이 잘 이어지지 않아요',
    ],
  },
  {
    tag: '만 5~6세·초등 저학년',
    title: '읽기와 이해가 막히는 예비초등',
    items: [
      '한글은 읽는데, 읽고 나면 무슨 내용인지 말하지 못해요',
      '질문에 답할 때 핵심을 놓치거나 엉뚱하게 대답해요',
      '긴 문장을 끝까지 듣고 이해하기 어려워해요',
    ],
  },
  {
    tag: '화용·사회성',
    title: '친구·감정 표현이 서툰 아이',
    items: [
      '집에서는 재잘거리는데 유치원·친구 앞에서는 입을 닫아요',
      '속상할 때 말로 표현하기보다 울거나 입을 다물어요',
      '차례·규칙을 두고 친구와 자주 부딪혀요',
    ],
  },
] as const;

/** 프로그램 4카드 */
export const PROGRAMS = [
  {
    title: '1:1 언어·인지·화용 중재',
    description:
      '언어 이해와 표현, 인지, 상황에 맞게 주고받는 화용언어, 사회성을 아이의 수준에 맞춰 1:1로 진행합니다.',
    tags: ['언어', '인지', '화용', '사회성'],
  },
  {
    title: '심리·놀이 치료',
    description:
      '놀이와 감정 카드, 교구 활동으로 마음의 긴장을 풀고 정서와 상호작용을 함께 살핍니다. 현재 운영 중입니다.',
    tags: ['심리', '놀이'],
  },
  {
    title: '짝수업',
    description:
      '또래와 함께 실제 대화 상황을 연습하며 차례 지키기, 감정 표현, 갈등 해결을 경험합니다.',
    tags: ['또래', '사회성'],
  },
  {
    title: '객관적 평가·부모 상담',
    description:
      '검사와 관찰로 아이의 현재 수준을 확인하고, 결과를 이해하기 쉽게 설명드리며 집에서 해볼 수 있는 방법을 안내합니다.',
    tags: ['평가', '부모 상담'],
  },
] as const;

/** 자주 묻는 질문 6개 (FAQPage JSON-LD 와 같은 내용) */
export const FAQ = [
  {
    question: '어떤 아이들이 주로 오나요?',
    answer:
      '영유아부터 청소년까지, 말이 늦거나 발음·표현이 어눌한 아이, 읽기와 이해가 더딘 예비초등, 또래 관계와 감정 표현이 서툰 아이가 주로 방문합니다. 1:1 언어·인지·화용·사회성 중재와 심리·놀이 치료, 짝수업을 운영합니다.',
  },
  {
    question: '운영시간은 어떻게 되나요?',
    answer:
      '월~금 09:00~19:00, 토 09:00~17:00 운영하며 일요일은 정기휴무입니다. 점심시간 구분 없이 연속으로 운영합니다.',
  },
  {
    question: '상담은 어떻게 신청하나요?',
    answer:
      "네이버 플레이스 '톡톡 문의'(https://naver.me/FxCBwRgO) 또는 전화 051-791-0512로 문의하시면 됩니다. 수업 중에는 전화 연결이 어려울 수 있어 문자나 톡톡으로 남겨 주시면 확인 후 연락드립니다.",
  },
  {
    question: '주차는 가능한가요?',
    answer: '네, 건물 1층 카스토리 뒤에 주차할 수 있습니다.',
  },
  {
    question: '위치는 어디인가요?',
    answer:
      '부산 동래구 금강로 27, 2층(온천동)으로 온천초등학교 바로 옆이며, 명륜역 5번 출구에서 도보 약 629m 거리입니다.',
  },
  {
    question: '첫 상담에서는 무엇을 하나요?',
    answer:
      '아이의 언어 이해·표현 수준과 정서·인지 특성을 객관적인 검사와 관찰로 살핀 뒤, 부모님과 함께 아이에게 맞는 목표와 방향을 정합니다. 아이마다 발달 속도와 개인차가 있으므로, 지금 필요한 것이 조금 더 기다려 주는 일인지 방향 잡기인지 함께 이야기 나눕니다.',
  },
] as const;

export const DISCLAIMER =
  '본 홈페이지의 내용은 일반적인 정보 제공을 위한 것으로, 아이마다 발달 속도와 개인차가 있습니다.';

export const AI_IMAGE_NOTICE = '본 홈페이지의 일부 이미지는 이해를 돕기 위한 AI 연출 이미지입니다.';

export const PRIVACY_NOTICE =
  '상담 과정에서 알게 된 개인정보는 상담 목적 외에 사용하지 않습니다.';
