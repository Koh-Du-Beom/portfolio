# 고두범 포트폴리오

프론트엔드에서 백엔드·인프라·AI 서비스 개발까지 역할을 확장해 온 소프트웨어 엔지니어 고두범의 개인 포트폴리오입니다. 경력과 프로젝트, 기술 역량을 하나의 인터랙티브 페이지에서 소개합니다.

- 배포 주소: [dubeom.com](https://dubeom.com)
- GitHub: [Koh-Du-Beom](https://github.com/Koh-Du-Beom)
- 노션 소개·연락 안내: [dubeom.com/notion](https://dubeom.com/notion)

## 주요 구성

- 3D 정사면체 내비게이션과 포인트 클라우드 Hero
- 개발자로서의 관점, 학력, 경력, 수상 및 자격 정보
- 프로젝트별 담당 업무, 기술 스택, 성과 및 기여도
- 데스크톱과 모바일에 대응하는 반응형 인터페이스
- 검색 엔진을 위한 Metadata, Sitemap, Robots 설정
- Contact의 GitHub·Instagram·Notion 링크와 방문자용 노션 소개 화면

## 노션과 지원 자료

Contact의 `Notion` 버튼은 공개 소개·연락 화면 `/notion`을 연다. 이 화면의 `개인 노션 열기`로 개인 대시보드에 접근하며, 실제 기록은 권한이 있는 노션 계정으로만 볼 수 있다.

이 저장소는 사이트 코드와 공개 안내를 관리한다. 이력서·지원 현황·채용 후보·노션 관리 문서는 비공개 `portfolio-applications` 저장소에서 관리하고, `archive/` 서브모듈로 연결한다. 사이트 빌드는 `archive/`에 의존하지 않으며 `.vercelignore`로 배포 업로드에서 제외한다.

본인 계정으로 비공개 자료까지 받을 때만 실행한다.

```bash
git submodule update --init archive
```

지원 자료를 수정하고 비공개 저장소에 커밋·푸시한 다음, 이 저장소에서 `archive` 참조를 커밋·푸시한다. 이렇게 하면 공개 저장소에는 비공개 파일 내용 대신 해당 버전의 참조만 남는다. 지원 상태와 노션의 현재 반영 규칙은 `archive/resumes/notion/README.md`에서 관리한다. 자동동기화와 공고 수집 예약은 아직 설정하지 않았다.

## 기술 스택

- Framework: Next.js 16, React 19, TypeScript
- UI: Tailwind CSS 4, Framer Motion
- 3D: Three.js, React Three Fiber, Drei
- Font: Pretendard
- Deployment: Vercel

## 프로젝트 구조

```text
src/
├── app/                 # App Router, 전역 스타일 및 SEO 설정
├── components/
│   ├── canvas/          # Three.js 기반 3D 화면
│   ├── sections/        # About, Experience, Projects 등
│   └── ui/              # Header, Modal 등 공통 UI
└── data/                # 프로젝트와 기술 스택 데이터
```

## 로컬 실행

Node.js와 npm이 설치된 환경에서 실행합니다.

```bash
git clone https://github.com/Koh-Du-Beom/portfolio.git
cd portfolio
npm ci
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 엽니다.

## 명령어

```bash
npm run dev       # 개발 서버 실행
npm run lint      # ESLint 검사
npm run build     # 프로덕션 빌드
npm run start     # 빌드 결과 실행
```

## Vercel CLI 배포

### 1. 최초 설정

#### macOS (Homebrew)

Homebrew를 사용한다면 다음 명령으로 Vercel CLI를 설치합니다.

```bash
brew install vercel-cli
vercel --version
vercel login
```

이미 설치되어 있다면 다음 명령으로 최신 버전으로 업데이트할 수 있습니다.

```bash
brew update
brew upgrade vercel-cli
```

#### npm

운영체제와 관계없이 npm 전역 패키지로도 설치할 수 있습니다.

```bash
npm install --global vercel@latest
vercel --version
vercel login
```

Homebrew와 npm으로 Vercel CLI를 동시에 설치하면 실행 경로가 달라질 수 있으므로 한 가지 설치 방식만 사용하는 것을 권장합니다. 현재 실행되는 CLI의 위치와 버전은 다음 명령으로 확인합니다.

```bash
which vercel
vercel --version
```

프로젝트 루트에서 로컬 디렉터리를 기존 Vercel 프로젝트와 연결합니다.

```bash
vercel link
```

대화형 질문에서 사용할 계정 또는 팀을 선택한 뒤 기존 포트폴리오 프로젝트를 선택합니다. 연결 정보는 Git에서 제외된 `.vercel/` 디렉터리에 저장됩니다.

환경 변수가 등록되어 있다면 로컬 환경으로 가져옵니다.

```bash
vercel env pull .env.local
```

현재 포트폴리오는 별도의 필수 환경 변수 없이 실행할 수 있으므로, 등록된 환경 변수가 없다면 이 단계는 생략할 수 있습니다.

### 2. Preview 배포

코드를 검증한 뒤 Preview 환경에 먼저 배포합니다.

```bash
npm run lint
npm run build
vercel deploy
```

배포가 끝나면 CLI가 Preview URL을 출력합니다. 빌드 로그도 함께 확인하려면 다음 명령을 사용합니다.

```bash
vercel deploy --logs
```

### 3. Production 배포

Preview 확인을 마쳤다면 Production 환경에 배포합니다.

```bash
vercel deploy --prod
```

성공하면 해당 배포가 프로젝트의 Production 도메인에 연결됩니다.

### 4. 배포 확인

최근 배포 목록과 상세 상태를 확인할 수 있습니다.

```bash
vercel list
vercel inspect <deployment-url>
```

Deployment Protection이 적용된 Preview도 CLI에서 확인하려면 다음 명령을 사용합니다.

```bash
vercel curl / --deployment <deployment-url>
```

일상적인 배포 흐름은 다음 세 단계입니다.

```bash
vercel deploy
# Preview URL에서 화면 확인
vercel deploy --prod
```

자세한 내용은 [Vercel CLI 배포 공식 문서](https://vercel.com/docs/projects/deploy-from-cli)에서 확인할 수 있습니다.
