# 포트폴리오 사이트 구현 계획서

> **에이전트용 안내:** 이 계획은 사용자가 정한 세션 구조(기획서 9장)로 실행한다. 세션 2가 단계별 태스크를 구현하고, 세션 3이 리뷰하고, 세션 1이 단계 경계마다 사용자 승인을 받는다. 체크박스(`- [ ]`)로 진행을 표시한다.

**목표:** 이직용 한 페이지 포트폴리오를 Vite + React + TypeScript로 만들고 `https://als982001.github.io`에 GitHub Actions로 배포한다.

**구조:** 모든 문구·링크는 `src/data/content.ts` 한 파일에 두고, 섹션 컴포넌트는 그 데이터를 받아 그리기만 한다. 스타일은 CSS Modules + 전역 CSS 변수. 겹친 카드는 React 상태(`data-pos` 속성)와 CSS 미디어 쿼리로 구현해서, 데스크톱 마우스 환경에서만 겹치고 그 외에는 세로 목록이 된다.

**기술:** Vite (react-ts 템플릿), React, TypeScript, CSS Modules, Vitest + jsdom + React Testing Library + jest-dom, GitHub Actions (Pages)

**기획서:** `docs/superpowers/specs/2026-12-06-portfolio-site-design.md` (저장소로 옮기기 전: 세션 임시 폴더의 같은 이름 파일). 실행자는 기획서와 이 계획서를 함께 읽는다.

## 전역 제약

- 저장소 위치: 이 저장소 루트 (사용자가 `git init`)
- **사용자의 실제 전화번호(어떤 표기든)가 소스·문서·커밋 기록·빌드 결과·PDF 어디에도 있으면 안 된다.** 실제 번호는 이 계획서에도 적지 않는다. 테스트에는 가짜 번호 `010-1234-5678`만 쓴다
- 연락 수단: 이메일 `alsals982001@gmail.com`(mailto), GitHub `https://github.com/als982001`, LinkedIn `https://www.linkedin.com/in/jaeminju`, velog `https://velog.io/@jaeminals/posts`
- 한국어만. 연차는 "3년째" 같은 표현 금지, "2023년부터"처럼 시작 시점으로
- 톤 A: 배경 `#ffffff`, 포인트 `#2563eb`, 본문 `#111`, 보조 `#555`, 흐림 `#888`, 구분선 `#eee`. 폰트 Pretendard(CDN), 대체 시스템 폰트
- 모바일 기준: 768px 미만. 겹친 카드는 `(min-width: 880px) and (hover: hover) and (pointer: fine)`에서만 (768~879px 창은 세로 목록. 카드 폭 480px + 오프셋 260px + 회전이 768px 창 안쪽 폭을 넘어 가로 스크롤이 생겨서 2026-12-06 사용자 결정으로 변경)
- Vite `base`는 `/`
- 사용자 코드 컨벤션 (`~/.claude/CODE_CONVENTIONS.md`): interface 이름 `I` 접두사, 논리 단위 사이 빈 줄, 구조 분해 할당, 공용 함수는 JSDoc(`@param`, `@return`) + **매개변수는 하나여도 객체**, 일반 함수의 return은 객체로 감싸기. **단 React 컴포넌트는 JSX를 반환해야 하므로 이 규칙의 예외** (팀 리드 해석)
- 외부 링크는 `target="_blank" rel="noopener noreferrer"`
- 테스트 파일은 `tests/` 폴더에
- 커밋: Conventional Commits, 단계별 브랜치 `feature/...`, **사용자가 "커밋해줘"라고 한 뒤에만** 세션 2가 커밋
- 새 의존성은 이 계획에 적힌 것만. 추가가 필요하면 세션 1에 먼저 묻는다
- **이 프로젝트에 한해** 세션 2·3은 `npm test`, `npm run build`, 린트·타입 체크를 매번 묻지 않고 실행해도 된다 (사용자 허용, 2026-12-06). 결과는 리뷰 보고에 첨부

## 리뷰 집중 포인트

태스크 테스트만으로는 잘 안 잡히고, 실제 방문자에게 가장 먼저 문제가 될 다섯 가지. 세션 3은 매 단계 이 목록을 확인한다.

