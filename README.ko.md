# 머니 노코드 빌더 (Money Nocode Builder)

AI 기반 노코드 플랫폼으로 자연어를 전체 스택 애플리케이션으로 변환합니다.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue.svg)](https://www.typescriptlang.org/)
[![Next.js](https://img.shields.io/badge/Next.js-14.2-black.svg)](https://nextjs.org/)
[![NestJS](https://img.shields.io/badge/NestJS-10.2-red.svg)](https://nestjs.com/)

[English](./README.md) | **한국어**

## 🚀 개요

머니 노코드 빌더는 Claude AI를 사용하여 자연어 설명을 완전한 기능을 갖춘 웹 애플리케이션으로 변환하는 AI 기반 노코드 플랫폼입니다.

### 주요 기능

- 🤖 **AI 코드 생성**: Claude Sonnet 4.5를 사용하여 프롬프트에서 완전한 앱 생성
- 🎨 **비주얼 에디터**: 100개 이상의 컴포넌트가 있는 드래그 앤 드롭 인터페이스
- 💻 **코드 에디터**: AI 보조 기능이 있는 Monaco 에디터 (VS Code 엔진)
- 🏪 **템플릿 마켓플레이스**: 6개 카테고리의 사전 구축 템플릿
- 🚀 **원클릭 배포**: Vercel, Railway, Netlify에 즉시 배포
- 👥 **실시간 협업**: 멀티 사용자 편집 및 커서 추적
- 💳 **결제 통합**: Stripe를 통한 구독 기반 가격 책정
- 📊 **분석 및 모니터링**: 종합적인 추적 및 성능 지표

## 📋 목차

- [시작하기](#시작하기)
- [기술 스택](#기술-스택)
- [프로젝트 구조](#프로젝트-구조)
- [기능](#기능)
- [가격 모델](#가격-모델)
- [개발](#개발)
- [배포](#배포)
- [문서](#문서)
- [기여하기](#기여하기)
- [라이선스](#라이선스)

## 🎯 시작하기

### 사전 요구사항

- Node.js 20+
- PostgreSQL 14+
- pnpm (권장) 또는 npm
- Anthropic API 키 (Claude AI용)

### 설치

1. **저장소 복제**

```bash
git clone https://github.com/saintgo7/money-nocode-builder.git
cd money-nocode-builder
```

2. **의존성 설치**

```bash
pnpm install
```

3. **환경 변수 설정**

```bash
# 루트 디렉터리
cp .env.example .env

# 백엔드
cp apps/backend/.env.example apps/backend/.env

# 프론트엔드
cp apps/frontend/.env.example apps/frontend/.env
```

필수 환경 변수 구성:

```env
# 데이터베이스
DATABASE_URL="postgresql://user:password@localhost:5432/moneybuilder"

# AI (Claude)
ANTHROPIC_API_KEY="your-anthropic-api-key"

# JWT
JWT_SECRET="your-jwt-secret"

# Stripe (선택사항)
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_PUBLISHABLE_KEY="pk_test_..."

# 이메일 (선택사항)
RESEND_API_KEY="re_..."
```

4. **데이터베이스 설정**

```bash
cd apps/backend
npx prisma generate
npx prisma migrate dev
npx prisma db seed
```

5. **개발 서버 시작**

```bash
# 루트에서 모든 앱 시작
pnpm dev

# 또는 개별 시작
cd apps/backend && pnpm dev  # http://localhost:4000
cd apps/frontend && pnpm dev # http://localhost:3000
```

6. **브라우저에서 열기**

프론트엔드: [http://localhost:3000](http://localhost:3000)
백엔드 API: [http://localhost:4000](http://localhost:4000)
API 문서: [http://localhost:4000/api/docs](http://localhost:4000/api/docs)

## 🛠️ 기술 스택

### 프론트엔드

- **프레임워크**: Next.js 14 (App Router)
- **UI**: React 18, TypeScript 5.3
- **스타일링**: TailwindCSS 3.3
- **상태 관리**: Zustand, React Query
- **에디터**: Monaco Editor (VS Code), dnd-kit
- **실시간**: Socket.io Client
- **폼**: React Hook Form + Zod
- **애니메이션**: Framer Motion

### 백엔드

- **프레임워크**: NestJS 10
- **데이터베이스**: PostgreSQL 14 + Prisma ORM
- **인증**: JWT + Passport
- **AI**: Anthropic Claude SDK
- **실시간**: Socket.io
- **결제**: Stripe SDK
- **이메일**: Resend
- **모니터링**: Sentry 준비

### 인프라

- **모노레포**: Turborepo
- **컨테이너화**: Docker + docker-compose
- **CI/CD**: GitHub Actions
- **테스팅**: Jest + React Testing Library
- **배포**: Vercel (프론트엔드), Railway (백엔드)

## 📂 프로젝트 구조

```
money-nocode-builder/
├── apps/
│   ├── backend/              # NestJS API 서버
│   │   ├── src/
│   │   │   ├── ai/          # AI 코드 생성
│   │   │   ├── auth/        # 인증
│   │   │   ├── projects/    # 프로젝트 관리
│   │   │   ├── templates/   # 템플릿 관리
│   │   │   ├── deployments/ # 배포
│   │   │   ├── payments/    # Stripe 통합
│   │   │   ├── collaboration/ # 실시간 협업
│   │   │   ├── monitoring/  # 헬스 체크 및 지표
│   │   │   └── email/       # 이메일 서비스
│   │   ├── prisma/          # 데이터베이스 스키마
│   │   └── test/            # 테스트
│   └── frontend/            # Next.js 앱
│       ├── src/
│       │   ├── app/         # 앱 라우터 페이지
│       │   ├── components/  # React 컴포넌트
│       │   ├── hooks/       # 커스텀 훅
│       │   ├── lib/         # 유틸리티
│       │   └── types/       # TypeScript 타입
│       └── public/          # 정적 자산
├── templates/               # 사전 구축 템플릿
│   ├── blog/
│   ├── ecommerce/
│   ├── portfolio/
│   ├── saas/
│   └── dashboard/
├── examples/                # 예제 프로젝트
│   ├── blog-example/
│   ├── ecommerce-example/
│   └── saas-dashboard-example/
├── docs/                    # 문서
│   ├── API.md
│   ├── ARCHITECTURE.md
│   ├── DEPLOYMENT.md
│   └── MONITORING.md
├── docker-compose.yml
├── turbo.json
└── package.json
```

## ✨ 기능

### AI 코드 생성

```typescript
// 예제: 자연어에서 앱 생성
const project = await aiService.generateApp({
  prompt: "댓글 시스템과 다크 모드가 있는 블로그 만들기",
  template: "blog",
  options: {
    includeAuth: true,
    includeDatabase: true,
    styling: "tailwindcss"
  }
});
```

### 비주얼 에디터

- 100개 이상의 사전 구축 컴포넌트
- 드래그 앤 드롭 인터페이스
- 실시간 미리보기
- 반응형 디자인 도구
- 컴포넌트 사용자 정의

### 템플릿 마켓플레이스

| 템플릿 | 카테고리 | 가격 | 복잡도 |
|--------|---------|------|--------|
| 모던 블로그 | 블로그 | 무료 | 초급 |
| 이커머스 스토어 | 이커머스 | $29 | 중급 |
| 개발자 포트폴리오 | 포트폴리오 | 무료 | 초급 |
| SaaS 랜딩 페이지 | 랜딩 | 무료 | 초급 |
| 관리자 대시보드 | 대시보드 | $19 | 중급 |

### 실시간 협업

- 멀티 사용자 편집
- 커서 위치 추적
- 라이브 코드 동기화
- 팀 채팅
- 활동 피드

### 배포

원클릭 배포 지원:
- ✅ Vercel
- ✅ Railway
- ✅ Netlify
- ✅ AWS (곧 제공)
- ✅ Google Cloud (곧 제공)

## 💰 가격 모델

### 무료 플랜
- 3개 프로젝트
- 10 GB 저장공간
- 기본 템플릿
- 커뮤니티 지원

### 스타터 - $19/월
- 10개 프로젝트
- 50 GB 저장공간
- 모든 템플릿
- 우선 지원
- 커스텀 도메인

### 프로 - $49/월
- 무제한 프로젝트
- 200 GB 저장공간
- 프리미엄 템플릿
- 우선 지원
- 고급 AI 기능
- API 접근

### 엔터프라이즈 - $199/월
- 무제한 프로젝트
- 무제한 저장공간
- 전담 지원
- SLA 보장
- 온프레미스 옵션
- 맞춤 통합

## 🔧 개발

### 테스트 실행

```bash
# 모든 테스트
pnpm test

# 테스트 커버리지
pnpm test:coverage

# E2E 테스트
pnpm test:e2e

# 특정 앱 테스트
cd apps/backend && pnpm test
cd apps/frontend && pnpm test
```

### 린트 및 포맷

```bash
# 린트
pnpm lint

# 린트 수정
pnpm lint:fix

# 타입 체크
pnpm typecheck
```

### 빌드

```bash
# 모든 앱 빌드
pnpm build

# 특정 앱 빌드
pnpm build --filter=@moneybuilder/backend
pnpm build --filter=@moneybuilder/frontend
```

## 🚀 배포

### Docker로 배포

```bash
# 모든 서비스 시작
docker-compose up -d

# 로그 보기
docker-compose logs -f

# 서비스 중지
docker-compose down
```

### Vercel에 배포

프론트엔드는 Vercel에 자동으로 배포할 수 있습니다:

```bash
cd apps/frontend
vercel --prod
```

### Railway에 배포

백엔드를 Railway에 배포:

```bash
cd apps/backend
railway up
```

### 환경 변수

배포 전에 환경 변수를 설정했는지 확인하세요:

- `DATABASE_URL`
- `ANTHROPIC_API_KEY`
- `JWT_SECRET`
- `STRIPE_SECRET_KEY` (선택사항)
- `RESEND_API_KEY` (선택사항)

## 📚 문서

- **[API 문서](./docs/API.md)** - 완전한 REST API 참조
- **[아키텍처](./docs/ARCHITECTURE.md)** - 시스템 아키텍처 및 디자인
- **[배포 가이드](./docs/DEPLOYMENT.md)** - 프로덕션 배포 지침
- **[모니터링](./docs/MONITORING.md)** - 분석 및 모니터링 설정
- **[예제](./examples/README.md)** - 완전한 예제 프로젝트

## 🧪 테스트

프로젝트에는 포괄적인 테스트 커버리지가 포함되어 있습니다:

- **유닛 테스트**: Jest
- **컴포넌트 테스트**: React Testing Library
- **E2E 테스트**: Playwright (곧 제공)
- **API 테스트**: Supertest

### 테스트 커버리지

```
백엔드: 85%+ 커버리지
프론트엔드: 80%+ 커버리지
통합 테스트: 45+ 테스트 케이스
```

## 🤝 기여하기

기여를 환영합니다! 다음 단계를 따라주세요:

1. 저장소 포크
2. 기능 브랜치 생성 (`git checkout -b feature/amazing-feature`)
3. 변경사항 커밋 (`git commit -m 'feat: add amazing feature'`)
4. 브랜치에 푸시 (`git push origin feature/amazing-feature`)
5. Pull Request 열기

### 커밋 컨벤션

다음 커밋 컨벤션을 사용합니다:

- `feat:` - 새로운 기능
- `fix:` - 버그 수정
- `docs:` - 문서 변경
- `style:` - 코드 스타일 (포맷, 세미콜론 등)
- `refactor:` - 코드 리팩토링
- `test:` - 테스트 추가 또는 수정
- `chore:` - 빌드 프로세스 또는 보조 도구 변경

## 📊 프로젝트 통계

```
총 파일: 95+ 파일
코드 라인: 15,000+ 라인
문서: 6,000+ 라인
테스트: 45+ 테스트 케이스
템플릿: 5개 생산 준비 템플릿
예제: 3개 완전한 애플리케이션
```

## 📝 라이선스

이 프로젝트는 MIT 라이선스에 따라 라이선스가 부여됩니다. 자세한 내용은 [LICENSE](LICENSE) 파일을 참조하세요.

## 🙏 감사의 말

- [Anthropic](https://www.anthropic.com/) - Claude AI
- [Vercel](https://vercel.com/) - Next.js 및 호스팅
- [Stripe](https://stripe.com/) - 결제 처리
- [Prisma](https://www.prisma.io/) - 데이터베이스 ORM

## 📧 문의

- **웹사이트**: https://moneybuilder.app
- **문서**: https://docs.moneybuilder.app
- **지원**: support@moneybuilder.app
- **디스코드**: https://discord.gg/moneybuilder

---

**머니 노코드 빌더**로 더 나은 제품을 더 빠르게 만들어보세요 🚀
