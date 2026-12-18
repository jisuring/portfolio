// 프로젝트 목록입니다. 항목을 추가하거나 지우면 첫 화면 목록과 상세 페이지가 함께 바뀝니다.
// 이미지는 public/work/ 폴더에 넣고 경로를 "/work/파일이름" 으로 적어 주세요.
// 아래 네 개는 예시 내용이니 실제 프로젝트로 바꿔 주세요.

export type Project = {
  slug: string; // 주소에 쓰이는 이름 (영문, 숫자, 하이픈)
  title: string;
  year: string;
  client: string;
  role: string;
  summary: string;
  cover: string;
  sections: { heading: string; body: string; image?: string }[];
  link?: { label: string; href: string };
};

export const projects: Project[] = [
  {
    slug: "project-one",
    title: "예시 프로젝트 하나1",
    year: "2026",
    client: "회사 이름",
    role: "UX 설계, UI 디자인",
    summary: "어떤 문제를 풀었는지 한 문장으로 적어 주세요.",
    cover: "/work/project-one.svg",
    sections: [
      {
        heading: "배경",
        body: "프로젝트를 시작한 이유와 당시 상황을 적어 주세요.",
      },
      {
        heading: "한 일",
        body: "내가 맡은 역할과 구체적으로 만든 것을 적어 주세요.",
        image: "/work/project-one.svg",
      },
      {
        heading: "결과",
        body: "출시 후 달라진 점이나 배운 점을 적어 주세요.",
      },
    ],
    link: { label: "서비스 보기", href: "https://example.com" },
  },
  {
    slug: "project-two",
    title: "예시 프로젝트 둘2",
    year: "2025",
    client: "회사 이름",
    role: "웹 퍼블리싱, 인터랙션",
    summary: "어떤 문제를 풀었는지 한 문장으로 적어 주세요.",
    cover: "/work/project-two.svg",
    sections: [
      { heading: "배경", body: "프로젝트를 시작한 이유와 당시 상황을 적어 주세요." },
      { heading: "한 일", body: "내가 맡은 역할과 구체적으로 만든 것을 적어 주세요." },
    ],
  },
  {
    slug: "project-three",
    title: "예시 프로젝트 셋",
    year: "2025",
    client: "개인 작업",
    role: "브랜딩, 웹사이트",
    summary: "어떤 문제를 풀었는지 한 문장으로 적어 주세요.",
    cover: "/work/project-three.svg",
    sections: [
      { heading: "배경", body: "프로젝트를 시작한 이유와 당시 상황을 적어 주세요." },
      { heading: "한 일", body: "내가 맡은 역할과 구체적으로 만든 것을 적어 주세요." },
    ],
  },
  {
    slug: "project-four",
    title: "예시 프로젝트 넷",
    year: "2024",
    client: "회사 이름",
    role: "디자인 시스템",
    summary: "어떤 문제를 풀었는지 한 문장으로 적어 주세요.",
    cover: "/work/project-four.svg",
    sections: [
      { heading: "배경", body: "프로젝트를 시작한 이유와 당시 상황을 적어 주세요." },
      { heading: "한 일", body: "내가 맡은 역할과 구체적으로 만든 것을 적어 주세요." },
    ],
  },
];