1. **가로가 넓은 터치 기기(아이패드 가로 등)**: 겹친 카드가 아니라 세로 목록으로 보여야 한다. 블러가 걸린 채 마우스 없이 갇히면 안 됨 → 3단계 Task 3.3 브라우저 확인 단계
2. **키보드·화면 낭독기 사용자**: Tab으로 뒤 카드가 앞으로 와야 하고, 블러된 카드에 `aria-hidden`이 붙으면 안 된다 → Task 3.2 테스트
3. **아직 없는 자료**: PDF 목록이 비어 있으면 PDF 버튼이 아예 없어야 하고, 스크린샷이 `null`이면 회색 자리 표시가 나와야 한다. 깨진 이미지 아이콘 금지 → Task 2.2, 3.1 테스트
4. **모바일 메뉴**: 메뉴 링크를 누르면 메뉴가 닫히고, 모든 메뉴 항목이 실제 존재하는 섹션 id를 가리켜야 한다 → Task 2.3 테스트
5. **전화번호 유출**: 데이터 파일, 빌드 결과(`dist/`), PDF 어디에도 없어야 한다 → Task 2.1 테스트, Task 5.2 빌드 결과 검사, 0단계 PDF 검사

---

## 0단계: 준비 (세션 1, 사용자 승인 후)

- [ ] 사용자가 폴더 생성 + `git init` 완료했는지 확인 (`git -C <저장소> rev-parse --show-toplevel`이 저장소 경로를 출력해야 함. 홈 경로가 나오면 중단)
- [ ] 기획서 → `docs/superpowers/specs/2026-12-06-portfolio-site-design.md`, 계획서 → `docs/superpowers/plans/2026-12-06-portfolio-site-plan.md`, 시안 → `docs/superpowers/mockups/`로 복사
- [ ] 홈 `~/.gitignore`에 `blog-drafts/` 한 줄 추가, `mkdir -p ~/blog-drafts/portfolio-site`
- [ ] 확인: `git -C ~ check-ignore blog-drafts/x.md` → `blog-drafts/x.md` 출력
- [ ] 스크린샷: Code Clash는 Next.js 개발 모드 표시만 지우고 전체 화면 유지(1985×975), Snap Voca는 원문 페이지 + 단어 카드 영역으로 자름(1390×655). `public/images/projects/`
- [ ] 세션 2·3·4 생성
- 2026-12-06 사용자가 전화번호 제거본 PDF 2개(이력서, 포트폴리오)를 제공했고, 세션 1 검사 통과: 본문 텍스트·링크 주석·문서 속성·원본 바이트 모두 전화번호 없음, 첫 페이지 렌더링 화면에서도 없음. 원본 위치 `~/Desktop/work/이력서 관련/주재민_*_전화번호_X.pdf`. 0단계에서 `public/`으로 복사
- [ ] 검사 통과한 두 PDF를 `public/resume.pdf`(이력서), `public/portfolio.pdf`(포트폴리오)로 복사. 복사본의 SHA-256이 원본과 같은지 확인
- (PDF를 다시 받게 되면) 세션 1이 같은 방식으로 검사해 결과를 사용자에게 보여준 뒤 교체한다. 검사 방법: macOS PDFKit으로 텍스트 추출 + `mdls`로 메타데이터 확인, 패턴 `(?:\+82[\s.-]?|0)1[016789][\s.-]?\d{3,4}[\s.-]?\d{4}` (국제 표기 `+82` 포함, 2026-12-06 사용자 승인으로 확장)

---

## 1단계: 프로젝트 세팅 (브랜치 `feature/project-setup`)

### Task 1.1: Vite 프로젝트 + 테스트 환경

**파일:**

- 생성: 템플릿 기본 파일 (`package.json`, `vite.config.ts`, `tsconfig*.json`, `index.html`, `src/main.tsx`, `src/App.tsx`, ESLint 설정)
- 생성: `tests/setup.ts`, `tests/App.test.tsx`
- 삭제: 템플릿 데모 파일 (`src/assets/react.svg`, `public/vite.svg`, `src/App.css`의 데모 스타일, 카운터 코드)

**인터페이스:**

- 만드는 것: `App` 기본 내보내기 컴포넌트, `npm test` 스크립트(`vitest run`)

