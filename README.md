# 💰 Money Nocode Builder

> AI 기반 노코드 플랫폼으로 자연어 프롬프트만으로 완전한 웹 애플리케이션을 생성하세요

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Node](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue)

## ✨ 주요 기능

### 🤖 AI 코드 생성
- **Claude Sonnet 4.5** 기반 고품질 코드 자동 생성
- 자연어 프롬프트로 완전한 풀스택 앱 생성
- 프론트엔드, 백엔드, 데이터베이스 스키마 자동 생성
- 대화형 코드 수정 - 직접 코딩 없이 AI와 대화로 수정

### 🎨 비주얼 에디터
- 드래그 앤 드롭 UI 컴포넌트 빌더
- 100+ 사전 제작된 컴포넌트
- 실시간 미리보기 (데스크톱/태블릿/모바일)
- 코드 자동 생성 및 동기화

### 💾 데이터베이스 스키마 빌더
- ERD 스타일 비주얼 설계
- AI 기반 스키마 자동 생성
- Prisma ORM 통합
- PostgreSQL, MongoDB 지원

### 🚀 원클릭 배포
- Vercel, Railway 자동 배포
- 커스텀 도메인 지원
- 환경 변수 관리
- CI/CD 파이프라인 자동 구성

### 🛍️ 템플릿 마켓플레이스
- E-commerce (쇼핑몰)
- SaaS Dashboard
- Blog/CMS
- Landing Page
- Admin Panel
- Social Network

### 👥 실시간 협업
- Figma 스타일 멀티 커서
- 실시간 코드 동기화
- 팀원 초대 및 권한 관리
- 변경 이력 추적

## 🏗️ 기술 스택

### Frontend
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript 5.3
- **Styling**: TailwindCSS
- **UI Components**: Radix UI
- **Drag & Drop**: dnd-kit
- **Code Editor**: Monaco Editor
- **State Management**: Zustand
- **API Client**: TanStack Query

### Backend
- **Framework**: NestJS 10
- **Language**: TypeScript 5.3
- **Database**: PostgreSQL (Prisma ORM)
- **Authentication**: JWT, NextAuth.js
- **Real-time**: Socket.io
- **API Documentation**: Swagger/OpenAPI

### AI & Code Generation
- **AI Models**: Claude Sonnet 4.5, GPT-4
- **Code Analysis**: TypeScript Compiler API
- **AST Manipulation**: Babel, ts-morph

### DevOps
- **Monorepo**: Turborepo
- **Package Manager**: npm
- **Deployment**: Vercel, Railway
- **CI/CD**: GitHub Actions
- **Containerization**: Docker

## 📦 프로젝트 구조

```
money-nocode-builder/
├── apps/
│   ├── frontend/          # Next.js 프론트엔드
│   │   ├── src/
│   │   │   ├── app/       # App Router 페이지
│   │   │   ├── components/
│   │   │   │   ├── editor/      # 비주얼 에디터
│   │   │   │   └── ui/          # 재사용 가능한 UI
│   │   │   ├── lib/       # 유틸리티
│   │   │   └── hooks/     # React Hooks
│   │   └── package.json
│   │
│   └── backend/           # NestJS 백엔드
│       ├── src/
│       │   ├── ai/        # AI 코드 생성 엔진
│       │   ├── projects/  # 프로젝트 관리
│       │   ├── templates/ # 템플릿 시스템
│       │   ├── auth/      # 인증
│       │   └── deployment/# 배포 시스템
│       ├── prisma/
│       │   └── schema.prisma
│       └── package.json
│
├── packages/
│   ├── shared/            # 공유 타입/유틸
│   └── ui/                # 공유 UI 컴포넌트
│
├── turbo.json
└── package.json
```

## 🚀 빠른 시작

### 필수 요구사항

- Node.js 18.0 이상
- npm 9.0 이상
- PostgreSQL 14 이상
- ANTHROPIC_API_KEY (Claude API)

### 설치

1. **저장소 클론**

```bash
git clone https://github.com/yourusername/money-nocode-builder.git
cd money-nocode-builder
```

2. **의존성 설치**

```bash
npm install
```

3. **환경 변수 설정**

```bash
# Backend
cp apps/backend/.env.example apps/backend/.env

# 필수 환경 변수 설정
# - DATABASE_URL: PostgreSQL 연결 문자열
# - ANTHROPIC_API_KEY: Claude API 키
# - JWT_SECRET: JWT 시크릿
```

4. **데이터베이스 설정**

```bash
cd apps/backend
npx prisma migrate dev
npx prisma generate
cd ../..
```

5. **개발 서버 실행**

```bash
# 모든 앱 동시 실행
npm run dev

# 또는 개별 실행
npm run frontend  # http://localhost:3000
npm run backend   # http://localhost:4000
```

## 📚 사용 방법

### 1. 새 프로젝트 생성

```typescript
// 프롬프트 입력 예시
"사용자 인증과 결제 기능이 있는 온라인 쇼핑몰을 만들어줘.
상품 목록, 장바구니, 주문 관리, 관리자 대시보드가 필요해."
```

