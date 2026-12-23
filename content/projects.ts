import type { StaticImageData } from "next/image";
import legoPlatform from "@/public/screens/lego-platform.jpg";
import legoWalkTime from "@/public/screens/lego-walk-time.jpg";
import legoCountdown from "@/public/screens/lego-countdown.jpg";
import legoGoNow from "@/public/screens/lego-go-now.jpg";
import sudokuLearn from "@/public/screens/sudoku-learn.jpg";
import sudokuSmallBoard from "@/public/screens/sudoku-small-board.jpg";
import sudokuHint from "@/public/screens/sudoku-hint.jpg";
import sudokuBattle from "@/public/screens/sudoku-battle.jpg";

export type Screen = { image: StaticImageData; alt: string; title: string; caption: string };

export type Project = {
  slug: string;
  name: string;
  summary: string;
  site: string;
  github: string;
  stage: string; // 화면 사진 뒤 바탕색
  screens: Screen[];
  problem: string;
  process: string[]; // **굵게** 표시를 쓸 수 있다
  detail: {
    role: string;
    decisions: string[];
    ai: string[];
    me: string[];
    results: { value: string; label: string }[];
    learned: string;
    tools: string;
  };
};

export const PROJECTS: Project[] = [
  {
    slug: "lego",
    name: "LeGo",
    summary: "지하철 도착 시간을 계산해 언제 출발해야 할지 알려 주는 웹앱",
    site: "https://lego-jihye.vercel.app",
    github: "https://github.com/Jihye-kr/lego",
    stage: "bg-lego",
    screens: [
      { image: legoPlatform, alt: "강남역 승강장에 2호선 열차가 서 있는 3D 화면", title: "실시간 승강장 확인하기", caption: "실시간 도착 정보에 맞춰 열차가 3D 승강장으로 들어옵니다." },
      { image: legoWalkTime, alt: "승강장까지 걸리는 시간을 6분으로 고르는 화면", title: "내 걸음에 맞추기", caption: "승강장까지 걸리는 시간을 고르면 그에 맞춰 출발 시간을 계산합니다." },
      { image: legoCountdown, alt: "3분 38초 후 출발하라고 알려 주는 화면", title: "나갈 시간 보기", caption: "몇 분 몇 초 뒤에 나가면 되는지 큰 숫자로 알려 줍니다." },
      { image: legoGoNow, alt: "지금 출발하라고 알려 주는 화면", title: "지금 나갈지 알기", caption: "지금 나가야 할 때와 뛰면 탈 수 있을 때를 나눠 알려 줍니다." },
    ],
    problem: "“3분 후 도착”만으로는 지금 나가면 탈 수 있는지 알 수 없었습니다.",
    process: [
      "**CLAUDE.md**에 AI가 지킬 규칙, **spec.md**에 기능을 정리했습니다.",
      "시간 계산은 **테스트를 먼저** 쓰고 Claude Code로 구현했습니다.",
      "화면은 **시안을 비교해** 고른 것만 구현했습니다.",
      "**3D 열차**는 모델 파일 없이 도형을 코드로 조립했습니다.",
    ],
    detail: {
      role: "프론트엔드 개발, 디자인, 기획",
      decisions: [
        "도착 시간 대신 나갈 시간을 가장 크게 보여 주기로 했습니다. 사용자가 직접 빼고 더할 필요가 없습니다.",
        "출발까지 남은 시간에 따라 안내를 다섯 단계로 나눴습니다. 여유, 짐 싸기, 지금 출발, 뛰면 가능, 놓침입니다.",
      ],
      ai: ["화면 시안 여러 개 그리기", "코드와 테스트 작성"],
      me: ["AI가 지킬 규칙과 기능 정하기", "시안을 비교해 하나 고르기"],
      results: [
        { value: "“1분 10초 후 출발하세요”", label: "“3분 후 도착” 대신 보여 주는 안내" },
        { value: "86개", label: "통과한 자동 테스트 (2026년 12월 23일 실행)" },
      ],
      learned: "색과 코드 규칙을 먼저 적어 두면, AI와 여러 번 나눠 만들어도 화면이 한결같다는 것을 배웠습니다.",
      tools: "Next.js, React, TypeScript, Tailwind CSS, three.js, TanStack Query, Zustand, Vitest, Claude Code",
    },
  },
  {
    slug: "sudoku-vs",
    name: "sudoku vs",
    summary: "처음 푸는 사람도 방법을 배우고 친구와 겨루는 스도쿠 웹앱",
    site: "https://sudoku-vs.vercel.app",
    github: "https://github.com/Jihye-kr/sudoku-vs",
    stage: "bg-sudoku",
    screens: [
      { image: sudokuLearn, alt: "여섯 단계 중 세 번째를 배울 차례인 배우기 화면", title: "방법부터 배우기", caption: "푸는 방법을 여섯 단계로 나눠 하나씩 알려 줍니다." },
      { image: sudokuSmallBoard, alt: "가로세로 네 칸짜리 스도쿠 판을 푸는 화면", title: "작은 판부터 풀기", caption: "처음에는 81칸 대신 16칸 판으로 가볍게 시작합니다." },
      { image: sudokuHint, alt: "두 번째 힌트가 열려 살펴볼 칸이 노랗게 표시된 화면", title: "막히면 힌트 보기", caption: "답을 바로 알려 주지 않고 세 단계로 나눠 도와줍니다." },
      { image: sudokuBattle, alt: "나와 친구가 푼 칸 수가 막대로 보이는 대결 화면", title: "친구와 겨루기", caption: "같은 문제를 먼저 푸는 사람이 이기고, 상대가 푼 만큼도 보입니다." },
    ],
    problem: "직접 풀어 보니 레벨 1부터 81칸 판이 막막했습니다.",
    process: [
      "**설계 문서(md)**에 **게임 규칙**과 화면 구성을 먼저 정리했습니다.",
      "**문제 풀이와 힌트 기능**부터 Claude Code로 구현했습니다.",
      "**design-system.md**로 색과 글꼴을 하나로 맞췄습니다.",
      "**플레이 테스트로 난이도를 조절**해 81칸을 16칸으로 줄였습니다.",
      "**기기와 브라우저별 QA**로 스도쿠 판이 어긋나는 문제를 고쳤습니다.",
    ],
    detail: {
      role: "프론트엔드 개발, 디자인, 기획",
      decisions: [
        "16칸, 36칸, 81칸 순서로 판을 넓혀 가기로 했습니다. 처음 온 사람이 바로 시작할 수 있게 하려는 것입니다.",
        "대결 중에 상대의 연결이 끊기면 남은 사람이 승리로 끝낼 수 있게 했습니다. 혼자 끝없이 기다리지 않게 하려는 것입니다.",
      ],
      ai: ["설계 문서 초안 쓰기", "코드와 테스트 작성", "대결 방식의 여러 안을 표로 비교"],
      me: ["게임 규칙과 난이도 순서 정하기", "비교한 안 가운데 하나 고르기", "직접 풀어 보고 불편한 곳 찾기"],
      results: [
        { value: "81칸 → 16칸", label: "처음 보는 판의 칸 수 (약 80% 감소)" },
        { value: "132개", label: "통과한 자동 테스트 (2026년 12월 23일 실행)" },
      ],
      learned: "채울 칸이 3개뿐이어도 81칸이 한꺼번에 보이면 시작하기 부담스럽다는 것을 직접 써 보고 알았습니다.",
      tools: "Next.js, React, TypeScript, Tailwind CSS, Supabase, Vitest, Claude Code",
    },
  },
];