- [ ] **Step 1: 템플릿 생성.** 저장소 폴더에는 이미 `.git`과 `docs/`가 있어서 빈 폴더가 아니다. 임시 폴더에 만든 뒤 복사한다:
      `npm create vite@latest /tmp/portfolio-scaffold -- --template react-ts` 후 `.git`·`docs`를 건드리지 않고 파일을 저장소로 복사, 임시 폴더 삭제
- [ ] **Step 2: 의존성 설치.** `npm install` 후 `npm install -D vitest jsdom @testing-library/react @testing-library/jest-dom @testing-library/user-event`
- [ ] **Step 3: 테스트 환경 설정.** `vite.config.ts`를 `vitest/config`의 `defineConfig`로 바꾸고 `test: { environment: 'jsdom', setupFiles: './tests/setup.ts' }`. `tests/setup.ts`는 `import '@testing-library/jest-dom/vitest'`. `package.json`에 `"test": "vitest run"`
- [ ] **Step 4: 실패하는 테스트 작성** `tests/App.test.tsx`
  ```tsx
  test("페이지에 이름이 보인다", () => {
    render(<App />);

    expect(screen.getAllByText("주재민").length).toBeGreaterThan(0);
  });
  ```
- [ ] **Step 5: 실행해서 실패 확인.** `npm test` → FAIL (템플릿 App에 이름 없음)
- [ ] **Step 6: `App`을 최소 형태로.** 데모 코드 제거, `<main>` 안에 `주재민` 텍스트만
- [ ] **Step 7: 통과 확인.** `npm test` → PASS, `npm run build` → 성공
- [ ] **Step 8: 커밋 (사용자 "커밋해줘" 후).** 세팅과 테스트 환경을 나눠 2개: `chore: Vite React TypeScript 프로젝트 초기화`, `chore: Vitest 테스트 환경 구성`

### Task 1.2: 전역 스타일 토큰

**파일:**

- 생성: `src/styles/global.css` (CSS 변수, 리셋, 본문 폰트)
- 수정: `src/main.tsx` (global.css import), `index.html` (`lang="ko"`, Pretendard CDN `<link>`, 임시 `<title>주재민 | Frontend Developer</title>`)

**인터페이스:**

- 만드는 것: CSS 변수 `--color-bg #ffffff`, `--color-accent #2563eb`, `--color-text #111`, `--color-text-sub #555`, `--color-text-muted #888`, `--color-border #eee`, `--content-max-width`(빌더 재량, 시안 기준 약 960px), `--bp-mobile`은 CSS 변수로 쓸 수 없으니 미디어 쿼리에 `768px`를 직접 쓴다

- [ ] **Step 1:** 위 변수와 기본 스타일 작성. `@media (prefers-reduced-motion: reduce)`에서 `transition`·`animation` 끄는 전역 규칙 포함
- [ ] **Step 2: 확인.** `npm run dev`로 열어 Pretendard가 적용됐는지 눈으로 확인 (세션 3 리뷰 때 스크린샷 첨부)
- [ ] **Step 3: 커밋 (사용자 "커밋해줘" 후).** `style: 전역 디자인 토큰과 기본 스타일 추가`

**1단계 끝:** 세션 3 리뷰 → 세션 1 보고 → 사용자 승인 → 커밋 → main 병합 → 세션 4 블로그 초안

---

## 2단계: 데이터 파일 + 기본 섹션 (브랜치 `feature/base-sections`)

### Task 2.1: 콘텐츠 타입 + 데이터 파일 + 전화번호 가드

**파일:**

- 생성: `src/types/content.ts`, `src/data/content.ts`, `src/constants/sectionIds.ts`, `src/utils/privacy.ts`, `src/utils/link.ts`
- 테스트: `tests/content.test.ts`, `tests/utils.test.ts`

**인터페이스:**