AI가 자동으로 생성:
- ✅ 프론트엔드 (Next.js + React)
- ✅ 백엔드 API (NestJS)
- ✅ 데이터베이스 스키마 (Prisma)
- ✅ 인증 시스템 (NextAuth.js)
- ✅ 결제 통합 (Stripe)

### 2. 비주얼 에디터로 UI 수정

1. 컴포넌트 팔레트에서 원하는 컴포넌트 드래그
2. 캔버스에 드롭하여 배치
3. 속성 패널에서 스타일 및 속성 수정
4. 코드 자동 생성 및 동기화

### 3. AI로 코드 수정

```typescript
// 파일 선택 후 "AI Modify" 버튼 클릭
"이 컴포넌트에 로딩 스피너와 에러 처리를 추가해줘"
"반응형 디자인으로 모바일에서 더 잘 보이게 해줘"
"TypeScript 타입을 더 엄격하게 만들어줘"
```

### 4. 배포

```bash
# Vercel 배포
1. 프로젝트에서 "Deploy" 버튼 클릭
2. Vercel 계정 연결
3. 환경 변수 설정
4. 배포 완료 - 자동으로 URL 생성
```

## 🎯 API 문서

### AI 코드 생성

```typescript
POST /api/ai/generate
{
  "prompt": "Create a blog with user authentication",
  "template": "blog",
  "features": ["auth", "comments", "seo"]
}

Response:
{
  "files": [
    {
      "path": "app/page.tsx",
      "content": "...",
      "language": "typescript"
    }
  ],
  "dependencies": { "next": "14.2.0", ... },
  "instructions": "Run npm install && npm run dev"
}
```

### 프로젝트 관리

```typescript
// 프로젝트 생성
POST /api/projects
{
  "name": "My App",
  "template": "ecommerce",
  "prompt": "..."
}

// 프로젝트 조회
GET /api/projects/:id

// 파일 수정
PUT /api/projects/:id/files
{
  "path": "app/page.tsx",
  "content": "..."
}

// AI로 파일 수정
POST /api/projects/:id/modify
{
  "filePath": "app/page.tsx",
  "modification": "Add error handling"
}
```

### 배포

```typescript
// Vercel 배포
POST /api/deployment/vercel
{
  "projectId": "...",
  "projectName": "my-app"
}

Response:
{
  "id": "deployment-id",
  "url": "https://my-app.vercel.app",
  "status": "READY"
}
```

전체 API 문서: http://localhost:4000/api/docs

## 💰 가격 정책

### Free (무료)
- 1개 프로젝트
- AI 생성 50회/월
- 기본 템플릿
- 서브도메인 (.moneybuilder.app)
- 1GB 스토리지

### Starter ($19/월)
- 3개 프로젝트
- AI 생성 500회/월
- 모든 템플릿
- 커스텀 도메인 1개
- 5GB 스토리지
- 이메일 지원

### Pro ($49/월)
- 10개 프로젝트
- AI 생성 무제한
- 프리미엄 템플릿
- 커스텀 도메인 무제한
- 20GB 스토리지
- GitHub 연동
- 팀 협업 (5명)
- 우선 지원

### Enterprise ($199/월)
- 무제한 프로젝트
- 화이트라벨
- 전용 인프라
- SSO/SAML
- SLA 보장
- 전담 매니저

## 🛠️ 개발

### 테스트 실행

```bash
npm run test
```

### 빌드

```bash
npm run build
```

### 코드 포맷팅

```bash
npm run format
```

### 타입 체크

```bash
npm run typecheck
```

## 🤝 기여하기

기여를 환영합니다! 다음 단계를 따라주세요:

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 라이센스

MIT License - 자세한 내용은 [LICENSE](LICENSE) 파일을 참조하세요.

## 🙏 감사의 말

- [Anthropic](https://anthropic.com) - Claude AI API
- [Vercel](https://vercel.com) - 호스팅 및 배포
- [Next.js](https://nextjs.org) - React 프레임워크
- [NestJS](https://nestjs.com) - Node.js 프레임워크
- [Prisma](https://prisma.io) - ORM

## 📞 연락처

- 웹사이트: https://moneybuilder.app
- 이메일: support@moneybuilder.app
- Twitter: [@moneybuilder](https://twitter.com/moneybuilder)

## 🗺️ 로드맵

### Phase 1 (완료) ✅
- [x] AI 코드 생성 엔진
- [x] 기본 템플릿
- [x] 프로젝트 관리 시스템

### Phase 2 (진행 중) 🚧
- [x] 비주얼 에디터
- [x] 컴포넌트 라이브러리
- [ ] 실시간 협업

### Phase 3 (예정) 📅
- [ ] 템플릿 마켓플레이스
- [ ] 플러그인 시스템
- [ ] 모바일 앱 빌더

### Phase 4 (예정) 📅
- [ ] AI 어시스턴트 (챗봇)
- [ ] 자동 테스트 생성
- [ ] 성능 최적화 제안

---

Made with ❤️ by Money Nocode Builder Team
