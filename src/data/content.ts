import { SECTION_IDS } from "../constants/sectionIds";
import type { ILink, ISiteContent } from "../types/content";

// 사이트 문구와 링크는 모두 이 파일에서만 고친다

const EMAIL_ADDRESS = "alsals982001@gmail.com";

const EMAIL_LINK: ILink = {
  label: "이메일",
  href: `mailto:${EMAIL_ADDRESS}`,
  isExternal: false,
};

const GITHUB_LINK: ILink = {
  label: "GitHub",
  href: "https://github.com/als982001",
  isExternal: true,
};

const LINKEDIN_LINK: ILink = {
  label: "LinkedIn",
  href: "https://www.linkedin.com/in/jaeminju",
  isExternal: true,
};

const VELOG_LINK: ILink = {
  label: "velog",
  href: "https://velog.io/@jaeminals/posts",
  isExternal: true,
};

export const siteContent: ISiteContent = {
  navItems: [
    { label: "소개", targetId: SECTION_IDS.about },
    { label: "경력", targetId: SECTION_IDS.experience },
    { label: "프로젝트", targetId: SECTION_IDS.projects },
    { label: "성장", targetId: SECTION_IDS.growth },
    { label: "연락", targetId: SECTION_IDS.contact },
  ],

  profile: {
    name: "주재민",
    role: "FRONTEND DEVELOPER",
    headline: "복잡한 업무 규칙을 정확한 화면으로 옮기는 주재민입니다.",
    intro:
      "2023년부터 B2B HR SaaS에서 평가·급여·연말정산 기능을 만들고 있어요. 입력 검증과 데이터 흐름을 꼼꼼히 설계하는 일에 강하고, 요즘은 DB·백엔드로 영역을 넓히는 중이에요.",
    skills: [
      "React",
      "TypeScript",
      "Next.js",
      "TanStack Query",
      "Redux Toolkit",
      "Supabase",
    ],
    links: [GITHUB_LINK, LINKEDIN_LINK, VELOG_LINK, EMAIL_LINK],
    documents: [
      { label: "이력서 PDF", href: "/resume.pdf" },
      { label: "포트폴리오 PDF", href: "/portfolio.pdf" },
    ],
  },

  experiences: [
    {
      company: "휴먼컨설팅그룹",
      role: "Frontend Developer",
      period: "2023.10 – 현재",
      summary:
        "B2B HR SaaS '탈렌엑스'의 성과·평가 / 급여·원천세·연말정산 영역 개발",
      highlights: [
        "평가 항목 하나에 여러 평가 방식(점수·텍스트·선택형)을 조합할 수 있도록 구조를 확장",
        "원천세 엑셀 일괄 업로드에서 잘못된 데이터는 막고, 계산 차이는 확인 후 진행하도록 검증 흐름 설계",
        "연말정산 공제자료 화면을 대상자 선택부터 계산 결과 확인까지 신규 구축",
      ],
    },
  ],

  projects: [
    {
      id: "clash",
      name: "Code Clash",
      period: "2026.04 – 2026.06",
      problem: "알고리즘을 혼자 풀면 금방 지루해짐",
      built: "실시간 1:1 코딩 대전, 서버 채점, AI 코드 리뷰",
      learned: "DB 권한 설계, AI 제안을 실제 코드·DB와 대조해 검증",
      stack: ["Next.js", "TypeScript", "Supabase", "Gemini"],
      imageSrc: "/images/projects/code-clash.png",
      imageAlt: "Code Clash 대전 화면: 문제, 코드 에디터, 테스트 3/3 통과",
      demoUrl: "https://code-clash-mocha.vercel.app",
      githubUrl: "https://github.com/als982001/code-clash",
    },
    {
      id: "voca",
      name: "Snap Voca",
      period: "2025.12 – 2026.03",
      problem: "원서 속 모르는 단어를 정리하기 번거로움",
      built: "사진·PDF에서 단어를 추출해 원문 위치에 표시",
      learned: "PDF 렌더링 타이밍 처리, 서버 상태 관리",
      stack: ["React", "TypeScript", "Supabase", "Gemini"],
      imageSrc: "/images/projects/snap-voca.png",
      imageAlt:
        "Snap Voca 결과 화면: 원문에서 선택한 단어와 단어 카드가 함께 강조됨",
      demoUrl: "https://ai-vocab-generator.vercel.app",
      githubUrl: "https://github.com/als982001/ai-vocab-generator",
    },
  ],

  projectCardLabels: {
    problem: "문제",
    built: "만든 것",
    learned: "배운 것",
    demo: "직접 써보기",
    github: "GitHub",
    imagePlaceholder: "스크린샷 준비 중",
  },

  growth: [
    {
      title: "DB·백엔드 학습 기록",
      description:
        "SQLite → MySQL → PostgreSQL → Redis로 이어지는 SQL 학습 시리즈 15편을 velog에 기록하고 있어요.",
      link: { ...VELOG_LINK, label: "velog에서 보기" },
    },
    {
      title: "AI와 일하는 방식",
      description:
        "Claude Code로 설계·구현·리뷰를 하되, 제안은 실제 코드·DB 상태와 대조해 검증해요. Code Clash의 매칭 큐 권한 문제도 이렇게 찾아 고쳤어요.",
      link: null,
    },
  ],

  // 연락 섹션에서는 이메일 주소를 글자 그대로 보여준다
  contactLinks: [
    { ...EMAIL_LINK, label: EMAIL_ADDRESS },
    GITHUB_LINK,
    LINKEDIN_LINK,
    VELOG_LINK,
  ],

  copyright: "© 2026 주재민",
};