- 만드는 것:
  ```ts
  // src/constants/sectionIds.ts
  export const SECTION_IDS = {
    about: "about",
    experience: "experience",
    projects: "projects",
    growth: "growth",
    contact: "contact",
  } as const;

  export type SectionId = (typeof SECTION_IDS)[keyof typeof SECTION_IDS];

  // src/types/content.ts
  export interface ILink {
    label: string;
    href: string;
    isExternal: boolean;
  }
  export interface IDocumentLink {
    label: string;
    href: string;
  }
  export interface INavItem {
    label: string;
    targetId: SectionId;
  }
  export interface IProfile {
    name: string;
    role: string;
    headline: string;
    intro: string;
    skills: string[];
    links: ILink[];
    documents: IDocumentLink[];
  }
  export interface IExperience {
    company: string;
    role: string;
    period: string;
    summary: string;
    highlights: string[];
  }
  export interface IProject {
    id: string;
    name: string;
    period: string;
    problem: string;
    built: string;
    learned: string;
    stack: string[];
    imageSrc: string | null;
    imageAlt: string;
    demoUrl: string;
    githubUrl: string;
  }
  export interface IGrowthItem {
    title: string;
    description: string;
    link: ILink | null;
  }
  export interface ISiteContent {
    navItems: INavItem[];
    profile: IProfile;
    experiences: IExperience[];
    projects: IProject[];
    growth: IGrowthItem[];
    contactLinks: ILink[];
  }

  // src/data/content.ts
  export const siteContent: ISiteContent;

  // src/utils/privacy.ts
  /** 텍스트에서 한국 휴대폰 번호 형태를 찾는다 */
  export function findPhoneNumbers({ text }: { text: string }): {
    matches: string[];
  };

  // src/utils/link.ts
  /** 외부 링크면 새 탭 속성을, 아니면 빈 객체를 돌려준다 */
  export function getExternalLinkProps({
    isExternal,
  }: {
    isExternal: boolean;
  }): { linkProps: { target?: "_blank"; rel?: "noopener noreferrer" } };
  ```
- 데이터 값: 기획서 3장의 문구·표·링크 목록을 그대로 옮긴다. `profile.documents`는 `[{ label: '이력서 PDF', href: '/resume.pdf' }, { label: '포트폴리오 PDF', href: '/portfolio.pdf' }]` 순서. 프로젝트 이미지는 `imageSrc: '/images/projects/code-clash.png'`(alt: `Code Clash 대전 화면: 문제, 코드 에디터, 테스트 3/3 통과`), `'/images/projects/snap-voca.png'`(alt: `Snap Voca 결과 화면: 원문에서 선택한 단어와 단어 카드가 함께 강조됨`). 0단계에서 준비 완료. 프로젝트 순서는 Code Clash(`id: 'clash'`) 먼저, Snap Voca(`id: 'voca'`) 다음. 성장 항목의 AI 사례는 `link: null`

- [ ] **Step 1: 실패하는 테스트 작성**
  - `tests/utils.test.ts`
    - `findPhoneNumbers({ text: '연락처 010 1234 5678' }).matches`의 길이 1, `'010-1234-5678'`, `'01012345678'`도 각각 1 (가짜 번호만 사용)
    - `findPhoneNumbers({ text: '2023.10 – 현재' }).matches` 길이 0
    - `getExternalLinkProps({ isExternal: true }).linkProps` → `{ target: '_blank', rel: 'noopener noreferrer' }`, `false`면 `{}`
  - `tests/content.test.ts`
    - `findPhoneNumbers({ text: JSON.stringify(siteContent) }).matches` 길이 0
    - `siteContent.projects.map(p => p.id)` → `['clash', 'voca']`
    - `siteContent.profile.documents.map(d => d.href)` → `['/resume.pdf', '/portfolio.pdf']`
    - 모든 `navItems[].targetId`가 `Object.values(SECTION_IDS)`에 포함
    - `JSON.stringify(siteContent)`에 `'3년째'` 미포함
- [ ] **Step 2: 실패 확인.** `npm test` → FAIL (모듈 없음)
- [ ] **Step 3: 구현.** 위 시그니처대로. 전화번호 정규식은 `/(?:\+82[\s.-]?|0)1[016789][\s.-]?\d{3,4}[\s.-]?\d{4}/g` (국제 표기 `+82` 포함, 2026-12-06 사용자 승인으로 확장)
- [ ] **Step 4: 통과 확인.** `npm test` → PASS
- [ ] **Step 5: 커밋 (사용자 "커밋해줘" 후).** `feat: 콘텐츠 타입과 데이터 파일 추가`

### Task 2.2: 소개(Hero) 섹션

**파일:**

