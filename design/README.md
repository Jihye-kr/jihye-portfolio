# Handoff: 김지혜 포트폴리오 사이트 (Portfolio Site)

## Overview
신입 프론트엔드 개발자 김지혜의 개인 포트폴리오 웹사이트. 8개 화면(홈 / Work 목록 / 프로젝트 상세 4 / Info / Contact)으로 구성되며, 이력서 내용(프로젝트 4건·기술·이력)을 그대로 담고 있다. 목적은 채용 담당자가 3분 안에 "무엇을 만들었고, 무엇을 해결했는지"를 확인하게 하는 것.

## About the Design Files
이 번들의 HTML 파일은 **디자인 레퍼런스**다. 실제 서비스 코드가 아니라 의도한 레이아웃·타이포·인터랙션을 보여주는 프로토타입이며, 그대로 배포용으로 복사하지 말 것.
할 일은 이 HTML 디자인을 **대상 코드베이스의 기존 환경에서 다시 구현**하는 것이다. 이 프로젝트의 권장 스택은 본인이 이미 쓰는 **Next.js(App Router) + TypeScript + Tailwind CSS**이며, 정적 배포(Vercel)를 전제로 한다. 기존 코드베이스가 없다면 Next.js로 새로 시작하면 된다.

## Fidelity
**Mid-fidelity.** 레이아웃·타이포 스케일·간격·인터랙션은 확정 수준이지만, 모든 사진/스크린샷 자리는 아직 비어 있는 placeholder(빗금 박스 + 라벨)다. 색은 확정된 모노톤 팔레트를 사용한다. 개발자는 레이아웃과 수치는 그대로 따르고, 이미지 자리에는 실제 캡처를 넣으면 된다.

## Screens / Views

### 1. Home (`/`)
- 목적: 한 문장 소개 + 대표 프로젝트 4건으로 바로 진입.
- 레이아웃(데스크톱 1440 기준, 좌우 마진 80px, 12컬럼/24px 거터 감각):
  1. **Nav** — height 72px, 하단 1px 라인. 좌: 브랜드 `./`, 중: 인라인 콤마 내비(Home, Work, Info, Contact), 우: 현지 시각 · KR/EN 토글 · **케이크 다크모드 토글(32px SVG)** · 이력서 PDF 버튼(solid).
  2. **Hero** — 상단 패딩 88px. H1 60px/1.04 "안녕하세요,\n김지혜입니다." 우측 정렬로 연락 링크 3줄(mono 13px).
  3. **Tag row** — 태그 5개(Frontend Developer / Next.js · React / TypeScript / 인증 · 실시간 / 상용 서비스 운영).
  4. **Statement** — 상하 1px 라인 사이 44px/1.26 한 문단.
  5. **Selected work (04)** — 행 리스트 4개. 기본 행 높이 104px, hover 시 320px로 확장(.45s cubic-bezier(.2,.7,.2,1))되며 이미지 2장 + 설명 + 스택 태그가 드러남.
  6. **소개 2단** — 좌: 상태 배지 + 34px 소제목 + 본문 + CTA 2개, 우: 정보 테이블(학력/교육/수상/상용 납품/위치).
  7. **CTA 밴드** — 다크 필드(--color-accent-900), 92px "— 함께 일해요" 3연 + 하단 연락 메타.
- 이미지 자리: 01~08 (프로젝트 행별 2장씩).

### 2. Work (`/work`)
- 목적: 프로젝트 전체 목록.
- 상단 **Motion Tiles 팬** — height 560px, `perspective: 1700px`, 6장의 420×270 패널이 `rotateY(-32deg) rotateX(2deg)`, x +190px / y +34px / z -120px 씩 계단식으로 배치. 커서 이동 시 뒤 패널일수록 크게 따라 움직임(최대 x 60px, y 46px, rotateY ±7deg, .6s 이징). 자리 09-A~09-F.
- 타이틀 행: H1 76px "My Work." + 필터 태그.
- 리스트: 4행(번호 / 제목 34px / 역할·컨텍스트 / 한 줄 설명 / 기간), 행 사이 1px 라인.

