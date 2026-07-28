# 포트폴리오 사이트 Next.js 재구현 — 설계

## 배경

`design/README.md`와 `design/포트폴리오 사이트.dc.html`은 김지혜 개인 포트폴리오의 디자인 레퍼런스(mid-fidelity, 프로토타입 코드)다. 8개 화면(Home / Work / 프로젝트 상세 4 / Info / Contact)을 목표 스택인 **Next.js(App Router) + TypeScript + Tailwind CSS**로 다시 구현하고, Vercel 정적 배포를 전제로 한다.

레포 루트에는 기존 Next.js 스캐폴드가 없고, 이번 디자인과 무관한 예전 파스텔톤 `index.html`(680줄, 최초 커밋에서 추적됨)만 있다. 이 파일은 삭제하고 새로 시작한다.

## 결정 사항 (사용자 확인 완료)

- 기존 `index.html`: **삭제**하고 새 Next.js 프로젝트로 교체.
- i18n: **next-intl로 KR/EN 풀 번역** 구현 (원래 요청 범위 밖이었으나 사용자가 명시적으로 확장 요청).
- 패키지 매니저: **pnpm**.

## 스택 & 스캐폴드

- `create-next-app@latest`(App Router, TypeScript, Tailwind, pnpm, `src/` 미사용, import alias `@/*`)
- Tailwind v4 (CSS-first `@theme`, `tailwind.config.js` 불필요)
- `next-intl` — locale 라우팅/메시지
- `next-themes` — `class` 기반 다크모드 + localStorage + `prefers-color-scheme`
- `lucide-react` — 아이콘(stroke-width 1.5)
- `next/font/google`(Barlow, Barlow Condensed) + Pretendard(한글 병기, `next/font/local` 또는 CDN)

## 라우팅 구조

next-intl 미들웨어로 locale 프리픽스, 기본 `ko`, 대체 `en`.

```
middleware.ts                              → next-intl 라우팅 (matcher로 정적 자산 제외)
app/[locale]/layout.tsx                    → NextIntlClientProvider, ThemeProvider, 폰트, Nav/Footer 셸
app/[locale]/page.tsx                      → Home
app/[locale]/work/page.tsx                 → Work 목록
app/[locale]/work/[slug]/page.tsx          → 프로젝트 상세 (generateStaticParams: ieum, ez-system, bogam, citychat)
app/[locale]/about/page.tsx                → Info
app/[locale]/contact/page.tsx              → Contact
```

옛 `index.html`은 삭제. `app/`는 루트에 직접 생성(모노레포 아님).

## 디자인 토큰 & 다크모드

`app/globals.css`에 README의 라이트/다크 팔레트를 CSS 변수로 선언:

```css
:root { --color-bg:#ffffff; --color-surface:#f4f4f2; --color-text:#141414; --color-accent:#141414; --color-divider:rgba(20,20,20,.14); --color-accent-100..900: ...; }
.dark { --color-bg:#131211; --color-surface:#1c1b19; --color-text:#f3ece0; --color-accent:#f3ece0; --color-divider:rgba(243,236,224,.18); --color-accent-100..900: ...; }
@custom-variant dark (&:where(.dark, .dark *));
@theme inline { --color-bg: var(--color-bg); /* ... 나머지 토큰을 Tailwind 유틸리티로 매핑 */ }
```

`next-themes`(`attribute="class"`, `defaultTheme="system"`, `enableSystem`)로 `<html class="dark">` 토글. 케이크 촛불 다크모드 토글 버튼은 클릭 시 320ms 지연 후 `setTheme` 호출(불 끄는 애니메이션과 동기화), 상태는 로컬 `blowing` 플래그로 제어.

레이아웃 상수(README 그대로): 좌우 마진 80px, 섹션 간격 64–88px, radius 0, shadow 없음(1px hairline + corner `+` 마크로 대체).

## 콘텐츠 & i18n 데이터 모델

`content/projects.ts`:

```ts
export type LocalizedText = { ko: string; en: string };

export type Project = {
  slug: 'ieum' | 'ez-system' | 'bogam' | 'citychat';
  order: number;                    // 01–04
  name: string;                     // 브랜드명, 로케일 불변 (이음/EZ System/전세보감/CityChat)
  period: string;                   // "2026.06 – 08" 등, 로케일 불변
  year: string;                     // Home 행의 "2026 →"
  role: LocalizedText;
  oneLiner: LocalizedText;          // Work 목록 한 줄 설명
  homeRowDescription: LocalizedText;
  specSheet: { label: LocalizedText; value: LocalizedText }[]; // 4~5칸, 프로젝트별 다른 라벨셋
  summary: LocalizedText;           // 상세 페이지 요약 문단
  kicker: LocalizedText;
  problem: LocalizedText | { intro: LocalizedText; cards: { label: LocalizedText; body: LocalizedText }[] }; // 이음만 3열 카드 추가
  whatIDid: { intro?: LocalizedText; bullets: LocalizedText[] }; // bold 수치는 문자열 내 `**...**` 마크다운 표기, 렌더링 시 간단한 파서로 <b> 치환
  stats: { value: string; label: LocalizedText }[]; // 3~4개
  learnings: LocalizedText;
  stack: string[];                  // 태그, 번역 불필요
  scrollerScreens: { image: string; label: LocalizedText }[]; // 5~7장
  links: { github?: string; live?: string };
};

export const projects: Project[]; // ieum, ez-system, bogam, citychat 순
export const getProject = (slug: string) => Project | undefined;
export const getAdjacentProjects = (slug: string) => { prev: Project; next: Project }; // 순환
```