- 생성: `src/components/Hero/Hero.tsx`, `src/components/Hero/Hero.module.css`
- 테스트: `tests/Hero.test.tsx`

**인터페이스:**

- 사용: `IProfile`, `getExternalLinkProps`, `SECTION_IDS.about`
- 만드는 것: `Hero({ profile }: { profile: IProfile })` → `<section id="about">`

- [ ] **Step 1: 실패하는 테스트 작성**
  - 헤드라인이 `heading`(level 1)으로 보인다
  - GitHub·LinkedIn·velog 링크가 각자 `href`를 갖고 `target="_blank"`, `rel="noopener noreferrer"`
  - 이메일 링크 `href`가 `mailto:alsals982001@gmail.com`이고 `target` 없음
  - `documents: []`이면 `PDF` 텍스트를 가진 링크가 **하나도 없다**
  - `documents`가 두 개면 `이력서 PDF`, `포트폴리오 PDF` 링크가 그 순서로 있고, 각 `href`가 맞으며 새 탭(`target="_blank"`, `rel="noopener noreferrer"`)으로 열린다
- [ ] **Step 2: 실패 확인** → FAIL
- [ ] **Step 3: 구현.** 라벨(`FRONTEND DEVELOPER`) → h1 헤드라인 → 소개 문단 → 링크 버튼 줄(PDF 두 개는 강조 버튼) → 기술 한 줄. 모바일에서 버튼 줄바꿈, PDF 버튼 두 개는 가로 꽉 차게
- [ ] **Step 4: 통과 확인** → PASS
- [ ] **Step 5: 커밋 (사용자 "커밋해줘" 후).** `feat: 소개 섹션 추가`

### Task 2.3: 내비게이션 (데스크톱 링크 + 모바일 햄버거)

**파일:**

- 생성: `src/components/Nav/Nav.tsx`, `src/components/Nav/Nav.module.css`
- 테스트: `tests/Nav.test.tsx`

**인터페이스:**

- 사용: `INavItem[]`
- 만드는 것: `Nav({ name, items }: { name: string; items: INavItem[] })`, 상단 고정

- [ ] **Step 1: 실패하는 테스트 작성**
  - 각 항목 링크의 `href`가 `#${targetId}`
  - 메뉴 버튼(`aria-label="메뉴 열기"`, `aria-expanded="false"`)을 누르면 `aria-expanded="true"`
  - 메뉴가 열린 상태에서 항목 링크를 누르면 `aria-expanded="false"`로 돌아간다
- [ ] **Step 2: 실패 확인** → FAIL
- [ ] **Step 3: 구현.** 768px 이상에선 메뉴 버튼 숨기고 링크 가로 배치, 미만에선 버튼 + 펼침 목록. 고정 헤더에 섹션 제목이 가려지지 않게 `scroll-margin-top` (전역 또는 섹션 공통)
- [ ] **Step 4: 통과 확인** → PASS
- [ ] **Step 5: 커밋 (사용자 "커밋해줘" 후).** `feat: 내비게이션과 모바일 메뉴 추가`

### Task 2.4: 경력 · 성장 · 연락 섹션 + App 조립

**파일:**

- 생성: `src/components/Experience/Experience.tsx`(+ `.module.css`), `src/components/Growth/Growth.tsx`(+ css), `src/components/Contact/Contact.tsx`(+ css), `src/components/Section/Section.tsx`(+ css, 공통 섹션 틀: id, 작은 파란 라벨, 위쪽 구분선)
- 수정: `src/App.tsx`
- 테스트: `tests/App.test.tsx` (확장)

**인터페이스:**

- 만드는 것:
  - `Section({ id, label, children }: { id: SectionId; label: string; children: ReactNode })`
  - `Experience({ experiences }: { experiences: IExperience[] })`
  - `Growth({ items }: { items: IGrowthItem[] })` — `link`가 있을 때만 링크 렌더
  - `Contact({ links }: { links: ILink[] })`
- 프로젝트 섹션 자리는 3단계에서 채운다. 지금은 `Section id="projects"`만 두고 비워둔다