### 3~6. 프로젝트 상세 (`/work/ieum`, `/work/ez-system`, `/work/bogam`, `/work/citychat`)
공통 구조:
1. Nav(상세는 이력서 PDF 버튼만) → 브레드크럼(`← Work / 프로젝트명`, mono 12.5px, 상하 18px)
2. 타이틀 블록 — kicker(mono 11px, letter-spacing .14em, uppercase) / H1 60px / 한 줄 요약 19px·1.5 (최대 760px) / 외부 링크 버튼 2개
3. **스펙시트** — 1px 테두리 + 코너 등록마크, 4~5칸 등분(Role / Period / Context·Client / Scale·Commits / Award·Status)
4. 히어로 이미지 480~520px
5. **01 문제** — 3:9 그리드(라벨 열 / 본문). 이음은 3열 관점 카드 추가
6. **02 내가 한 일** — 불릿 리스트(수치는 bold) + 2열 이미지 2장 + (이음) 구조도 1장
7. **03 결과** — 지표 카드 3~4개(숫자 40px) + 배운 점 문단 + 스택 태그 전체
8. **04 전체 화면** — 가로 스크롤러. 340×440 카드, gap 20px, `overflow-x:auto`, `scroll-snap-type:x mandatory`, 카드 `scroll-snap-align:start`. 이음 7 / EZ 6 / 전세보감 6 / CityChat 5장.
9. 이전 / 다음 프로젝트 2분할

프로젝트별 확정 콘텐츠:
- **이음** (2026.06–08, 프론트엔드 전담, 신한 스퀘어브릿지 청년 해커톤 3기, 혁신상 9팀 중 3위): 12개 도메인 약 13,500 LOC. refresh 호출 6→1회(-83%), 세션 강제 로그아웃 6→0건, 검색 API 9→1회(-89%), 화면 이동당 인증 왕복 1→0회, 7개 언어 i18n. Stack: Next.js 16 · React 19 · TypeScript · TanStack Query · Zustand · STOMP/WebSocket · Leaflet · i18n · Tailwind CSS.
- **EZ System** (2026.06, 풀스택 단독, (주)이지시스템 상용 납품, 급식 현장 3곳 운영): app/[school] 동적 라우팅 멀티테넌트 → 온보딩 코드 배포 0회, localStorage 미전송 큐 → 응답 유실률 0%, getKSTMinutes 단일 유틸 → 식사 유형 오분별 100→0%, NextAuth Edge Runtime split config. Stack: Next.js 16 · React 19 · TypeScript · Prisma 7 · PostgreSQL(Neon) · NextAuth v5 · Vercel Blob · Recharts · dnd-kit · Tailwind v4.
- **전세보감** (2025.08–12, 4인 팀 유일 FE, 멋쟁이사자처럼 FE+ 5기 우수 프로젝트, 136 커밋): 카카오 SSO·게스트·일반 다중 인증, JWT isIncomplete·isGuest 인증 상태 머신, 클린 아키텍처 리팩토링(UserEntity 통일), InfoToolTip 시스템, Neon·PWA·matcher 예외. Stack: Next.js 15 · TypeScript · Zustand · TanStack Query · Prisma · PostgreSQL · NextAuth · Three.js · Tailwind CSS.
- **CityChat** (2025.07–09, 팀 리더·풀스택): Socket.io·Express v5 소켓 서버, DB·Socket 두 경로 메시지 어댑터 정규화, hydration 버그 미들웨어 이관, Zustand persist isHydrated, Access(1h)/Refresh(7d) 이중 토큰. Stack: Next.js 15 · TypeScript · Zustand · TanStack Query · Socket.io · Node.js · Express v5 · Supabase · i18next · CSS Modules.

### 7. Info (`/about`)
이름·직무 H1 52px + 한 문단 + 연락처 테이블 / 01 일하는 방식(Overall·Communication·Web·DevOps 4블록) / 02 이력 타임라인 5행 / 03 기술 태그 22개.

### 8. Contact (`/contact`)
H1 64px + **Eye-follow 이메일 복사 버튼**(눈동자가 커서 추적, 클릭 시 클립보드 복사 후 1.6초간 "복사됨 ✓") + 연락처 테이블 + 폼(이름·이메일·메시지·보내기) + 하단 다크 밴드.

