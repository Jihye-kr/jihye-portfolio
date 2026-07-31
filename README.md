# 김지혜 Portfolio

프론트엔드 개발자 김지혜의 개인 포트폴리오 사이트. Next.js App Router로 구현했으며 Vercel에 배포되어 있습니다.

**Live**: https://portofolio-self-kappa-97.vercel.app

## Tech Stack

- [Next.js 16](https://nextjs.org) (App Router, Turbopack)
- [React 19](https://react.dev) + TypeScript
- [Tailwind CSS 4](https://tailwindcss.com)
- [next-intl](https://next-intl.dev) — 한국어/영어 다국어 지원
- [next-themes](https://github.com/pacocoursey/next-themes) — 다크/라이트 모드
- Vercel — 배포

## Pages

- `/` — 홈 (소개, 대표 프로젝트, 연락처)
- `/work` — 프로젝트 목록
- `/work/[slug]` — 프로젝트 상세
- `/about` — 소개
- `/contact` — 연락처

모든 경로는 `/ko`, `/en` 로케일 프리픽스를 가집니다 (기본 로케일: `ko`).

## Getting Started

```bash
pnpm install
pnpm dev
```

http://localhost:3000 에서 확인.

### Scripts

- `pnpm dev` — 개발 서버
- `pnpm build` — 프로덕션 빌드
- `pnpm start` — 프로덕션 서버 실행
- `pnpm lint` — ESLint

## Project Structure

```
app/[locale]/     라우트 (홈, work, about, contact)
components/       UI 컴포넌트
content/           프로젝트/기술/연락처 데이터
i18n/              next-intl 라우팅 설정
messages/          ko/en 번역 문자열
public/            정적 에셋, 프로젝트 스크린샷
design/            디자인 레퍼런스 (구현 대상 아님)
```

## Deployment

Vercel에 연결되어 있으며, `main` 브랜치 배포는 아래 명령으로 진행합니다.

```bash
vercel --prod
```