- [ ] **Step 1: 실패하는 테스트 작성** (`tests/App.test.tsx`)
  - `SECTION_IDS`의 다섯 id 모두에 해당하는 요소가 문서에 존재 (`document.getElementById`)
  - `휴먼컨설팅그룹`, `2023.10 – 현재`, 대표 업무 3줄이 보인다
  - 성장 섹션에 velog 링크가 있다
  - 렌더된 `document.body.textContent`에 `findPhoneNumbers` 결과 0개
- [ ] **Step 2: 실패 확인** → FAIL
- [ ] **Step 3: 구현.** App은 `Nav` + `main` 안에 Hero → Experience → Projects 자리 → Growth → Contact, 마지막에 짧은 저작권 줄
- [ ] **Step 4: 통과 확인** → PASS. `npm run dev`로 데스크톱·모바일(375px) 화면 확인
- [ ] **Step 5: 커밋 (사용자 "커밋해줘" 후).** 섹션 틀 / 경력 / 성장·연락 / App 조립으로 나눠도 되고, 한 줄로 설명되면 합쳐도 된다

**2단계 끝:** 리뷰 → 보고 → 승인 → 커밋 → 병합 → 블로그 초안

---

## 3단계: 개인 프로젝트 섹션 (브랜치 `feature/project-stack`)

시안: `docs/superpowers/mockups/projects-stack-v2.html` (값의 기준)

### Task 3.1: 프로젝트 카드

**파일:**

- 생성: `src/components/Projects/ProjectCard.tsx`, `src/components/Projects/ProjectCard.module.css`
- 테스트: `tests/ProjectCard.test.tsx`

**인터페이스:**

- 만드는 것: `ProjectCard({ project }: { project: IProject })` — 카드 내용만. 위치·블러는 3.2가 바깥에서 준다

- [ ] **Step 1: 실패하는 테스트 작성**
  - 이름이 heading(level 3)으로 보인다
  - `문제`, `만든 것`, `배운 것` 라벨과 각 문구가 보인다
  - `직접 써보기` 링크 `href` = `demoUrl`, `GitHub` 링크 `href` = `githubUrl`, 둘 다 새 탭
  - `imageSrc: null`이면 `img` 요소가 없고, 자리 표시 요소(`data-testid="project-image-placeholder"`)가 있다
  - `imageSrc`가 있으면 `img`의 `alt`가 `imageAlt`
- [ ] **Step 2: 실패 확인** → FAIL
- [ ] **Step 3: 구현.** 스크린샷(없으면 회색 자리, 높이 약 96px) → 이름 → 3줄 → 기술 → 링크 두 개
- [ ] **Step 4: 통과 확인** → PASS
- [ ] **Step 5: 커밋 (사용자 "커밋해줘" 후).** `feat: 프로젝트 카드 컴포넌트 추가`

### Task 3.2: 겹친 카드 동작

**파일:**

- 생성: `src/hooks/useFrontCard.ts`, `src/components/Projects/ProjectStack.tsx`, `src/components/Projects/ProjectStack.module.css`
- 수정: `src/App.tsx` (projects 자리에 `ProjectStack`)
- 테스트: `tests/ProjectStack.test.tsx`

**인터페이스:**

- 사용: `ProjectCard`, `IProject`
- 만드는 것:
  - `useFrontCard({ initialId }: { initialId: string }): { frontId: string; bringToFront: ({ id }: { id: string }) => void }`
  - `ProjectStack({ projects }: { projects: IProject[] })` — 카드마다 감싸는 요소에 `data-pos="front" | "back"`, `data-id`, `tabIndex={0}`

- [ ] **Step 1: 실패하는 테스트 작성**
  - 처음엔 `clash` 래퍼가 `data-pos="front"`, `voca`가 `"back"`
  - `voca` 래퍼에 `mouseEnter` → `voca`가 front, `clash`가 back
  - 그 뒤 `mouseLeave`해도 `voca`가 front 유지
  - `clash` 래퍼에 `focus` → `clash`가 front
  - 어떤 래퍼에도 `aria-hidden` 속성이 없다
  - 두 카드의 텍스트가 모두 문서에 있다 (블러는 시각 효과일 뿐)