## Interactions & Behavior
1. **다크모드 토글(케이크 촛불)** — 홈 내비에만 1개. 클릭 → 320ms 후 테마 전환. 촛불이 켜져 있으면 다크. 구현 시 `document.documentElement`의 CSS 변수 교체 또는 `class="dark"` + Tailwind darkMode:'class' 권장. 선택값은 localStorage 저장 + prefers-color-scheme 초기값.
2. **Selected work 행 확장** — hover 시 height 104→320px, 배경 --color-accent-100. 모바일(터치)에서는 첫 행만 펼침 고정 + 탭 아코디언.
3. **Motion Tiles** — 컨테이너 mousemove의 정규화 좌표(-0.5~0.5)로 각 패널 transform 갱신, mouseleave 시 기본 위치 복귀. 모바일에서는 정지 상태로 노출하거나 가로 스크롤로 대체.
4. **가로 스크롤러** — scroll-snap. 데스크톱은 드래그 + 휠, 모바일은 네이티브 스와이프.
5. **Eye-follow 버튼** — window mousemove, 눈동자 이동 반경 = 소켓 폭의 24%, 거리 ÷14로 감쇠, transform transition .08s linear.
6. **언어 토글(KR/EN)** — 디자인상 존재. 구현은 next-intl 또는 i18next 권장(이미 i18n 경험 있음).

## State Management
- `theme: 'light' | 'dark'` (localStorage 영속)
- `locale: 'ko' | 'en'`
- `copied: boolean` (1.6s 타임아웃)
- `hoveredProject: index | null` (Work 리스트 미리보기)
- 데이터 페칭 없음. 프로젝트 데이터는 정적 배열/MDX로 두고 상세 페이지를 동적 라우팅(`/work/[slug]`)으로 생성 권장.

## Design Tokens

라이트(기본):
| 토큰 | 값 |
| --- | --- |
| bg | #ffffff |
| surface | #f4f4f2 |
| text / accent | #141414 |
| divider | rgba(20,20,20,.14) |
| gray 100–900 | #f5f4f1 · #e8e7e3 · #cfcdc7 · #a8a6a0 · #7d7b76 · #5a5854 · #3d3c39 · #262523 · #141414 |

다크:
| 토큰 | 값 |
| --- | --- |
| bg | #131211 (캔버스 #0b0a09) |
| surface | #1c1b19 |
| text / accent | #f3ece0 |
| divider | rgba(243,236,224,.18) |
| gray 100/500/600/700/800/900 | #24221f · #8d8880 · #a29c93 · #c4bdb2 · #e2dbd0 · #f3ece0 |

타이포: 제목 **Barlow Condensed 600**, 본문 **Barlow 400** (한글은 Pretendard 또는 Noto Sans KR 병기 권장).
스케일: H1 60–76 / 섹션 제목 30–34 / 스테이트먼트 44 / 본문 15.5(line-height 1.62) / 요약 19 / 메타·kicker mono 11–13.
간격: 섹션 간 64–88, 좌우 마진 80, 카드 패딩 18–22, 그리드 거터 24.
Radius: 0 (모든 요소 각짐). 그림자: 없음 — 1px hairline과 코너 등록마크(+)로 대체.

## Assets
- 이미지: **전부 미포함.** 자리 라벨 = 홈 01~08, Work 팬 09-A~09-F, 상세 히어로/보조 10~22, 상세 가로 스크롤러(프로젝트명 + 화면 번호). 실제 캡처를 순서대로 넣으면 된다.
- 케이크 촛불 SVG: 인라인 path (다크모드 토글). 별도 파일 없음.
- 아이콘: Lucide 권장, stroke-width 1.5.
- 폰트: Google Fonts (Barlow, Barlow Condensed).

## Files
- `포트폴리오 사이트.dc.html` — **확정본.** 8개 화면 전체 + 인터랙션 로직(다크모드·모션 타일·눈 따라오기).
- `포트폴리오 상세 와이어프레임.dc.html` — 레이아웃 탐색 기록(turn 3~5). 결정 근거 참고용.
- `포트폴리오 와이어프레임.dc.html` — 초기 저해상도 스케치.
- `support.js`, `_ds/…/styles.css` — 프로토타입 실행에 필요한 런타임/토큰 시트. **이식 대상 아님.**

## 배포 메모 (GitHub → Vercel)
1. `npx create-next-app@latest portfolio --ts --tailwind --app`
2. 위 토큰을 `globals.css`의 CSS 변수 + `tailwind.config` 확장으로 옮기고 `darkMode: 'class'` 설정.
3. 프로젝트 데이터를 `content/projects.ts`(또는 MDX)로 분리 → `/work/[slug]` 동적 생성.
4. 이미지는 `public/work/<slug>/01.png` 규칙으로 넣고 `next/image` 사용.
5. GitHub 저장소 push → Vercel에서 import → 자동 배포. 커스텀 도메인 연결.
