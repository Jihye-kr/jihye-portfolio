# 김지혜 포트폴리오

프론트엔드 개발자 김지혜의 포트폴리오 사이트입니다. 직접 만든 웹앱을 화면 사진과 짧은 설명으로 소개합니다.

**사이트**: https://jihye-frontend.vercel.app

## 담긴 내용

- **소개**: 한 줄 소개와 연락처
- **AI와 함께 만든 프로젝트**: [LeGo](https://github.com/Jihye-kr/lego), [sudoku vs](https://github.com/Jihye-kr/sudoku-vs)
- **최종 프로젝트**: [CityChat](https://github.com/Jihye-kr/citychat) 3주 계획

## 화면을 만들 때 정한 것

- 화면 사진이 가장 먼저 보입니다. 가운데 사진을 크게 보여 주고, 옆으로 밀면 다음 사진과 설명이 나옵니다.
- 손가락, 마우스, 트랙패드, 화살표 버튼으로 모두 넘길 수 있습니다. 가운데 사진을 누르면 크게 열립니다.
- PC에서는 프로젝트 하나가 한 화면에 들어옵니다. 휴대폰에서는 이름, 사진, 설명 순서로 쌓입니다.
- 움직임 줄이기를 켠 기기에서는 넘기는 효과를 뺍니다.

## AI 사용 지도

| 단계 | AI(Claude Code)가 한 것 | 내가 정한 것 |
| --- | --- | --- |
| 1. 내용 | 프로젝트 기록과 커밋을 읽고 문장 초안 쓰기 | 넣을 프로젝트 고르기, 한 줄 소개 쓰기, 뺄 내용 고르기 |
| 2. 와이어프레임 | 시안 그리기와 수정 | 댓글로 배치, 순서, 문장을 하나씩 고쳐서 확정 |
| 3. 화면 사진 | 앱을 실행해 8장 찍기 | 화면을 가장 크게 보여 주기로 결정 |
| 4. 디자인과 코드 | 색 입히기, 코드 작성 | 확정한 와이어프레임대로 만들기로 결정 |
| 5. 확인 | PC와 휴대폰 크기에서 넘치는 곳, 넘기기 동작, 링크 이동 검사 | 사이트를 열어 보고 고칠 곳 정하기 |

자세한 과정은 [docs/위임로그/김지혜.md](docs/위임로그/김지혜.md)에 있습니다.

화면 사진은 두 앱의 코드를 따로 실행해서 찍었습니다. LeGo의 도착 시간과 sudoku vs의 닉네임은 사진을 위한 예시입니다.

## 기술

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Pretendard, Vercel

## 실행하기

```bash
pnpm install
pnpm dev        # http://localhost:3000
```

`pnpm lint`, `pnpm typecheck`, `pnpm build`로 확인합니다.

## 폴더

```
app/          첫 페이지와 프로젝트 자세히 보기 페이지
components/   화면을 옆으로 넘기는 ScreenWheel 등
content/      사이트에 나오는 모든 글
public/       화면 사진
docs/         위임 로그
```