- [ ] **Step 2: 실패 확인** → FAIL
- [ ] **Step 3: 구현.** 상태는 훅, 시각 효과는 CSS. 값은 시안 그대로:
  - 래퍼 위치는 `data-id`로 고정: `clash` 왼쪽 0, `voca` 왼쪽 260px. **`data-pos`로는 위치를 바꾸지 않는다** (깜빡임 방지)
  - front: `translateY(0) rotate(-1.5deg)`, z-index 2, 블러 없음, 파란 그림자
  - back: `translateY(24px) rotate(2.5deg) scale(.94)`, z-index 1, `blur(3px)`, `opacity .75`
  - 전환 `.45s cubic-bezier(.2,.8,.2,1)`, `:focus-visible` 파란 테두리
  - 이 모든 겹침 스타일은 `@media (min-width: 880px) and (hover: hover) and (pointer: fine)` 안에만. 밖에서는 세로로 쌓고 블러·회전 없음 (768px에서 880px로 변경, 전역 제약 참고)
- [ ] **Step 4: 통과 확인** → PASS
- [ ] **Step 5: 커밋 (사용자 "커밋해줘" 후).** `feat: 프로젝트 겹친 카드 효과 추가`

### Task 3.3: 브라우저 확인 (세션 3)

- [ ] 데스크톱 폭 마우스 환경: 뒤 카드 hover 시 앞으로 오고 깜빡이지 않음
- [ ] 키보드 Tab만으로 두 카드 모두 앞으로 가져올 수 있음
- [ ] 375px 모바일: 세로 두 장, 둘 다 선명
- [ ] 경계 폭(마우스): 800·879px은 세로 목록, 880px은 겹침. 앞/뒤 두 상태 모두 가로 넘침 없음 (`scrollWidth` ≤ `clientWidth`)
- [ ] 1024px 터치 에뮬레이션(태블릿 가로): 세로 목록, 블러 없음 ← **리뷰 집중 1번**
- [ ] `prefers-reduced-motion: reduce` 에뮬레이션: 전환 없이 즉시 바뀜
- 결과는 스크린샷과 함께 리뷰 보고에 첨부

**3단계 끝:** 리뷰 → 보고 → 승인 → 커밋 → 병합 → 블로그 초안

---

## 4단계: 마감 (브랜치 `feature/polish`)

### Task 4.1: 스크롤 등장 효과

**파일:**

- 생성: `src/hooks/useRevealOnScroll.ts`, `src/components/Reveal/Reveal.tsx`(+ css)
- 수정: `src/components/Section/Section.tsx` (내용을 `Reveal`로 감쌈)
- 테스트: `tests/Reveal.test.tsx`

**인터페이스:**

- 만드는 것: `useRevealOnScroll<T extends HTMLElement>(): { ref: RefObject<T | null>; isVisible: boolean }`, `Reveal({ children }: { children: ReactNode })`

- [ ] **Step 1: 실패하는 테스트 작성**
  - `IntersectionObserver`가 없는 환경(jsdom 기본)에서는 처음부터 보인다 (`data-visible="true"`). 내용이 영영 안 보이는 일이 없게
  - `IntersectionObserver`를 모킹해 교차 콜백을 부르면 `data-visible="true"`로 바뀐다
- [ ] **Step 2: 실패 확인** → FAIL
- [ ] **Step 3: 구현.** 한 번 보이면 관찰 해제. 효과는 살짝 아래에서 떠오르며 나타나는 정도 (거리·시간 빌더 재량, 과하지 않게). reduced-motion이면 전역 규칙으로 즉시 표시. useEffect 정리 함수에서 `disconnect`
- [ ] **Step 4: 통과 확인** → PASS
- [ ] **Step 5: 커밋 (사용자 "커밋해줘" 후).** `feat: 섹션 스크롤 등장 효과 추가`

### Task 4.2: 메타 태그 · 파비콘 · OG 이미지

**파일:**

- 수정: `index.html`
- 생성: `public/favicon.svg`, `public/og-image.png`(1200×630), `scripts/og-image.html`(이미지 원본 템플릿)