`messages/ko.json` / `messages/en.json`: nav, 버튼("이력서 PDF ↓"/"Resume PDF ↓"), 섹션 라벨(문제/내가 한 일/결과/전체 화면), Info/Contact 고정 카피, footer, 폼 placeholder.

프로젝트 브랜드명(이음/전세보감/EZ System/CityChat)은 두 로케일에서 동일하게 유지.

**번역 범위**: README와 레퍼런스 HTML에 있는 모든 한글 카피(4개 프로젝트 상세 전체 + Home/Work/Info/Contact 고정 텍스트)를 영어로 풀 번역한다. 번역 품질은 최선을 다하되, 완료 후 네이티브 검수를 권장한다는 점을 구현 완료 보고에 명시한다.

## 이미지 배치 규칙

`public/work/<slug>/NN.png` (2자리, 예: `ieum/01.png`). 매핑:
- Home 프로젝트 행: 각 프로젝트 2장 (`01.png`, `02.png` 순서로 슬롯 채움, 프로젝트별 폴더 내 로컬 번호)
- Work 팬(모션 타일): `work/_fan/a.png`..`f.png` (6장, 특정 프로젝트에 종속되지 않는 공용 슬롯이므로 별도 폴더)
- 상세 히어로: `<slug>/hero.png`
- 상세 "내가 한 일" 보조 이미지: `<slug>/detail-1.png`, `<slug>/detail-2.png` (+이음만 `detail-3.png` 흐름도)
- 전체 화면 가로 스크롤러: `<slug>/screen-01.png` … (프로젝트별 5~7장, `scrollerScreens[].image`에 경로 명시)

모든 경로는 실제 파일 없이 `next/image`로 참조만 해둔다(깨진 이미지 상태 허용, placeholder alt 텍스트로 라벨 유지).

## 컴포넌트 구성

**서버 컴포넌트** (기본): 각 페이지 셸, 데이터 바인딩, 정적 레이아웃 블록(스펙시트, 태그 목록, row 테이블 등).

**클라이언트 컴포넌트** (상호작용 필요한 부분만 분리):
- `ThemeToggle` — 촛불 SVG, flame flicker keyframe, 320ms 지연 토글
- `LocaleToggle` — KR/EN, next-intl 라우터로 로케일 전환
- `SelectedWorkRow` — hover 104→320px 확장(desktop), 탭 아코디언 + 첫 행 기본 펼침(touch, `(hover: none)` 미디어 쿼리 기반)
- `MotionTilesFan` — Work 페이지 상단 6패널, 레퍼런스 스크립트의 `base(i)`/`place(i,nx,ny)` 변환 수식 그대로 포팅, mousemove 정규화 좌표 기반
- `HorizontalScroller` — 상세 페이지 전체 화면 섹션, `scroll-snap-type:x mandatory` + 데스크톱 드래그 스크롤 훅
- `EyeFollowButton` — Contact 이메일 복사 버튼, window mousemove로 눈동자 추적(반경 24%, 감쇠 ÷14), 클릭 시 클립보드 복사 + 1.6s "복사됨 ✓"
- `ContactForm` — 이름/이메일/메시지 입력, 클라이언트 상태만(제출 백엔드 없음, 요청 범위 밖)

**공용 프레젠테이션 컴포넌트**: `Nav`, `CtaBand`(다크 필드 "함께 일해요"), `Tag`, `SpecSheet`, `StatCard`, `CornerMarks`(`+` 코너 등록마크), `BreadcrumbBar`, `InfoTable`(row 스타일 테이블).

## 에러 처리 / 엣지 케이스

- `/work/[slug]`에 없는 slug → `notFound()`
- 이미지 미존재는 예상된 상태이므로 별도 에러 바운더리 불필요, `next/image`가 깨진 상태로 보여도 무방
- Contact 폼은 제출 시 실제 전송 없음 — 버튼 클릭은 no-op 또는 `mailto:` 폴백 정도로만 처리(과설계 금지)

## 테스트 / 검증 계획

- `pnpm build`로 타입체크 + 정적 생성 확인(모든 라우트, 양쪽 로케일)
- `pnpm dev`로 8개 화면(로케일 2벌 = 실질 12뷰) 브라우저 확인: 다크모드 토글, Work 모션 타일, Selected work hover 확장, Contact eye-follow, 가로 스크롤러, KR/EN 전환
- 반응형(모바일 폭)에서 모션 타일 정지/가로 스크롤 대체, Selected work 첫 행 기본 펼침 + 탭 아코디언 확인

## 범위 밖

- Contact 폼 백엔드/이메일 전송
- CMS/MDX 기반 콘텐츠 관리(정적 `content/projects.ts` 배열로 충분)
- 실제 이미지 캡처(자리만 마련)
- SEO 메타데이터 고도화, OG 이미지 등은 최소 기본값만
