export type LocalizedText = { ko: string; en: string };

export type ProjectSlug = "ieum" | "ez-system" | "bogam" | "citychat";

export type FilterTag = "team" | "solo" | "commercial";

export interface SpecField {
  label: LocalizedText;
  value: LocalizedText;
}

export interface StatItem {
  value: string;
  label: LocalizedText;
}

export interface ProblemCard {
  label: LocalizedText;
  body: LocalizedText;
}

export interface OverviewQuote {
  quote: LocalizedText;
  source?: LocalizedText;
}

export interface KeyFeature {
  label: LocalizedText;
  body: LocalizedText;
}

export interface TroubleshootingItem {
  problem: LocalizedText;
  solution: LocalizedText;
}

export interface DetailImage {
  src: string;
  alt: LocalizedText;
}

export interface ScrollerScreen {
  image: string;
  label: LocalizedText;
}

export interface Project {
  slug: ProjectSlug;
  order: number;
  filterTags: FilterTag[];
  name: string;
  year: string;
  period: string;
  kicker: LocalizedText;

  // Home page "Selected work" row
  homeRoleLine: LocalizedText;
  homeBlurb: LocalizedText;
  homeHighlightStack: string[];
  homeImages: [string, string];

  // Work list page row
  workRoleLine: LocalizedText;
  oneLiner: LocalizedText;

  // Detail page
  summary: LocalizedText;
  specSheet: SpecField[];
  heroImage: string;
  overviewQuote?: OverviewQuote;
  overviewTagline?: LocalizedText;
  problemIntro: LocalizedText;
  overviewMeta?: LocalizedText;
  problemCards?: ProblemCard[];
  whatIDidIntro?: LocalizedText;
  whatIDidBullets: LocalizedText[];
  keyFeatures?: KeyFeature[];
  detailImages: DetailImage[];
  stats: StatItem[];
  learnings: LocalizedText;
  techStackPrinciple?: LocalizedText;
  troubleshooting?: TroubleshootingItem[];
  deployment?: LocalizedText;
  stack: string[];
  scrollerScreens: ScrollerScreen[];
  /** CSS aspect-ratio for scrollerScreens tiles (e.g. "375 / 812"). Defaults to phone aspect if unset. */
  scrollerAspect?: string;
  links: { github?: string; live?: string };
}