- [ ] **Step 1:** `index.html`에 `<title>주재민 | Frontend Developer</title>`, `description`, `og:title`, `og:description`, `og:type=website`, `og:url=https://als982001.github.io/`, `og:image=https://als982001.github.io/og-image.png`(절대 주소), `twitter:card=summary_large_image`
- [ ] **Step 2:** 파비콘: 파란(`#2563eb`) 바탕 흰 글자 이니셜 SVG
- [ ] **Step 3:** OG 이미지: 흰 배경에 `FRONTEND DEVELOPER` 라벨, 이름, 헤드라인만. `scripts/og-image.html`을 1200×630으로 열어 스크린샷해 PNG로 저장 (도구는 빌더 재량). **전화번호 없음 확인**
- [ ] **Step 4: 확인.** `npm run build` 후 `dist/index.html`에 위 메타 태그가 있고 `dist/og-image.png`, `dist/favicon.svg` 존재
- [ ] **Step 5: 커밋 (사용자 "커밋해줘" 후).** `feat: 공유용 메타 태그와 파비콘 추가`

### Task 4.3: README

**파일:** 생성/교체 `README.md`

- [ ] **Step 1:** 기획서 8장 항목: 만든 이유, 기술 선택 이유(기획서 5장 표 요약), 로컬 실행(`npm install`, `npm run dev`, `npm test`), 배포 방식(main 푸시 → Actions), **문구 수정은 `src/data/content.ts`만**, PDF·스크린샷 교체 방법(`public/` 경로와 데이터 필드). 사이트 주소 링크. 전화번호 없음
- [ ] **Step 2: 커밋 (사용자 "커밋해줘" 후).** `docs: README 작성`

**4단계 끝:** 리뷰 → 보고 → 승인 → 커밋 → 병합 → 블로그 초안

---

## 5단계: 배포 (브랜치 `feature/deploy`)

### Task 5.1: GitHub Actions 워크플로

**파일:** 생성 `.github/workflows/deploy.yml`

- [ ] **Step 1:** Vite 공식 문서의 GitHub Pages 예시 기반 (main 푸시 + 수동 실행, 권한 `contents: read` / `pages: write` / `id-token: write`, `concurrency: pages`, checkout → setup-node(`lts/*`, npm 캐시) → `npm ci` → **`npm test`** → `npm run build` → configure-pages → upload-pages-artifact(`./dist`) → deploy-pages). 문서 예시처럼 액션은 커밋 SHA로 고정
- [ ] **Step 2: 커밋 (사용자 "커밋해줘" 후).** `ci: GitHub Pages 배포 워크플로 추가`

### Task 5.2: 공개 전 검사 (세션 1)

- [ ] `npm run build` 후 `grep -rE "(\+82[ .-]?|0)1[016789][ .-]?[0-9]{3,4}[ .-]?[0-9]{4}" dist/` → **출력 없음**
- [ ] 커밋 기록 전체에서 **실제 번호**를 검사: 세션 1이 이력서에서 아는 실제 번호를 명령줄에서만 입력해 `git log -p --all | grep -cE "<실제번호 패턴>"` → **0** (푸시하면 기록 전체가 공개되므로. 테스트의 가짜 번호는 걸리지 않게 실제 번호로만 검사하고, 번호를 파일에 남기지 않는다)
- [ ] `public/resume.pdf`, `public/portfolio.pdf`의 SHA-256이 0단계에서 검사한 원본과 같은지 확인

### Task 5.3: 저장소 생성 · Pages 설정 · 첫 배포 (세션 1, **사용자 승인 후**)

- [ ] 실행할 명령과 바뀌는 설정을 사용자에게 보여주고 승인받기:
  - `gh repo create als982001/als982001.github.io --public --source=. --remote=origin`
  - `gh api -X POST repos/als982001/als982001.github.io/pages -f build_type=workflow` (Pages 소스를 GitHub Actions로)
  - `git push -u origin main`
- [ ] Actions 실행 완료 확인: `gh run list --limit 1` → `completed success`
- [ ] `https://als982001.github.io` 접속: 데스크톱·모바일 화면, 링크 동작, 겹친 카드, PDF 버튼 두 개가 실제 PDF를 새 탭으로 여는지 확인
- [ ] 메신저 미리보기 확인용으로 OG 태그가 실제 페이지 소스에 있는지 확인

**5단계 끝:** 사용자에게 최종 보고 → 세션 4 마지막 블로그 초안 (회고 포함)

---

## 남아 있는 사용자 제공 자료 (도착하면 언제든 반영)

- 없음. PDF 2개와 스크린샷 2장 모두 0단계에서 준비 완료 (2026-12-06)
