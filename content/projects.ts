export type LocalizedText = { ko: string; en: string };

export type ProjectSlug = "ieum" | "ez-system" | "bogam" | "citychat";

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
  problemIntro: LocalizedText;
  problemCards?: ProblemCard[];
  whatIDidIntro?: LocalizedText;
  whatIDidBullets: LocalizedText[];
  detailImages: DetailImage[];
  stats: StatItem[];
  learnings: LocalizedText;
  stack: string[];
  scrollerScreens: ScrollerScreen[];
  links: { github?: string; live?: string };
}

export const projects: Project[] = [
  {
    slug: "ieum",
    order: 1,
    name: "이음",
    year: "2026",
    period: "2026.06 – 08",
    kicker: {
      ko: "Project 01 · 프론트엔드 전담 · 2026.06 – 2026.08",
      en: "Project 01 · Frontend (solo) · Jun–Aug 2026",
    },
    homeRoleLine: {
      ko: "위치 기반 외국인 커뮤니티 플랫폼 · 프론트엔드 전담",
      en: "Location-based community platform for foreigners · Frontend (solo)",
    },
    homeBlurb: {
      ko: "12개 도메인 · 약 13,500 LOC를 혼자 설계·구현. 인증·실시간 채팅·지도·모임/질문/친구.",
      en: "Designed and built 12 domains solo, ~13,500 LOC. Auth, realtime chat, map, meetups/Q&A/friends.",
    },
    homeHighlightStack: ["Next.js 16", "STOMP", "Leaflet"],
    homeImages: ["work/ieum/home-1.png", "work/ieum/home-2.png"],
    workRoleLine: {
      ko: "프론트엔드 전담 · 신한 스퀘어브릿지 청년 해커톤 3기 · 혁신상",
      en: "Frontend (solo) · Shinhan Squarebridge Youth Hackathon S3 · Innovation Award",
    },
    oneLiner: {
      ko: "위치 기반 외국인 커뮤니티 플랫폼 — 지도·모임·질문·실시간 채팅",
      en: "Location-based community platform for foreigners — map, meetups, Q&A, realtime chat",
    },
    summary: {
      ko: "한국에 사는 외국인이 동네에서 사람과 정보를 찾도록 — 지도·모임·질문·실시간 채팅을 하나로 묶은 위치 기반 커뮤니티 플랫폼.",
      en: "Helping foreigners living in Korea find people and information in their neighborhood — a location-based community platform combining map, meetups, Q&A, and realtime chat.",
    },
    specSheet: [
      { label: { ko: "Role", en: "Role" }, value: { ko: "프론트엔드 전담", en: "Frontend (solo)" } },
      { label: { ko: "Period", en: "Period" }, value: { ko: "2026.06 – 08", en: "2026.06 – 08" } },
      { label: { ko: "Context", en: "Context" }, value: { ko: "스퀘어브릿지 해커톤 3기", en: "Squarebridge Hackathon S3" } },
      { label: { ko: "Scale", en: "Scale" }, value: { ko: "12개 도메인 · 약 13,500 LOC", en: "12 domains · ~13,500 LOC" } },
      { label: { ko: "Award", en: "Award" }, value: { ko: "혁신상 (9팀 중 3위)", en: "Innovation Award (3rd of 9 teams)" } },
    ],
    heroImage: "work/ieum/hero.png",
    problemIntro: {
      ko: "해커톤 기간 안에 프론트엔드를 혼자 맡아 12개 도메인을 세워야 했고, 실시간 채팅과 인증이 동시에 얽히면서 토큰 재발급·검색 호출·화면 이동마다 불필요한 왕복이 쌓였습니다. 사용자 대부분이 한국어가 모국어가 아니라는 제약도 함께 있었습니다.",
      en: "Within the hackathon timeline I had to build 12 domains alone as the sole frontend developer. With realtime chat and authentication intertwined, unnecessary round trips piled up around token refresh, search calls, and every navigation — while most users weren't native Korean speakers, a constraint of its own.",
    },
    problemCards: [
      {
        label: { ko: "사용자", en: "User" },
        body: {
          ko: "한국어가 익숙하지 않은 거주 외국인 — 언어 장벽이 곧 이탈",
          en: "Foreign residents unfamiliar with Korean — a language barrier that directly causes drop-off",
        },
      },
      {
        label: { ko: "기술", en: "Technical" },
        body: {
          ko: "동시 401 발생 시 refresh 중복 호출로 세션이 강제 종료",
          en: "Concurrent 401s triggered duplicate refresh calls, forcing sessions to end",
        },
      },
      {
        label: { ko: "제약", en: "Constraint" },
        body: {
          ko: "FE 1인 · 해커톤 일정 · 실시간과 인증을 동시에",
          en: "Solo FE · hackathon deadline · realtime and auth at the same time",
        },
      },
    ],
    whatIDidIntro: {
      ko: "인증·실시간 채팅·지도·모임/질문/친구 전 영역 단독 설계·구현",
      en: "Designed and built every area solo — auth, realtime chat, map, meetups/Q&A/friends",
    },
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
    ],
    detailImages: [
      { src: "work/ieum/detail-1.png", alt: { ko: "지도·모임 화면", en: "Map and meetups screen" } },
      { src: "work/ieum/detail-2.png", alt: { ko: "실시간 채팅", en: "Realtime chat" } },
      { src: "work/ieum/detail-3.png", alt: { ko: "인증·토큰 리프레시 흐름도", en: "Auth / token-refresh flow diagram" } },
    ],
    stats: [
      { value: "-83%", label: { ko: "refresh 호출", en: "refresh calls" } },
      { value: "-89%", label: { ko: "검색 API 호출", en: "search API calls" } },
      { value: "0건", label: { ko: "세션 강제 로그아웃", en: "forced session logouts" } },
      { value: "7", label: { ko: "지원 언어", en: "supported languages" } },
    ],
    learnings: {
      ko: "9팀이 참가한 신한 스퀘어브릿지 청년 해커톤 3기에서 혁신상(3위). 혼자 맡은 범위가 넓을수록 인증·요청 계층을 먼저 표준화해야 화면 개발이 빨라진다는 걸 배웠습니다.",
      en: "Won the Innovation Award (3rd place) among 9 teams at Shinhan Squarebridge Youth Hackathon Season 3. I learned that the wider the scope one person owns, the more building screens speeds up once the auth and request layers are standardized first.",
    },
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "TanStack Query",
      "Zustand",
      "STOMP/WebSocket",
      "Leaflet",
      "i18n (7 languages)",
      "Tailwind CSS",
    ],
    scrollerScreens: [
      { image: "work/ieum/screen-01.png", label: { ko: "홈", en: "Home" } },
      { image: "work/ieum/screen-02.png", label: { ko: "지도", en: "Map" } },
      { image: "work/ieum/screen-03.png", label: { ko: "모임", en: "Meetups" } },
      { image: "work/ieum/screen-04.png", label: { ko: "질문", en: "Q&A" } },
      { image: "work/ieum/screen-05.png", label: { ko: "채팅", en: "Chat" } },
      { image: "work/ieum/screen-06.png", label: { ko: "로그인/인증", en: "Login / Auth" } },
      { image: "work/ieum/screen-07.png", label: { ko: "언어 전환", en: "Language switch" } },
    ],
    links: {},
  },
  {
    slug: "ez-system",
    order: 2,
    name: "EZ System",
    year: "2026",
    period: "2026.06",
    kicker: {
      ko: "Project 02 · 풀스택 · 개인 · 2026.06",
      en: "Project 02 · Full-stack · Solo · Jun 2026",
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
    homeImages: ["work/ez-system/home-1.png", "work/ez-system/home-2.png"],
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
      { label: { ko: "Role", en: "Role" }, value: { ko: "기획 · 개발 · 배포 단독", en: "Planning · dev · deployment (solo)" } },
      { label: { ko: "Period", en: "Period" }, value: { ko: "2026.06", en: "2026.06" } },
      { label: { ko: "Client", en: "Client" }, value: { ko: "(주)이지시스템 → 가람푸드", en: "EZ System Inc. → Garam Food" } },
      { label: { ko: "Live sites", en: "Live sites" }, value: { ko: "급식 현장 3곳 운영 중", en: "3 cafeterias in live operation" } },
      { label: { ko: "Status", en: "Status" }, value: { ko: "상용 서비스", en: "Commercial service" } },
    ],
    heroImage: "work/ez-system/hero.png",
    problemIntro: {
      ko: "현장이 늘어날 때마다 코드를 복제하면 운영이 무너집니다. 급식소는 네트워크가 끊기는 일이 잦고, 서버리스 배포 환경(UTC)과 한국 시간의 차이 때문에 조식·중식·석식이 잘못 분류되는 문제도 있었습니다.",
      en: "Cloning the codebase for every new site would break operations as sites grew. Cafeteria networks drop out often, and the timezone gap between the serverless deploy environment (UTC) and Korean local time was also misclassifying breakfast, lunch, and dinner.",
    },
    whatIDidBullets: [
      {
        ko: "**app/[school] 동적 라우팅** 단일 코드베이스로 멀티테넌트를 구현 — 신규 현장 온보딩 시 코드 배포 **0회**.",
        en: "Implemented multi-tenancy from a single codebase using **`app/[school]` dynamic routing** — onboarding a new site now takes **0 code deploys**.",
      },
      {
        ko: "localStorage 미전송 큐 + 자동 재전송을 붙여 네트워크 단절 상황에서도 응답 유실률 **0%**.",
        en: "Added a localStorage unsent-response queue with automatic resend, keeping response loss at **0%** even through network outages.",
      },
      {
        ko: "Vercel(UTC) ↔ KST 시차로 인한 식사 유형 오분별을 **getKSTMinutes 단일 유틸**로 정리 — 오분별 **100 → 0%**.",
        en: "Fixed meal-type misclassification from the Vercel(UTC)↔KST gap with a single **`getKSTMinutes` utility** — misclassification **100 → 0%**.",
      },
      {
        ko: "NextAuth의 Edge Runtime 미동작 이슈를 split config + 서버 컴포넌트 검증으로 해결.",
        en: "Resolved NextAuth not working on the Edge Runtime with a split config plus server-component verification.",
      },
      {
        ko: "Recharts 기반 관리자 대시보드와 dnd-kit 문항 편집기로 현장 담당자가 직접 설문을 바꾸도록 구성.",
        en: "Built a Recharts admin dashboard and a dnd-kit question editor so site staff can edit surveys themselves.",
      },
    ],
    detailImages: [
      { src: "work/ez-system/detail-1.png", alt: { ko: "관리자 대시보드", en: "Admin dashboard" } },
      { src: "work/ez-system/detail-2.png", alt: { ko: "문항 편집(dnd-kit)", en: "Question editor (dnd-kit)" } },
    ],
    stats: [
      { value: "3곳", label: { ko: "운영 중인 현장", en: "sites in operation" } },
      { value: "0회", label: { ko: "온보딩 코드 배포", en: "onboarding deploys" } },
      { value: "0%", label: { ko: "응답 유실률", en: "response loss rate" } },
      { value: "100→0%", label: { ko: "식사 유형 오분별", en: "meal-type misclassification" } },
    ],
    learnings: {
      ko: "실제 돈을 받고 납품한 첫 서비스. 요구사항을 기능이 아니라 운영 비용으로 환산해서 보는 습관이 생겼습니다.",
      en: "My first paid commercial delivery. I came away with the habit of translating requirements into operating cost, not just features.",
    },
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Prisma 7",
      "PostgreSQL (Neon)",
      "NextAuth v5",
      "Vercel Blob",
      "Recharts",
      "dnd-kit",
      "Tailwind v4",
    ],
    scrollerScreens: [
      { image: "work/ez-system/screen-01.png", label: { ko: "키오스크 시작", en: "Kiosk start" } },
      { image: "work/ez-system/screen-02.png", label: { ko: "설문 문항", en: "Survey questions" } },
      { image: "work/ez-system/screen-03.png", label: { ko: "완료", en: "Completion" } },
      { image: "work/ez-system/screen-04.png", label: { ko: "관리자 대시보드", en: "Admin dashboard" } },
      { image: "work/ez-system/screen-05.png", label: { ko: "문항 편집", en: "Question editor" } },
      { image: "work/ez-system/screen-06.png", label: { ko: "통계 리포트", en: "Analytics report" } },
    ],
    links: {},
  },
  {
    slug: "bogam",
    order: 3,
    name: "전세보감",
    year: "2025",
    period: "2025.08 – 12",
    kicker: {
      ko: "Project 03 · 풀스택 · 4인 팀 · 2025.08 – 2025.12",
      en: "Project 03 · Full-stack · Team of 4 · Aug–Dec 2025",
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
      ko: "계약 전에 위험을 먼저 보게 하는 전세 사기 예방 올인원 플랫폼 — 등기부등본·납세증명서·실거래가를 한 화면에서 조회하고 분석합니다.",
      en: "An all-in-one platform to prevent jeonse (lease-deposit) fraud by surfacing risk before you sign — look up and analyze the property registry, tax certificate, and actual transaction prices in one screen.",
    },
    specSheet: [
      { label: { ko: "Role", en: "Role" }, value: { ko: "4인 중 유일한 FE 전담", en: "Sole FE of a 4-person team" } },
      { label: { ko: "Period", en: "Period" }, value: { ko: "2025.08 – 12", en: "2025.08 – 12" } },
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
    name: "CityChat",
    year: "2025",
    period: "2025.07 – 09",
    kicker: {
      ko: "Project 04 · 팀 리더·풀스택 · 2025.07 – 2025.09",
      en: "Project 04 · Team lead · Full-stack · Jul–Sep 2025",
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
      { label: { ko: "Period", en: "Period" }, value: { ko: "2025.07 – 09", en: "2025.07 – 09" } },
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
    ],
    detailImages: [
      { src: "work/citychat/detail-1.png", alt: { ko: "채팅 화면", en: "Chat screen" } },
      { src: "work/citychat/detail-2.png", alt: { ko: "메시지 정규화 구조도", en: "Message-normalization diagram" } },
    ],
    stats: [
      { value: "2경로", label: { ko: "→ 단일 메시지 모델", en: "→ single message model" } },
      { value: "1h / 7d", label: { ko: "이중 토큰 인증", en: "dual-token auth" } },
      { value: "0건", label: { ko: "새로고침 로그아웃", en: "logouts on refresh" } },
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

export const workFan: { image: string; label: LocalizedText }[] = [
  { image: "work/ieum/fan-a.png", label: { ko: "이음 — 대표 화면", en: "Ieum — main screen" } },
  { image: "work/ieum/fan-b.png", label: { ko: "이음 — 지도", en: "Ieum — map" } },
  { image: "work/ez-system/fan-c.png", label: { ko: "EZ System — 키오스크", en: "EZ System — kiosk" } },
  { image: "work/ez-system/fan-d.png", label: { ko: "EZ System — 대시보드", en: "EZ System — dashboard" } },
  { image: "work/bogam/fan-e.png", label: { ko: "전세보감 — 리포트", en: "Bogam — report" } },
  { image: "work/citychat/fan-f.png", label: { ko: "CityChat — 채팅", en: "CityChat — chat" } },
];