export const projects: Project[] = [
  {
    slug: "ieum",
    order: 1,
    filterTags: ["team"],
    name: "이음",
    year: "2026",
    period: "2026.06.22 – 07.21 (5주)",
    kicker: {
      ko: "Project 01 · 프론트엔드 전담 · 2026.06.22 – 07.21 (5주)",
      en: "Project 01 · Frontend (solo) · Jun 22 – Jul 21, 2026 (5wks)",
    },
    homeRoleLine: {
      ko: "위치 기반 외국인 커뮤니티 플랫폼 · 프론트엔드 전담",
      en: "Location-based community platform for foreigners · Frontend (solo)",
    },
    homeBlurb: {
      ko: "19개 도메인 · 약 46,500 LOC를 혼자 설계·구현. 인증·실시간 채팅·지도·모임/질문/친구.",
      en: "Designed and built 19 domains solo, ~46,500 LOC. Auth, realtime chat, map, meetups/Q&A/friends.",
    },
    homeHighlightStack: ["Next.js 16", "STOMP", "Leaflet"],
    homeImages: ["", ""],
    workRoleLine: {
      ko: "프론트엔드 전담 · 신한 스퀘어브릿지 청년 해커톤 3기 · 혁신상",
      en: "Frontend (solo) · Shinhan Squarebridge Youth Hackathon S3 · Innovation Award",
    },
    oneLiner: {
      ko: "위치 기반 외국인 커뮤니티 플랫폼 — 지도·모임·질문·실시간 채팅",
      en: "Location-based community platform for foreigners — map, meetups, Q&A, realtime chat",
    },
    summary: {
      ko: "한국에 사는 외국인이 동네에서 사람과 정보를 찾는 위치 기반 커뮤니티 플랫폼.",
      en: "A location-based community platform for foreigners in Korea to find people and information nearby.",
    },
    specSheet: [
      { label: { ko: "Role", en: "Role" }, value: { ko: "프론트엔드 전담", en: "Frontend (solo)" } },
      { label: { ko: "Period", en: "Period" }, value: { ko: "2026.06.22 – 07.21 (5주)", en: "2026.06.22 – 07.21 (5wks)" } },
      { label: { ko: "Context", en: "Context" }, value: { ko: "스퀘어브릿지 해커톤 3기", en: "Squarebridge Hackathon S3" } },
      { label: { ko: "Scale", en: "Scale" }, value: { ko: "19개 도메인 · 474파일 · 약 46,500 LOC (팀 전체의 74.5%)", en: "19 domains · 474 files · ~46,500 LOC (74.5% of team total)" } },
      { label: { ko: "Award", en: "Award" }, value: { ko: "혁신상 (9팀 중 3위)", en: "Innovation Award (3rd of 9 teams)" } },
    ],
    heroImage: "work/ieum/hero.png",
    overviewQuote: {
      quote: {
        ko: "아무리 준비해도 모르는 문제는 항상 남아요. 그래서 도와줄 사람이 있는 게 가장 중요해요.",
        en: "No matter how much you prepare, there's always something you don't know. That's why having someone to help is what matters most.",
      },
      source: { ko: "저희가 만난 한 인터뷰이", en: "an interviewee we spoke with" },
    },
    overviewTagline: {
      ko: "이음은 국내에 있는 외국인과 한국인을 지도 위에서 잇는, 위치 기반 소통 플랫폼입니다.",
      en: "Ieum connects foreigners and Koreans in Korea on a map — a location-based communication platform.",
    },
    problemIntro: {
      ko: "외국인 29명 설문과 장기체류자 심층 인터뷰 결과, 이들에게 필요했던 건 정보가 아니라 필요한 순간 옆에서 물어볼 수 있는 사람이었습니다. 이음은 이 문제를 지도 기반 질문·답변과 오프라인 모임으로 해결합니다. (구체적인 기능은 아래 '주요 기능' 참고)",
      en: "A survey of 29 foreign residents and in-depth interviews with long-term residents showed that what they needed wasn't information — it was someone nearby to ask at the moment they needed it. Ieum solves this with map-based Q&A and offline meetups. (See \"Key Features\" below for specifics.)",
    },
    overviewMeta: {
      ko: "신한 스퀘어브릿지 청년 해커톤 3기 출품작으로, 스타트업 예스퓨처를 기업 파트너로 2026년 6월 22일 – 7월 21일(5주) 개발을 진행했습니다. 팀 파브리(FiBri) — FE 1명 · BE 2명 · 디자이너 1명.",
      en: "An entry for Shinhan Squarebridge Youth Hackathon Season 3, built with startup YesFuture as the corporate partner: development ran Jun 22–Jul 21, 2026 (5 weeks). Team FiBri — 1 FE · 2 BE · 1 designer.",
    },
    whatIDidIntro: {
      ko: "인증·실시간 채팅·지도·모임/질문/친구·알림·관리자까지 19개 도메인 단독 설계·구현 (본인 커밋 720개·병합 PR 207개, 전체의 74.5%)",
      en: "Designed and built 19 domains solo — auth, realtime chat, map, meetups/Q&A/friends, notifications, admin (720 commits, 207 merged PRs — 74.5% of the project total)",
    },
    keyFeatures: [
      {
        label: { ko: "지도 홈", en: "Map home" },
        body: {
          ko: "Leaflet + MapLibre GL + supercluster 기반 지도에 모임·질문 핀 오버레이·클러스터링, 내 위치 따라가기(follow-me), 장소 검색·역지오코딩.",
          en: "A Leaflet + MapLibre GL + supercluster map overlaying meetup and Q&A pins with clustering, a follow-me mode for live location, and place search with reverse geocoding.",
        },
      },
      {
        label: { ko: "모임(Meetup)", en: "Meetup" },
        body: {
          ko: "생성·참여·강퇴·마감·취소, 참여 시 그룹 채팅방·캘린더 자동 연동.",
          en: "Create, join, remove members, close, and cancel meetups — joining auto-links a group chat room and calendar entry.",
        },
      },
      {
        label: { ko: "질문(Q&A)", en: "Q&A" },
        body: {
          ko: "질문 작성 시 AI가 먼저 답변하고, 사람 답변을 추가로 등록·채택, 답변자와 1:1 꼬리질문 채팅.",
          en: "AI answers first when a question is posted; human answers can then be added and accepted, with 1:1 follow-up chat with the answerer.",
        },
      },
      {
        label: { ko: "실시간 채팅", en: "Realtime chat" },
        body: {
          ko: "STOMP/WebSocket 기반 그룹·1:1 채팅, 공지 고정, 말풍선 그룹핑.",
          en: "STOMP/WebSocket-based group and 1:1 chat, pinned announcements, and message-bubble grouping.",
        },
      },
      {
        label: { ko: "친구·알림", en: "Friends & notifications" },
        body: {
          ko: "초성 검색 친구 추가, SSE 실시간 알림 + Web Push.",
          en: "Add friends via Korean initial-consonant search, with SSE realtime notifications plus Web Push.",
        },
      },
      {
        label: { ko: "다국어(i18n)", en: "i18n" },
        body: {
          ko: "한국어·영어·일본어·중국어·베트남어·태국어·러시아어 7개 언어 지원.",
          en: "Supports 7 languages — Korean, English, Japanese, Chinese, Vietnamese, Thai, and Russian.",
        },
      },
      {
        label: { ko: "PWA", en: "PWA" },
        body: {
          ko: "홈 화면 설치, 백그라운드 Web Push.",
          en: "Home-screen install and background Web Push notifications.",
        },
      },
    ],
    whatIDidBullets: [
      {
        ko: "Axios 인터셉터로 CSRF·토큰 리프레시를 인프라 계층으로 내리고, refresh Promise 싱글턴(dedup)을 두어 동시 401 시 refresh 호출 **6 → 1회 (-83%)**, 세션 강제 로그아웃 **6 → 0건**.",
        en: "Moved CSRF and token-refresh handling into an Axios interceptor at the infrastructure layer, and added a singleton refresh promise (dedup) so concurrent 401s no longer each trigger their own refresh — refresh calls **6 → 1 (-83%)**, forced session logouts **6 → 0**.",
      },
      {
        ko: "검색 입력에 300ms 디바운스를 적용하고 요청을 코얼레싱해 검색 API 호출 **9 → 1회 (-89%)**.",
        en: "Applied a 300ms debounce to search input and coalesced requests, cutting search API calls **9 → 1 (-89%)**.",
      },
      {
        ko: "인증 가드를 쿠키 확인(1층) + 서버 검증(2층) 2단계로 설계해 화면 이동당 인증 왕복 **1 → 0회**.",
        en: "Designed the auth guard as two layers — cookie check first, server verification second — cutting the auth round trip per navigation **1 → 0**.",
      },
      {
        ko: "외국인 사용자를 위한 7개 언어 i18n 구조를 자체 설계하고, 하드코딩 한글 제거를 팀 규칙으로 문서화.",
        en: "Designed a 7-language i18n structure from scratch for foreign users, and documented removing hardcoded Korean strings as a team rule.",
      },
      {
        ko: "STOMP/WebSocket 기반 실시간 채팅과 Leaflet 지도를 도메인별 상태(TanStack Query · Zustand)로 분리.",
        en: "Separated STOMP/WebSocket realtime chat and the Leaflet map into per-domain state (TanStack Query · Zustand).",
      },
      {
        ko: "**Supercluster 기반 핀 클러스터링**으로 지도 위 모임·질문 핀의 초기 렌더 개수를 **93% 감소**.",
        en: "Applied **Supercluster-based pin clustering** to the map, cutting the initial render count of meetup/Q&A pins by **93%**.",
      },
      {
        ko: "채팅 뮤테이션의 캐시 무효화 범위를 전체 채팅 쿼리에서 **목록 + 해당 방 1~2개 키**로 좁혀, 읽음 처리 시 무효화 대상을 **95% 축소**하고 무관한 화면의 불필요한 리렌더를 제거.",
        en: "Narrowed chat-mutation cache invalidation from the entire chat query set to **just the list plus the affected room's 1–2 keys**, cutting the invalidation target on read-receipts by **95%** and removing unnecessary re-renders in unrelated screens.",
      },
    ],
    detailImages: [],
    stats: [
      { value: "474", label: { ko: "파일", en: "files" } },
      { value: "~46,500", label: { ko: "LOC", en: "LOC" } },
      { value: "19", label: { ko: "도메인", en: "domains" } },
      { value: "30+", label: { ko: "계약 테스트", en: "contract tests" } },
    ],
    learnings: {
      ko: "9팀이 참가한 신한 스퀘어브릿지 청년 해커톤 3기에서 혁신상(3위). 19개 도메인·474파일·약 46,500 LOC 규모까지 커지면서, 혼자 맡은 범위가 넓을수록 인증·요청 계층을 먼저 표준화해야 화면 개발이 빨라진다는 걸 배웠습니다.",
      en: "Won the Innovation Award (3rd place) among 9 teams at Shinhan Squarebridge Youth Hackathon Season 3. As the codebase grew to 19 domains, 474 files, and ~46,500 LOC, I learned that the wider the scope one person owns, the more building screens speeds up once the auth and request layers are standardized first.",
    },
    techStackPrinciple: {
      ko: "도메인 19개(admin, chat, map, meetup, question…)로 코드를 분리하고, 각 도메인에 어댑터 레이어를 둬 백엔드 DTO 변경이 UI로 전파되지 않도록 격리하는 걸 원칙으로 삼았습니다.",
      en: "Split the code into 19 domains (admin, chat, map, meetup, question, …), each with its own adapter layer isolating the UI from backend DTO changes.",
    },
    troubleshooting: [
      {
        problem: {
          ko: "동시 401 요청이 세션 전체를 폭파시키는 문제",
          en: "Concurrent 401s were blowing up the entire session",
        },
        solution: {
          ko: "토큰 만료 시 한 화면의 여러 쿼리가 동시에 401을 받아 각자 /auth/refresh를 호출하면, 백엔드의 토큰 재사용 탐지가 이를 탈취 시도로 오인해 세션 전체를 무효화했습니다. 진행 중인 refresh Promise를 모듈 스코프 싱글턴으로 공유(dedup)해 최초 401만 refresh를 발사하고 나머지는 같은 Promise를 기다린 뒤 재시도하도록 바꿨습니다. 병렬 6요청 재현 실행 기준 refresh 호출 **6 → 1회(-83%)**, 강제 로그아웃 **6 → 0건**.",
          en: "When the token expired, several queries on one screen would each get a 401 and call /auth/refresh independently — the backend's token-reuse detection mistook this for a theft attempt and invalidated the whole session. I shared the in-flight refresh Promise as a module-scope singleton (dedup), so only the first 401 fires a refresh while the rest await the same Promise and retry after. Reproduced with 6 parallel requests: refresh calls **6 → 1 (-83%)**, forced logouts **6 → 0**.",
        },
      },
      {
        problem: {
          ko: "STOMP WebSocket이 Next.js rewrite를 타지 못하는 문제",
          en: "STOMP WebSocket couldn't ride the Next.js rewrite",
        },
        solution: {
          ko: "REST는 next.config rewrite로 same-origin 프록시했지만, WebSocket 업그레이드는 rewrite 매처 대상이 아니라 채팅 연결만 실패했습니다. 백엔드에 직접 연결하고 인증은 핸드셰이크 시 함께 전송되는 쿠키로 처리하는 방식으로 전환, reconnectDelay와 하트비트로 끊김을 자동 복구하게 했습니다.",
          en: "REST traffic was proxied same-origin via next.config rewrite, but the WebSocket upgrade isn't matched by rewrites, so only the chat connection failed. I switched to connecting straight to the backend, authenticating with the cookie already sent along on handshake, and added reconnectDelay plus heartbeats to auto-recover from drops.",
        },
      },
      {
        problem: {
          ko: "검색 입력의 과도한 API 호출",
          en: "Search input was firing far too many API calls",
        },
        solution: {
          ko: "지도 장소 검색에서 키스트로크마다 요청이 나가 특히 한글 IME 조합 특성상 요청이 더 늘었습니다. 화면 필터링은 매 입력에 즉시 반응하되 서버 요청만 300ms 디바운스로 코얼레싱해, \"강남역\" 입력 기준 검색 API 호출 **9 → 1회(-89%)**로 줄였습니다.",
          en: "Map place search fired a request per keystroke, and Korean IME composition made it worse. I kept on-screen filtering instant on every input but coalesced server requests with a 300ms debounce, cutting search API calls **9 → 1 (-89%)** when typing \"강남역\".",
        },
      },
      {
        problem: {
          ko: "모바일에서만 로그인한 사용자가 게스트로 오인되는 문제",
          en: "Logged-in users were misidentified as guests, only on mobile",
        },
        solution: {
          ko: "데스크톱은 정상인데 모바일에서만 로그인 상태가 게스트로 잘못 인식됐습니다. 로그인 판별을 클라이언트 상태·타이밍에 의존한 탓에 모바일의 쿠키 전송·하이드레이션 타이밍 편차에서 어긋났고, API 요청 오리진이 어긋나 쿠키가 아예 실리지 않는 경우까지 있었습니다. 판별 기준을 서버로 재정비하고 API 요청을 same-origin 프록시로 전환해 쿠키 전송 오리진 불일치를 제거했습니다.",
          en: "Desktop worked fine, but mobile alone misread logged-in users as guests. The check relied on client-side state and timing, which drifted with mobile's cookie-delivery and hydration timing — sometimes the cookie wasn't even attached because the API origin didn't match. I moved the check to the server and switched API requests to a same-origin proxy, removing the cross-origin cookie mismatch.",
        },
      },
    ],
    deployment: {
      ko: "Next.js static export를 Spring 서버에서 정적 서빙하고, PR마다 Vercel 프리뷰로 확인 후 병합하는 구조로 운영했습니다. 프로덕션 빌드 기준 34개 라우트, 정적 페이지 37개를 3초대에 컴파일합니다.",
      en: "Served the Next.js static export from a Spring server, verifying every PR with a Vercel preview before merging. The production build compiles 34 routes and 37 static pages in about 3 seconds.",
    },
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript 5",
      "TanStack Query v5",
      "Zustand",
      "STOMP/WebSocket",
      "Leaflet",
      "MapLibre GL",
      "supercluster",
      "Axios",
      "Tailwind CSS v4",
      "shadcn/ui",
      "i18n",
      "es-hangul",
      "PWA",
    ],
    scrollerScreens: [
      { image: "work/ieum/map-overview.png", label: { ko: "지도 - 전체보기", en: "Map — overview" } },
      {
        image: "work/ieum/map-question-popup.png",
        label: { ko: "지도 - 질문 상세 팝업", en: "Map — question detail popup" },
      },
      {
        image: "work/ieum/map-create-menu.png",
        label: { ko: "지도 - 만들기 메뉴", en: "Map — create menu" },
      },
      {
        image: "work/ieum/list-meetup-popup.png",
        label: { ko: "리스트 - 모임 상세 팝업", en: "List — meetup detail popup" },
      },
      { image: "work/ieum/list-overview.png", label: { ko: "리스트 - 전체보기", en: "List — overview" } },
      {
        image: "work/ieum/question-detail.png",
        label: { ko: "질문 상세 - AI답변", en: "Question detail — AI answer" },
      },
      { image: "work/ieum/meetup-create-form.png", label: { ko: "모임 만들기 폼", en: "Create meetup form" } },
      { image: "work/ieum/chat-group.png", label: { ko: "채팅 - 그룹채팅", en: "Chat — group chat" } },
      { image: "work/ieum/schedule-calendar.png", label: { ko: "일정 관리 - 캘린더", en: "Schedule — calendar" } },
      { image: "work/ieum/friends-list.png", label: { ko: "친구 목록", en: "Friends list" } },
      { image: "work/ieum/language-select.png", label: { ko: "언어 설정", en: "Language settings" } },
    ],
    links: {},
  },
  {
    slug: "ez-system",
    order: 2,
    filterTags: ["solo", "commercial"],
    name: "EZ System",
    year: "2026",
    period: "2026.06.09 – 06.30 (3주)",
    kicker: {
      ko: "Project 02 · 풀스택 · 개인 · 2026.06.09 – 06.30 (3주)",
      en: "Project 02 · Full-stack · Solo · Jun 9 – 30, 2026 (3wks)",
    },
    homeRoleLine: {
      ko: "멀티테넌트 급식 만족도 조사 · 상용 납품",
      en: "Multi-tenant meal-satisfaction survey · Commercial delivery",
    },
    homeBlurb: {
      ko: "기획부터 배포까지 단독. 3개 급식 현장에서 실제 운영 중.",
      en: "Solo from planning to deployment. Live in operation at 3 cafeterias.",
    },
    homeHighlightStack: ["Prisma 7", "Neon", "Vercel"],
    homeImages: ["work/ez-system/hero.png", "work/ez-system/superadmin-orgs.png"],
    workRoleLine: {
      ko: "풀스택 · 개인 · (주)이지시스템 상용 납품",
      en: "Full-stack · solo · Commercial delivery to EZ System Inc.",
    },
    oneLiner: {
      ko: "키오스크 기반 멀티테넌트 급식 만족도 조사 시스템",
      en: "Kiosk-based multi-tenant meal-satisfaction survey system",
    },
    summary: {
      ko: "급식 현장마다 따로 만들 필요 없는 설문 시스템 — 키오스크에서 바로 응답을 받는 멀티테넌트 급식 만족도 조사 시스템. (주)이지시스템에 상용 납품해 운영 중.",
      en: "A survey system you don't need to rebuild for every cafeteria — a multi-tenant meal-satisfaction survey system that takes responses directly on a kiosk. Delivered commercially to EZ System Inc. and in operation.",
    },
    specSheet: [
      { label: { ko: "Role", en: "Role" }, value: { ko: "기획·설계·개발·배포 전담", en: "Planning · design · dev · deployment (solo)" } },
      { label: { ko: "Period", en: "Period" }, value: { ko: "2026.06.09 – 06.30 (3주)", en: "2026.06.09 – 06.30 (3wks)" } },
      { label: { ko: "Client", en: "Client" }, value: { ko: "(주)이지시스템 → 가람푸드", en: "EZ System Inc. → Garam Food" } },
      { label: { ko: "Scale", en: "Scale" }, value: { ko: "7개 도메인 · 60파일 · 약 5,900 LOC", en: "7 domains · 60 files · ~5,900 LOC" } },
      { label: { ko: "Live sites", en: "Live sites" }, value: { ko: "급식 현장 3곳 운영 중", en: "3 cafeterias in live operation" } },
    ],
    heroImage: "work/ez-system/hero.png",
    problemIntro: {
      ko: "급식 만족도는 현장에서 그 자리에 즉시, 손실 없이 모아야 다음 식단에 반영할 수 있습니다. 하지만 현장이 늘어날 때마다 코드를 복제하면 운영이 무너지고, 급식소는 네트워크가 끊기는 일이 잦으며, 서버리스 배포 환경(UTC)과 한국 시간의 차이로 조식·중식·석식이 잘못 분류되는 문제까지 있었습니다. 학교별 전용 URL 키오스크와 관리자 대시보드로 이 문제를 해결했습니다.",
      en: "Meal-satisfaction feedback only helps if it's captured on the spot, without loss, so it can feed back into the next menu. But cloning the codebase for every new site would break operations as sites grew, cafeteria networks dropped out often, and the gap between the serverless deploy environment (UTC) and Korean local time was misclassifying breakfast, lunch, and dinner. I solved this with a dedicated kiosk URL per school and an admin dashboard.",
    },
    whatIDidIntro: {
      ko: "7개 도메인(School/Admin/Menu/Survey/Question/Answer/Response)을 기획부터 배포까지 단독 설계·구현",
      en: "Designed and built 7 domains solo (School/Admin/Menu/Survey/Question/Answer/Response), owning everything from planning to deployment",
    },
    keyFeatures: [
      {
        label: { ko: "키오스크", en: "Kiosk" },
        body: {
          ko: "학교별 전용 URL(/[school]), KST 기준 식사 유형 자동 판별, 조건부 후속 질문, 운영 시간 외 접근 차단.",
          en: "A dedicated URL per school (`/[school]`), automatic meal-type detection on KST, conditional follow-up questions, and blocking access outside operating hours.",
        },
      },
      {
        label: { ko: "설문 빌더", en: "Survey builder" },
        body: {
          ko: "드래그앤드롭으로 문항 순서를 바꾸는 관리자용 설문 편집기.",
          en: "An admin survey editor with drag-and-drop question reordering.",
        },
      },
      {
        label: { ko: "메뉴 캘린더", en: "Menu calendar" },
        body: {
          ko: "날짜별 급식 메뉴를 등록·조회하는 캘린더 뷰.",
          en: "A calendar view for registering and viewing the meal menu by date.",
        },
      },
      {
        label: { ko: "결과 대시보드", en: "Results dashboard" },
        body: {
          ko: "Recharts 기반으로 만족도 응답을 집계·시각화.",
          en: "Aggregates and visualizes satisfaction responses with Recharts.",
        },
      },
      {
        label: { ko: "Excel 내보내기", en: "Excel export" },
        body: {
          ko: "xlsx(SheetJS)로 응답 데이터를 엑셀 파일로 내보내기.",
          en: "Exports response data to Excel via xlsx (SheetJS).",
        },
      },
      {
        label: { ko: "슈퍼어드민", en: "Super-admin" },
        body: {
          ko: "다중 단체 등록, 동일 이메일의 다중 소속(여러 현장 관리)을 지원.",
          en: "Registers multiple organizations and supports one email belonging to multiple sites.",
        },
      },
    ],
    whatIDidBullets: [
      {
        ko: "Vercel(UTC) ↔ KST 시차로 인한 식사 유형 오분별을 **getKSTMinutes 단일 유틸**로 정리 — 오분별 **100 → 0%**.",
        en: "Fixed meal-type misclassification from the Vercel(UTC)↔KST gap with a single **`getKSTMinutes` utility** — misclassification **100 → 0%**.",
      },
      {
        ko: "localStorage 미전송 큐(retryPending) + 자동 재전송을 붙여 네트워크 단절 상황에서도 응답 유실률 **0%** 달성 (60% 실패율 시뮬레이션 20건 중 유실 0건).",
        en: "Added a localStorage unsent-response queue (`retryPending`) with automatic resend, keeping response loss at **0%** even through network outages (0 of 20 lost in a 60%-failure-rate simulation).",
      },
      {
        ko: "Optimistic UI를 도입해 제출 후 체감 대기시간을 실측 서버 왕복 **919ms → 150ms(약 6배 단축)**로 줄임.",
        en: "Introduced optimistic UI, cutting the perceived wait after submitting from a measured **919ms server round trip to 150ms (about 6x)**.",
      },
      {
        ko: "실 운영 데이터 기준 누적 응답 **3,500건**을 처리 중이며(최다 학교 1건 기준 1,592건), 결과 대시보드의 Excel 내보내기 쿼리는 실측 **862ms**로 수기 집계 추정(약 80분) 대비 **약 5,500배** 단축.",
        en: "Currently processing **3,500 cumulative survey responses** in production (1,592 at the busiest single school), and the results-dashboard export query runs in a measured **862ms** — roughly **5,500x** faster than the ~80-minute estimate for manual tallying.",
      },
      {
        ko: "NextAuth의 Edge Runtime 비호환 문제를 **auth.config.ts / lib/auth.ts split config** 패턴 + 레이아웃 레벨 권한검증으로 해결.",
        en: "Resolved NextAuth's Edge Runtime incompatibility with a **`auth.config.ts` / `lib/auth.ts` split-config** pattern plus layout-level authorization checks.",
      },
      {
        ko: "Prisma self-relation(Question.parentQuestionId)으로 조건부 후속질문을, Menu 복합 유니크 제약으로 중복 메뉴 등록 차단을 **데이터베이스 레벨**에서 설계.",
        en: "Modeled conditional follow-up questions with a Prisma self-relation (`Question.parentQuestionId`) and blocked duplicate menu entries with a composite unique constraint — both enforced **at the database level**.",
      },
      {
        ko: "**app/[school] 동적 라우팅** 기반 멀티테넌트 아키텍처로 3개 현장이 코드 **100%** 공유 — 신규 단체 온보딩이 배포(40.6초) 대신 **DB 등록(124ms)만**으로 끝남.",
        en: "Built multi-tenancy from a single codebase using **`app/[school]` dynamic routing** — all 3 sites share **100%** of the code, and onboarding a new site takes **DB registration (124ms) instead of a deploy (40.6s)**.",
      },
    ],
    detailImages: [
      { src: "work/ez-system/survey-builder.png", alt: { ko: "설문 빌더 — 조건부 질문 설정", en: "Survey builder — conditional question setup" } },
      { src: "work/ez-system/org-settings.png", alt: { ko: "단체 설정 — 운영 시간대", en: "Org settings — operating hours" } },
    ],
    stats: [
      { value: "3곳", label: { ko: "운영 중인 현장", en: "sites in operation" } },
      { value: "40.6s→124ms", label: { ko: "온보딩 (배포→DB 등록)", en: "onboarding (deploy→DB entry)" } },
      { value: "0%", label: { ko: "응답 유실률", en: "response loss rate" } },
      { value: "100→0%", label: { ko: "식사 유형 오분별", en: "meal-type misclassification" } },
    ],
    learnings: {
      ko: "실제 돈을 받고 납품한 첫 서비스. 요구사항을 기능이 아니라 운영 비용으로 환산해서 보는 습관이 생겼습니다.",
      en: "My first paid commercial delivery. I came away with the habit of translating requirements into operating cost, not just features.",
    },
    techStackPrinciple: {
      ko: "학교별 전용 URL(app/[school])과 DB 레벨 멀티테넌시로 코드는 한 벌만 유지하고, Prisma self-relation과 복합 유니크 제약으로 조건부 질문·중복 방지 같은 규칙을 데이터베이스 레벨에서 강제하는 걸 원칙으로 삼았습니다.",
      en: "Kept a single codebase via a per-school URL (`app/[school]`) and DB-level multi-tenancy, and enforced rules like conditional questions and duplicate prevention at the database level with a Prisma self-relation and composite unique constraints.",
    },
    troubleshooting: [
      {
        problem: {
          ko: "네트워크가 끊기는 급식 현장에서 응답이 유실되는 문제",
          en: "Responses were lost on cafeteria networks that dropped out",
        },
        solution: {
          ko: "급식소 와이파이는 자주 끊겼는데, 끊긴 순간 제출한 응답은 그대로 사라졌습니다. localStorage에 미전송 큐(retryPending)를 두고 온라인 복귀 시 자동 재전송하도록 만들어 네트워크 단절 상황에서도 응답 유실률 0%를 달성했습니다.",
          en: "Cafeteria Wi-Fi dropped out often, and any response submitted during a drop simply vanished. I added an unsent-response queue (`retryPending`) in localStorage that auto-resends once the connection returns, bringing response loss to 0% even through network outages.",
        },
      },
      {
        problem: {
          ko: "Next.js 16 마이그레이션에서 middleware가 proxy로 바뀐 문제",
          en: "Next.js 16 migration replaced middleware with proxy",
        },
        solution: {
          ko: "Next.js 16으로 올리면서 기존 middleware.ts 기반 라우팅·인증 처리가 새 proxy 방식으로 바뀌어 기존 코드가 그대로 동작하지 않았습니다. 인증 검증 로직을 proxy 규약에 맞게 재작성하고, 세부 권한 검증은 레이아웃 레벨로 옮겨 마이그레이션했습니다.",
          en: "Upgrading to Next.js 16 replaced the existing `middleware.ts`-based routing/auth with the new proxy convention, breaking the old code. I rewrote the auth logic to match the proxy contract and moved finer-grained authorization checks to the layout level.",
        },
      },
      {
        problem: {
          ko: "NextAuth 미들웨어가 Edge Runtime에서 정상 동작하지 않는 문제",
          en: "NextAuth middleware didn't work correctly on the Edge Runtime",
        },
        solution: {
          ko: "NextAuth v5의 인증 로직을 미들웨어에 그대로 두면 Edge Runtime과 호환되지 않는 API(Prisma 등)를 건드려 배포가 깨졌습니다. auth.config.ts(Edge-safe 설정)와 lib/auth.ts(Node 런타임 전용 로직)로 설정을 분리하고, 실제 권한 검증은 레이아웃 레벨에서 수행하도록 옮겨 해결했습니다. 커밋 6개에 걸쳐 3일간 원인을 좁혀가며 해결했고, 이후 동일 이슈 재발 0건입니다.",
          en: "Leaving NextAuth v5's auth logic in middleware touched Edge-incompatible APIs (like Prisma) and broke deploys. I split the config into `auth.config.ts` (Edge-safe) and `lib/auth.ts` (Node-runtime-only logic), and moved actual authorization checks to the layout level. It took 6 commits over 3 days to narrow down the root cause, with zero recurrences since.",
        },
      },
      {
        problem: {
          ko: "슈퍼어드민이 자신의 데이터에도 403을 받는 연쇄 버그",
          en: "The super-admin got cascading 403s even on their own data",
        },
        solution: {
          ko: "여러 단체를 관리하는 슈퍼어드민 계정이 getToken()으로 세션을 읽는 경로에서 소속 정보를 제대로 못 가져와, 정상 요청에도 403이 연쇄적으로 발생했습니다. getToken() 호출을 auth() 래퍼로 교체해 세션 조회 방식을 통일하면서 해결했습니다.",
          en: "The super-admin account, which manages multiple organizations, couldn't resolve its memberships correctly through the `getToken()` session-reading path, causing cascading 403s on otherwise valid requests. I replaced `getToken()` calls with the `auth()` wrapper to unify how sessions are read.",
        },
      },
    ],
    deployment: {
      ko: "Vercel(Serverless / Fluid Compute)에 배포해 급식 현장 3곳에서 실사용 중이며, 인프라를 Supabase에서 Neon + Vercel Blob으로 마이그레이션했습니다. 최근 배포 20건(Production 15 · Preview 5)이 전부 Ready — 실패·롤백 0건, 평균 빌드 40.6초입니다.",
      en: "Deployed on Vercel (Serverless / Fluid Compute) and in live use at 3 cafeterias; migrated the infrastructure from Supabase to Neon + Vercel Blob. The last 20 deploys (15 production, 5 preview) all shipped Ready — zero failures or rollbacks, averaging a 40.6s build.",
    },
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind v4",
      "shadcn/ui",
      "Base UI",
      "Prisma 7",
      "PostgreSQL (Neon)",
      "NextAuth v5",
      "Vercel Blob",
      "Recharts",
      "dnd-kit",
      "xlsx (SheetJS)",
    ],
    scrollerScreens: [
      { image: "work/ez-system/kiosk-question.png", label: { ko: "키오스크 — 설문 응답", en: "Kiosk — survey response" } },
      { image: "work/ez-system/superadmin-orgs.png", label: { ko: "슈퍼어드민 — 단체 목록", en: "Super-admin — org list" } },
      { image: "work/ez-system/survey-builder.png", label: { ko: "설문 빌더 — 조건부 질문", en: "Survey builder — conditional question" } },
      { image: "work/ez-system/survey-management.png", label: { ko: "설문 관리", en: "Survey management" } },
      { image: "work/ez-system/admin-results.png", label: { ko: "결과 조회", en: "Results view" } },
      { image: "work/ez-system/org-settings.png", label: { ko: "단체 설정 — 운영 시간", en: "Org settings — operating hours" } },
    ],
    scrollerAspect: "5 / 6",
    links: {},
  },
  {
    slug: "bogam",
    order: 3,
    filterTags: ["team"],
    name: "전세보감",
    year: "2025",
    period: "2025.07.31 – 08.28 (4주)",
    kicker: {
      ko: "Project 03 · 풀스택 · 4인 팀 · 2025.07.31 – 08.28 (4주)",
      en: "Project 03 · Full-stack · Team of 4 · Jul 31 – Aug 28, 2025 (4wks)",
    },
    homeRoleLine: {
      ko: "전세 사기 예방 올인원 플랫폼 · 4인 팀 유일 FE",
      en: "All-in-one jeonse-fraud prevention platform · Sole FE of a 4-person team",
    },
    homeBlurb: {
      ko: "멋쟁이사자처럼 FE+ 5기 우수 프로젝트. 다중 인증 흐름 136 커밋.",
      en: "Like Lion FE+ Season 5 Outstanding Project. Multi-auth flow, 136 commits.",
    },
    homeHighlightStack: ["NextAuth", "Three.js", "PWA"],
    homeImages: ["work/bogam/home-1.png", "work/bogam/home-2.png"],
    workRoleLine: {
      ko: "풀스택 · 4인 팀 유일 FE · FE+ 5기 우수 프로젝트",
      en: "Full-stack · sole FE of a 4-person team · FE+ Season 5 Outstanding Project",
    },
    oneLiner: {
      ko: "전세 사기 예방 올인원 플랫폼 — 등기부등본·납세증명서·실거래가 분석",
      en: "All-in-one jeonse-fraud prevention platform — registry, tax certificate, and transaction-price analysis",
    },
    summary: {
      ko: "등기부등본·납세증명서·실거래가를 한 화면에서 분석해 계약 전 위험을 먼저 보여주는 전세 사기 예방 올인원 플랫폼입니다.",
      en: "An all-in-one jeonse-fraud prevention platform that analyzes the property registry, tax certificate, and transaction prices in one screen to surface risk before you sign.",
    },
    specSheet: [
      { label: { ko: "Role", en: "Role" }, value: { ko: "4인 중 유일한 FE 전담", en: "Sole FE of a 4-person team" } },
      { label: { ko: "Period", en: "Period" }, value: { ko: "2025.07.31 – 08.28 (4주)", en: "2025.07.31 – 08.28 (4wks)" } },
      { label: { ko: "Context", en: "Context" }, value: { ko: "멋쟁이사자처럼 FE+ 5기", en: "Like Lion FE+ Season 5" } },
      { label: { ko: "Commits", en: "Commits" }, value: { ko: "136", en: "136" } },
      { label: { ko: "Award", en: "Award" }, value: { ko: "우수 프로젝트", en: "Outstanding Project Award" } },
    ],
    heroImage: "work/bogam/hero.png",
    problemIntro: {
      ko: "카카오 SSO·게스트·일반 회원가입이 섞이면서 \"로그인은 했지만 가입은 덜 끝난\" 상태가 화면마다 다르게 처리됐습니다. 인증 상태 판단이 컴포넌트 곳곳에 흩어져 있어 조건문이 늘어날수록 버그가 따라 늘어나는 구조였습니다.",
      en: "With Kakao SSO, guest, and standard sign-up mixed together, the \"logged in but sign-up not finished\" state was handled differently on every screen. Auth-state logic was scattered across components, so every added conditional bred another bug.",
    },
    whatIDidBullets: [
      {
        ko: "카카오 SSO·게스트·일반 회원가입 **다중 인증 흐름**을 NextAuth + 미들웨어 기반으로 설계·구현 (136 커밋).",
        en: "Designed and built a **multi-auth flow** — Kakao SSO, guest, and standard sign-up — on NextAuth + middleware (136 commits).",
      },
      {
        ko: "JWT의 **isIncomplete·isGuest 플래그**로 비로그인·SSO 미완성·게스트를 미들웨어 한 곳에서 분기하는 인증 상태 머신 설계.",
        en: "Designed an auth state machine using JWT **`isIncomplete`/`isGuest` flags** that branches signed-out, SSO-incomplete, and guest users from a single point in middleware.",
      },
      {
        ko: "회원가입·중복확인 API를 도메인 / 유스케이스 / 인프라 **클린 아키텍처**로 리팩토링, Repository 반환 타입을 UserEntity로 통일해 계층 간 의존성 누수 해결.",
        en: "Refactored the sign-up and duplicate-check APIs into **clean architecture** (domain / use case / infrastructure), unifying repository return types to `UserEntity` to close the dependency leak between layers.",
      },
      {
        ko: "재사용 가능한 InfoToolTip 시스템 구현, Table 컴포넌트의 useEffect 무한 렌더 루프를 의존성 배열 정리로 해결.",
        en: "Built a reusable `InfoToolTip` system, and fixed an infinite render loop in the Table component's `useEffect` by cleaning up its dependency array.",
      },
      {
        ko: "Neon PostgreSQL 연동·PWA 구성, matcher 예외 처리로 정적 에셋이 인증 미들웨어에 걸리는 문제 해결.",
        en: "Integrated Neon PostgreSQL, set up PWA support, and fixed static assets getting caught by the auth middleware with matcher exceptions.",
      },
      {
        ko: "유료 CODEF 발급 데이터를 DB에 적재하고 5개 도메인에 **exists 선확인 라우트**를 두어, 같은 주소를 다시 조회할 때 외부 발급 API 호출을 제거해 비용을 절감.",
        en: "Cached paid CODEF issuance data in the DB and added **`exists` pre-check routes** across 5 domains, eliminating external issuance calls (and their cost) on repeat lookups of the same address.",
      },
    ],
    detailImages: [
      { src: "work/bogam/detail-1.png", alt: { ko: "인증 상태 머신 다이어그램", en: "Auth state machine diagram" } },
      { src: "work/bogam/detail-2.png", alt: { ko: "위험도 분석 리포트", en: "Risk analysis report" } },
    ],
    stats: [
      { value: "우수", label: { ko: "FE+ 5기 프로젝트", en: "FE+ Season 5 project" } },
      { value: "136", label: { ko: "커밋 (FE 단독)", en: "commits (solo FE)" } },
      { value: "1곳", label: { ko: "인증 분기 지점", en: "auth branch point" } },
    ],
    learnings: {
      ko: "인증처럼 상태가 많은 기능은 화면이 아니라 한 곳(미들웨어)에서 판단해야 유지보수가 된다는 걸 확인했습니다.",
      en: "Confirmed that a feature with as much state as auth stays maintainable only when the decision is made in one place (middleware), not on every screen.",
    },
    troubleshooting: [
      {
        problem: {
          ko: "게스트 계정에서 반복적으로 발생한 API 400 에러",
          en: "Guest accounts kept hitting a repeating API 400 error",
        },
        solution: {
          ko: "게스트 로그인은 실제 회원가입 없이 시드 데이터로 서비스를 체험하는 기능인데, 게스트 유저에 대해서도 일반 유저처럼 DB 조회를 시도하면서 값이 없어 400 에러가 반복됐습니다. 게스트 계정 여부를 먼저 판별해 DB 조회 자체를 건너뛰도록 분기해 해결했습니다.",
          en: "Guest login lets people try the service via seed data without a real sign-up, but the app still tried a normal DB lookup for guest users, which returned nothing and threw a repeating 400. I fixed it by checking for a guest account first and skipping the DB lookup entirely for that path.",
        },
      },
      {
        problem: {
          ko: "Table 컴포넌트에서 발생한 useEffect 무한 렌더 루프",
          en: "A `useEffect` infinite render loop in the Table component",
        },
        solution: {
          ko: "테이블 컴포넌트가 리렌더될 때마다 useEffect의 의존성 배열에 매번 새로 생성되는 값(객체·배열)이 들어가 있어, 렌더 → effect 실행 → 상태 변경 → 재렌더가 끝없이 반복됐습니다. 의존성 배열을 실제로 값이 바뀔 때만 변하는 원시값 기준으로 정리해 루프를 끊었습니다.",
          en: "Every re-render of the Table component created a fresh object/array that landed in the `useEffect` dependency array, so render → effect → state update → re-render looped forever. I cleaned up the dependency array to track only primitive values that actually change, breaking the loop.",
        },
      },
    ],
    stack: ["Next.js 15", "TypeScript", "Zustand", "TanStack Query", "Prisma", "PostgreSQL", "NextAuth", "Three.js", "Tailwind CSS"],
    scrollerScreens: [
      { image: "work/bogam/screen-01.png", label: { ko: "홈", en: "Home" } },
      { image: "work/bogam/screen-02.png", label: { ko: "매물 검색", en: "Listing search" } },
      { image: "work/bogam/screen-03.png", label: { ko: "등기부등본 분석", en: "Registry analysis" } },
      { image: "work/bogam/screen-04.png", label: { ko: "위험도 리포트", en: "Risk report" } },
      { image: "work/bogam/screen-05.png", label: { ko: "회원가입/SSO", en: "Sign-up / SSO" } },
      { image: "work/bogam/screen-06.png", label: { ko: "마이페이지", en: "My page" } },
    ],
    links: {},
  },
  {
    slug: "citychat",
    order: 4,
    filterTags: ["team"],
    name: "CityChat",
    year: "2025",
    period: "2025.07.03 – 07.21 (4주)",
    kicker: {
      ko: "Project 04 · 팀 리더·풀스택 · 2025.07.03 – 07.21 (4주)",
      en: "Project 04 · Team lead · Full-stack · Jul 3 – 21, 2025 (4wks)",
    },
    homeRoleLine: {
      ko: "도시별 실시간 채팅 소셜 플랫폼 · 팀 리더",
      en: "Realtime chat social platform by city · Team lead",
    },
    homeBlurb: {
      ko: "UI/UX 설계와 실시간 채팅 도메인·서버 전담. 자동 번역 지원.",
      en: "Owned UI/UX design and the realtime chat domain/server. Auto-translation supported.",
    },
    homeHighlightStack: ["Socket.io", "Express v5", "i18next"],
    homeImages: ["work/citychat/home-1.png", "work/citychat/home-2.png"],
    workRoleLine: {
      ko: "팀 리더 · 풀스택 · UI/UX 설계 및 채팅 도메인·서버 전담",
      en: "Team lead · full-stack · Owned UI/UX design and the chat domain/server",
    },
    oneLiner: {
      ko: "도시별 실시간 채팅 소셜 플랫폼 — 여행자·현지인을 위한 자동 번역",
      en: "Realtime chat social platform by city — auto-translation for travelers and locals",
    },
    summary: {
      ko: "여행자와 현지인이 같은 도시 채팅방에서 각자의 언어로 대화하도록 — 자동 번역을 붙인 도시별 실시간 채팅 소셜 플랫폼.",
      en: "Letting travelers and locals talk in their own languages in the same city chat room — a realtime chat social platform per city, with auto-translation built in.",
    },
    specSheet: [
      { label: { ko: "Role", en: "Role" }, value: { ko: "팀 리더 · 풀스택", en: "Team lead · full-stack" } },
      { label: { ko: "Period", en: "Period" }, value: { ko: "2025.07.03 – 07.21 (4주)", en: "2025.07.03 – 07.21 (4wks)" } },
      { label: { ko: "Ownership", en: "Ownership" }, value: { ko: "UI/UX 설계 · 채팅 도메인 · 서버", en: "UI/UX design · chat domain · server" } },
      { label: { ko: "Realtime", en: "Realtime" }, value: { ko: "Socket.io · Express v5", en: "Socket.io · Express v5" } },
    ],
    heroImage: "work/citychat/hero.png",
    problemIntro: {
      ko: "메시지가 DB와 소켓 두 경로로 들어오면서 같은 대화가 화면마다 다르게 그려졌고, 새로고침하면 로그인 상태가 풀리는 hydration 문제까지 겹쳤습니다. 팀 리더로서 설계 결정을 먼저 정리해야 했습니다.",
      en: "Messages arrived through two paths — DB and socket — so the same conversation rendered differently on different screens, on top of a hydration bug that logged users out on refresh. As team lead, I had to settle the design decisions first.",
    },
    whatIDidBullets: [
      {
        ko: "팀 리더 겸 풀스택 — 전체 UI/UX 설계와 실시간 채팅 도메인 기능·서버 개발 전담.",
        en: "Team lead and full-stack — owned the overall UI/UX design plus the realtime chat domain features and server.",
      },
      {
        ko: "Socket.io · Node.js · Express v5로 실시간 소켓 서버를 구축하고, DB·Socket 두 경로의 메시지를 **어댑터로 정규화**해 렌더링 불일치 해결.",
        en: "Built the realtime socket server with Socket.io, Node.js, and Express v5, and fixed rendering inconsistency by **normalizing messages from both the DB and socket paths through an adapter**.",
      },
      {
        ko: "새로고침 시 로그인이 풀리는 hydration 버그를 인증 로직의 **미들웨어 이관**으로 근본 해결 (쿠키 토큰 검증 · 만료 시 Refresh 자동 재발급).",
        en: "Root-caused the refresh-logs-you-out hydration bug by **moving auth logic into middleware** (cookie token verification, automatic refresh reissue on expiry).",
      },
      {
        ko: "Zustand persist의 SSR 하이드레이션 불일치를 **isHydrated 플래그**로 해결해 클라이언트 마운트 후 상태를 적용.",
        en: "Resolved the SSR hydration mismatch in Zustand's persist middleware with an **`isHydrated` flag**, applying state only after client mount.",
      },
      {
        ko: "Access Token(1h) · Refresh Token(7d) 이중 토큰 인증을 구현하고 만료 시 middleware.ts에서 자동 갱신.",
        en: "Implemented dual-token auth — Access Token (1h) and Refresh Token (7d) — with automatic renewal on expiry in `middleware.ts`.",
      },
      {
        ko: "**클린 아키텍처(Domain/Application/Infrastructure)**를 팀 공통 구조로 설계 도입해, 채팅·인증·유저 등 도메인별 유스케이스와 인프라 구현체가 인터페이스를 통해서만 의존하도록 통일.",
        en: "Designed and introduced a **clean architecture (Domain/Application/Infrastructure)** as the team's shared structure, so each domain's use cases (chat, auth, users, …) depend on infrastructure implementations only through interfaces.",
      },
      {
        ko: "채팅 도메인 전담으로 **해시태그 파싱·인기 태그 집계, 채팅 내 검색·이전/다음 네비게이션, 답글(Reply) 기능**을 구현하고, 소켓 이벤트와 로컬 상태 간 답글 참조가 어긋나는 동기화 버그를 진단·수정.",
        en: "As chat-domain owner, built **hashtag parsing/trending-tag aggregation, in-chat search with prev/next navigation, and the reply feature**, and diagnosed/fixed a sync bug where reply references drifted between socket events and local state.",
      },
      {
        ko: "팀 리더로서 브랜치 전략·커밋 규칙·코드 스타일 등 **개발 컨벤션을 수립**하고, 매일 30분 스크럼과 리뷰어 승인 규칙을 도입 (본인 커밋 154개로 팀 내 최다 기여).",
        en: "As team lead, **established dev conventions** — branch strategy, commit rules, code style — and introduced a daily 30-minute scrum and reviewer-approval rule (154 commits, the most on the team).",
      },
    ],
    detailImages: [
      { src: "work/citychat/detail-1.png", alt: { ko: "채팅 화면", en: "Chat screen" } },
      { src: "work/citychat/detail-2.png", alt: { ko: "메시지 정규화 구조도", en: "Message-normalization diagram" } },
    ],
    stats: [
      { value: "2경로", label: { ko: "→ 단일 메시지 모델", en: "→ single message model" } },
      { value: "1h / 7d", label: { ko: "이중 토큰 인증", en: "dual-token auth" } },
      { value: "0건", label: { ko: "새로고침 로그아웃", en: "logouts on refresh" } },
      { value: "154", label: { ko: "커밋 (팀 내 최다)", en: "commits (most on team)" } },
    ],
    learnings: {
      ko: "팀 리더로 처음 일하면서, 구현보다 \"어디서 판단할지\"를 먼저 합의하는 게 속도를 만든다는 걸 배웠습니다.",
      en: "In my first time leading a team, I learned that agreeing on \"where the decision gets made\" before implementation is what actually creates speed.",
    },
    stack: ["Next.js 15", "TypeScript", "Zustand", "TanStack Query", "Socket.io", "Node.js", "Express v5", "Supabase", "i18next", "CSS Modules"],
    scrollerScreens: [
      { image: "work/citychat/screen-01.png", label: { ko: "도시 선택", en: "City selection" } },
      { image: "work/citychat/screen-02.png", label: { ko: "채팅방", en: "Chat room" } },
      { image: "work/citychat/screen-03.png", label: { ko: "자동 번역", en: "Auto-translate" } },
      { image: "work/citychat/screen-04.png", label: { ko: "프로필", en: "Profile" } },
      { image: "work/citychat/screen-05.png", label: { ko: "로그인", en: "Login" } },
    ],
    links: {},
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string): { prev: Project; next: Project } {
  const index = projects.findIndex((p) => p.slug === slug);
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  return { prev, next };
}

export const workFan: { image: string; label: LocalizedText; slug: ProjectSlug }[] = [
  { image: "work/ieum/hero.png", label: { ko: "이음 — 홈", en: "Ieum — home" }, slug: "ieum" },
  { image: "work/ez-system/hero.png", label: { ko: "EZ System — 키오스크", en: "EZ System — kiosk" }, slug: "ez-system" },
  { image: "work/bogam/hero.png", label: { ko: "전세보감 — 리포트", en: "Bogam — report" }, slug: "bogam" },
  { image: "work/citychat/hero.png", label: { ko: "CityChat — 채팅", en: "CityChat — chat" }, slug: "citychat" },
];
