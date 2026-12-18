// 사이트 전체에 쓰이는 기본 정보입니다. 이 파일만 고치면 이름, 소개, 연락처가 바뀝니다.

export const site = {
  name: "Jiseon",
  title: "Jiseon 포트폴리오",
  role: "웹 디자이너, 프론트엔드 개발자",
  intro:
    "화면을 설계하고 직접 만듭니다. 복잡한 서비스를 처음 쓰는 사람도 헤매지 않게 정리하는 일을 좋아합니다.",
  about: [
    "여기에 자기소개를 적어 주세요. 어떤 일을 해 왔고, 지금 어떤 일을 하고 싶은지 두세 문장이면 충분합니다.",
    "두 번째 문단에는 일하는 방식이나 관심 분야를 적어 두면 좋습니다.",
  ],
  skills: ["Figma", "HTML, CSS", "JavaScript", "React, Next.js", "디자인 시스템"],
  email: "hello@example.com",
  // 방명록 연결 정보. Supabase 대시보드 > Project Settings > API Keys 에서 복사해 넣으세요.
  // publishable(또는 anon) 키는 공개돼도 괜찮은 키입니다. secret(service_role) 키는 절대 넣지 마세요.
  guestbook: {
    supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL ?? "",
    supabaseKey: process.env.NEXT_PUBLIC_SUPABASE_KEY ?? "",
  },
  links: [
    { label: "GitHub", href: "https://github.com/jisuring" },
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
  ],
};