export const LEARNED = "규칙을 먼저 정하면 AI와 나눠 만들어도 화면이 한결같고, 직접 써 봐야 사용자가 부담을 느끼는 곳이 보입니다.";

export const CITYCHAT = {
  label: "최종 프로젝트 · 준비 중",
  name: "CityChat",
  summary: "지금 그곳에 있는 사람에게 물어보는 동네 채팅",
  plan: "동네의 지금 상황은 그곳에 있는 사람이 가장 잘 알지만, 바로 물어볼 곳이 마땅하지 않습니다. 사용 기록을 보며 두 번 고쳐, 실제로 쓰이는 서비스로 만들 계획입니다.",
  site: "https://new-citychat.vercel.app",
  github: "https://github.com/Jihye-kr/citychat",
  weeks: [
    { title: "1주차. 막히는 곳 찾기", body: "오류 알림과 이용 기록을 넣고, 5명이 먼저 써 보게 합니다." },
    { title: "2주차. 첫 번째로 고치기", body: "가장 많이 멈추는 단계를 고치고, 10명 이상에게 공개합니다." },
    { title: "3주차. 다시 고치고 비교하기", body: "한 번 더 고치고, 고치기 전과 후를 숫자로 비교합니다." },
  ],
  goal: "10명 이상 사용, 첫 글을 쓴 사람의 비율과 첫 화면이 뜨는 시간을 고치기 전후로 비교",
};
