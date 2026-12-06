# 주재민 | Frontend Developer

한 페이지짜리 웹 포트폴리오입니다.

**사이트: https://als982001.github.io**

## 만든 이유

이직을 준비하면서 PDF 이력서·포트폴리오 옆에 붙일 웹 포트폴리오가 필요했습니다. 처음 보는 사람이 한 번 훑고 나서 "어떤 개발자인지" 바로 말할 수 있는 것을 목표로 했습니다.

전하고 싶은 것은 두 가지입니다.

- **경력으로 증명된 강점**: 평가·급여·연말정산처럼 복잡한 HR 업무 규칙을 정확한 화면과 데이터 흐름으로 옮기는 일
- **계속 넓혀가는 태도**: 부족한 영역(DB·백엔드)을 스스로 공부하고 기록하며, AI 도구의 제안을 검증하며 일하는 방식

이 저장소 자체도 작은 개인 프로젝트로서, React와 TypeScript를 어떻게 쓰는지 보여주는 역할을 합니다.

## 기술 선택

| 방법                                           | 판단                                                                          | 결과     |
| ---------------------------------------------- | ----------------------------------------------------------------------------- | -------- |
| 순수 HTML·CSS·JS                               | 설정은 가장 적지만 저장소에서 React·TS 역량이 안 보이고, 문구 수정이 번거로움 | 탈락     |
| **Vite + React + TypeScript + GitHub Actions** | 저장소가 개인 프로젝트 역할을 하고, 문구를 데이터 파일로 분리할 수 있음       | **선택** |
| Next.js 정적 내보내기                          | 익숙하지만 한 페이지에는 과하고, 정적 내보내기 경로 설정에 함정이 있음        | 탈락     |

- 겹친 카드와 스크롤 등장 효과는 외부 라이브러리 없이 CSS와 React 상태만으로 만들었습니다.
- 스타일은 CSS Modules와 전역 CSS 변수(디자인 토큰)를 씁니다.
- 테스트는 Vitest + Testing Library, 린트는 oxlint, 포맷은 Prettier입니다.

## 로컬에서 실행하기

Node.js LTS 버전이 필요합니다.

```bash
npm install
npm run dev
```

| 명령                   | 하는 일                     |
| ---------------------- | --------------------------- |
| `npm run dev`          | 개발 서버 실행              |
| `npm test`             | 테스트 실행                 |
| `npm run build`        | 타입 검사 후 `dist/`로 빌드 |
| `npm run lint`         | oxlint 검사                 |
| `npm run format:check` | Prettier 포맷 검사          |

## 배포

`main` 브랜치에 푸시하면 GitHub Actions가 테스트와 빌드를 거쳐 GitHub Pages에 배포합니다. 테스트가 실패하면 배포되지 않습니다.

사용자 사이트(`<아이디>.github.io`)라서 Vite `base`는 기본값 `/` 그대로 둡니다.

## 문구 수정하기

**화면의 모든 문구와 링크는 [`src/data/content.ts`](src/data/content.ts) 한 파일에만 있습니다.** 컴포넌트에는 문구를 직접 쓰지 않으니, 소개·경력·프로젝트·성장·연락처를 고칠 때는 이 파일만 수정하면 됩니다.

데이터의 모양은 [`src/types/content.ts`](src/types/content.ts)에 정의되어 있습니다.

> 전화번호는 사이트 어디에도 넣지 않습니다. 테스트가 데이터 파일에서 전화번호 형태의 문자열을 찾으면 실패합니다.

## 이력서·포트폴리오 PDF 교체하기

1. 새 파일을 같은 이름으로 `public/resume.pdf`, `public/portfolio.pdf`에 덮어씁니다.
2. 파일 이름을 바꿨다면 `content.ts`의 `profile.documents`에서 `href`를 맞춰 줍니다.
3. 버튼을 숨기려면 `profile.documents`에서 해당 항목을 지웁니다. 배열이 비면 PDF 영역 자체가 보이지 않습니다.

**올리기 전에 PDF 본문과 문서 속성(작성자·제목 등)에 전화번호가 없는지 꼭 확인하세요.** 공개 저장소에 한 번 커밋되면 지워도 git 기록에 남습니다.

## 프로젝트 스크린샷 교체하기

1. 이미지를 `public/images/projects/`에 넣습니다. (현재 `code-clash.png`, `snap-voca.png`)
2. `content.ts`의 해당 프로젝트에서 `imageSrc`(경로)와 `imageAlt`(화면 설명)를 고칩니다.
3. `imageSrc`를 `null`로 두면 회색 자리 표시가 대신 보입니다.

다른 사람의 닉네임이나 이메일이 보이지 않는 화면을 사용하세요.

## 공유 미리보기 이미지 다시 만들기

링크를 메신저·LinkedIn에 붙였을 때 보이는 이미지는 `public/og-image.png`(1200×630)입니다. 원본은 [`scripts/og-image.html`](scripts/og-image.html)이고, 이 파일을 브라우저에서 1200×630 크기로 열어 화면을 캡처하면 됩니다.

헤드라인을 바꿨다면 `og-image.html`과 `index.html`의 설명(`description`, `og:description`)도 함께 고쳐 주세요. 이 둘은 빌드 전에 쓰이는 파일이라 `content.ts`를 읽지 않습니다.
