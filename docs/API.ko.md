# API 문서

머니 노코드 빌더 플랫폼의 완전한 API 참조입니다.

## 목차

- [인증](#인증)
- [프로젝트](#프로젝트)
- [AI 코드 생성](#ai-코드-생성)
- [템플릿](#템플릿)
- [배포](#배포)
- [결제](#결제)
- [협업](#협업)
- [모니터링](#모니터링)

## 기본 URL

```
개발: http://localhost:4000/api
프로덕션: https://api.moneybuilder.app/api
```

## 인증

모든 API 요청(`/auth/login` 및 `/auth/register` 제외)은 JWT 토큰을 사용한 인증이 필요합니다.

### 헤더

```http
Authorization: Bearer <your-jwt-token>
Content-Type: application/json
```

### 회원가입

새 사용자 계정을 생성합니다.

```http
POST /auth/register
```

**요청 본문:**

```json
{
  "email": "user@example.com",
  "password": "securePassword123",
  "name": "홍길동"
}
```

**응답:** `201 Created`

```json
{
  "user": {
    "id": "clq1234...",
    "email": "user@example.com",
    "name": "홍길동",
    "tier": "FREE",
    "createdAt": "2024-01-15T10:30:00Z"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### 로그인

기존 사용자를 인증합니다.

```http
POST /auth/login
```

**요청 본문:**

```json
{
  "email": "user@example.com",
  "password": "securePassword123"
}
```

**응답:** `200 OK`

```json
{
  "user": {
    "id": "clq1234...",
    "email": "user@example.com",
    "name": "홍길동",
    "tier": "PRO"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### 현재 사용자 조회

인증된 사용자의 프로필을 가져옵니다.

```http
GET /auth/me
```

**응답:** `200 OK`

```json
{
  "id": "clq1234...",
  "email": "user@example.com",
  "name": "홍길동",
  "tier": "PRO",
  "createdAt": "2024-01-15T10:30:00Z"
}
```

## 프로젝트

### 프로젝트 목록 조회

인증된 사용자의 모든 프로젝트를 가져옵니다.

```http
GET /projects
```

**쿼리 매개변수:**

- `status` (선택사항): 상태별 필터 (`GENERATING`, `READY`, `DEPLOYED`, `FAILED`)
- `template` (선택사항): 템플릿 ID별 필터

**응답:** `200 OK`

```json
[
  {
    "id": "clp5678...",
    "name": "내 블로그",
    "description": "기술에 관한 개인 블로그",
    "template": "blog",
    "status": "READY",
    "userId": "clq1234...",
    "files": [
      {
        "id": "clf9012...",
        "path": "app/page.tsx",
        "content": "import React from 'react'...",
        "language": "typescript"
      }
    ],
    "createdAt": "2024-01-15T11:00:00Z",
    "updatedAt": "2024-01-15T11:05:00Z"
  }
]
```

### 프로젝트 조회

ID로 특정 프로젝트를 가져옵니다.

```http
GET /projects/:id
```

**응답:** `200 OK`

```json
{
  "id": "clp5678...",
  "name": "내 블로그",
  "description": "기술에 관한 개인 블로그",
  "template": "blog",
  "status": "READY",
  "files": [...],
  "deployments": [...]
}
```

### 프로젝트 생성

AI를 사용하여 새 프로젝트를 생성합니다.

```http
POST /projects
```

**요청 본문:**

```json
{
  "name": "내 이커머스 스토어",
  "description": "수제 공예품을 판매하는 온라인 스토어",
  "template": "ecommerce",
  "prompt": "상품 목록, 장바구니, Stripe 결제가 있는 이커머스 사이트를 만들어주세요. 업데이트를 위한 블로그 섹션도 포함해주세요."
}
```

**응답:** `201 Created`

```json
{
  "id": "clp5678...",
  "name": "내 이커머스 스토어",
  "template": "ecommerce",
  "status": "GENERATING",
  "message": "프로젝트 생성이 시작되었습니다"
}
```

### 프로젝트 업데이트

프로젝트 세부 정보를 업데이트합니다.

```http
PATCH /projects/:id
```

**요청 본문:**

```json
{
  "name": "업데이트된 프로젝트 이름",
  "description": "업데이트된 설명"
}
```

**응답:** `200 OK`

### 프로젝트 삭제

프로젝트를 영구적으로 삭제합니다.

```http
DELETE /projects/:id
```

**응답:** `204 No Content`

## AI 코드 생성

### 애플리케이션 생성

자연어 프롬프트에서 완전한 애플리케이션을 생성합니다.

```http
POST /ai/generate
```

**요청 본문:**

```json
{
  "prompt": "다크 모드, 댓글 시스템, SEO 최적화가 있는 블로그를 만들어주세요",
  "template": "blog",
  "options": {
    "includeAuth": true,
    "includeDatabase": true,
    "styling": "tailwindcss"
  }
}
```

**응답:** `200 OK`

```json
{
  "files": [
    {
      "path": "app/page.tsx",
      "content": "...",
      "language": "typescript"
    },
    {
      "path": "app/layout.tsx",
      "content": "...",
      "language": "typescript"
    }
  ],
  "dependencies": {
    "next": "14.2.0",
    "react": "^18.3.0",
    "@prisma/client": "^5.7.0"
  },
  "instructions": "# 설치 안내\n\n1. `npm install` 실행...",
  "tokensUsed": 5420
}
```

### 코드 수정

자연어를 사용하여 기존 코드를 수정합니다.

```http
POST /ai/modify
```

**요청 본문:**

```json
{
  "code": "export default function Home() { return <div>안녕하세요</div> }",
  "prompt": "다크 모드 토글 버튼을 추가해주세요",
  "language": "typescript"
}
```

**응답:** `200 OK`

```json
{
  "modifiedCode": "...",
  "explanation": "useState와 CSS 변수를 사용하여 다크 모드 토글을 추가했습니다",
  "tokensUsed": 320
}
```

## 템플릿

### 템플릿 목록 조회

사용 가능한 모든 템플릿을 가져옵니다.

```http
GET /templates
```

**쿼리 매개변수:**

- `category` (선택사항): 카테고리별 필터 (`blog`, `ecommerce`, `portfolio`, `landing`, `dashboard`)
- `price` (선택사항): 가격별 필터 (`free`, `paid`)

**응답:** `200 OK`

```json
[
  {
    "id": "clt7890...",
    "name": "모던 블로그",
    "category": "blog",
    "description": "MDX 지원이 있는 완전한 기능의 블로그",
    "price": 0,
    "features": [
      "MDX 블로그 포스트",
      "SEO 최적화",
      "댓글 시스템"
    ],
    "previewImage": "https://cdn.example.com/templates/blog-preview.jpg",
    "usageCount": 1250,
    "rating": 4.8
  }
]
```

### 템플릿 조회

ID로 특정 템플릿을 가져옵니다.

```http
GET /templates/:id
```

**응답:** `200 OK`

```json
{
  "id": "clt7890...",
  "name": "모던 블로그",
  "category": "blog",
  "description": "...",
  "features": [...],
  "techStack": {
    "frontend": "Next.js 14",
    "styling": "TailwindCSS",
    "database": "PostgreSQL"
  },
  "complexity": "beginner",
  "estimatedBuildTime": "5분"
}
```

## 배포

### 배포 목록 조회

프로젝트의 모든 배포를 가져옵니다.

```http
GET /projects/:projectId/deployments
```

**응답:** `200 OK`

```json
[
  {
    "id": "cld3456...",
    "projectId": "clp5678...",
    "platform": "VERCEL",
    "url": "https://my-blog-abc123.vercel.app",
    "status": "DEPLOYED",
    "createdAt": "2024-01-15T12:00:00Z"
  }
]
```

### 배포 생성

호스팅 플랫폼에 프로젝트를 배포합니다.

```http
POST /deployments
```

**요청 본문:**

```json
{
  "projectId": "clp5678...",
  "platform": "VERCEL",
  "config": {
    "envVars": {
      "DATABASE_URL": "postgresql://...",
      "NEXT_PUBLIC_API_URL": "https://api.example.com"
    }
  }
}
```

**응답:** `201 Created`

```json
{
  "id": "cld3456...",
  "projectId": "clp5678...",
  "platform": "VERCEL",
  "status": "DEPLOYING",
  "message": "배포가 시작되었습니다"
}
```

### 배포 상태 확인

배포 상태를 확인합니다.

```http
GET /deployments/:id
```

**응답:** `200 OK`

```json
{
  "id": "cld3456...",
  "status": "DEPLOYED",
  "url": "https://my-blog-abc123.vercel.app",
  "logs": "애플리케이션 빌드 중...\n배포 성공!"
}
```

## 결제

### 체크아웃 세션 생성

구독을 위한 Stripe 체크아웃 세션을 생성합니다.

```http
POST /payments/checkout
```

**요청 본문:**

```json
{
  "priceId": "price_1ABC...",
  "successUrl": "https://app.example.com/success",
  "cancelUrl": "https://app.example.com/cancel"
}
```

**응답:** `200 OK`

```json
{
  "sessionId": "cs_test_abc123...",
  "url": "https://checkout.stripe.com/pay/cs_test_abc123..."
}
```

### 구독 조회

현재 구독 세부 정보를 가져옵니다.

```http
GET /payments/subscription
```

**응답:** `200 OK`

```json
{
  "id": "sub_abc123",
  "status": "active",
  "tier": "PRO",
  "currentPeriodEnd": "2024-02-15T10:30:00Z",
  "cancelAtPeriodEnd": false
}
```

### 구독 취소

기간 종료 시 구독을 취소합니다.

```http
POST /payments/subscription/cancel
```

**응답:** `200 OK`

```json
{
  "message": "구독이 청구 기간 종료 시 취소됩니다",
  "cancelAt": "2024-02-15T10:30:00Z"
}
```

## 협업

WebSocket을 통한 실시간 협업.

### 연결

```javascript
import io from 'socket.io-client';

const socket = io('http://localhost:4000', {
  auth: {
    token: 'your-jwt-token'
  }
});

socket.emit('project:join', {
  projectId: 'clp5678...',
  user: { id: '...', name: '홍길동' }
});
```

### 이벤트

#### 커서 이동

```javascript
// 커서 위치 전송
socket.emit('cursor:move', {
  projectId: 'clp5678...',
  position: { x: 100, y: 200 }
});

// 커서 업데이트 수신
socket.on('cursor:update', ({ userId, position }) => {
  // 사용자 커서 위치 업데이트
});
```

#### 코드 변경

```javascript
// 코드 변경 전송
socket.emit('code:change', {
  projectId: 'clp5678...',
  fileId: 'clf9012...',
  changes: [
    { from: 10, to: 15, insert: '새 코드' }
  ]
});

// 코드 변경 수신
socket.on('code:update', ({ fileId, changes }) => {
  // 에디터에 변경사항 적용
});
```

#### 채팅

```javascript
// 메시지 전송
socket.emit('chat:message', {
  projectId: 'clp5678...',
  message: '안녕하세요 팀!'
});

// 메시지 수신
socket.on('chat:new_message', ({ userId, message, timestamp }) => {
  // 메시지 표시
});
```

## 모니터링

### 헬스 체크

API 헬스 상태를 확인합니다.

```http
GET /monitoring/health
```

**응답:** `200 OK`

```json
{
  "status": "ok",
  "uptime": 3600,
  "timestamp": "2024-01-15T10:30:00Z",
  "errors": 0,
  "averageResponseTime": 45
}
```

### 지표

성능 지표를 가져옵니다.

```http
GET /monitoring/metrics
```

**응답:** `200 OK`

```json
{
  "timestamp": "2024-01-15T10:30:00Z",
  "averages": {
    "apiRequest": 45,
    "databaseQuery": 12,
    "aiGeneration": 3500
  }
}
```

## 오류 응답

모든 엔드포인트는 다음 오류 응답을 반환할 수 있습니다:

### 400 Bad Request

```json
{
  "statusCode": 400,
  "message": "유효성 검사 실패",
  "errors": [
    {
      "field": "email",
      "message": "유효하지 않은 이메일 형식입니다"
    }
  ]
}
```

### 401 Unauthorized

```json
{
  "statusCode": 401,
  "message": "인증되지 않음",
  "error": "유효하지 않거나 만료된 토큰입니다"
}
```

### 403 Forbidden

```json
{
  "statusCode": 403,
  "message": "금지됨",
  "error": "권한이 부족합니다"
}
```

### 404 Not Found

```json
{
  "statusCode": 404,
  "message": "찾을 수 없음",
  "error": "리소스를 찾을 수 없습니다"
}
```

### 429 Too Many Requests

```json
{
  "statusCode": 429,
  "message": "요청이 너무 많음",
  "error": "속도 제한을 초과했습니다. 60초 후에 다시 시도하세요"
}
```

### 500 Internal Server Error

```json
{
  "statusCode": 500,
  "message": "내부 서버 오류",
  "error": "예기치 않은 오류가 발생했습니다"
}
```

## 속도 제한

API 엔드포인트는 사용자 티어에 따라 속도가 제한됩니다:

- **무료**: 100 요청/시간
- **스타터**: 500 요청/시간
- **프로**: 2000 요청/시간
- **엔터프라이즈**: 무제한

속도 제한 헤더가 응답에 포함됩니다:

```http
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1705320000
```

## 웹훅

실시간 업데이트를 받기 위해 웹훅을 구성하세요.

### Stripe 웹훅

```http
POST /webhooks/stripe
```

Stripe 이벤트 처리:
- `checkout.session.completed`
- `customer.subscription.updated`
- `customer.subscription.deleted`
- `invoice.payment_succeeded`
- `invoice.payment_failed`

## SDK 및 라이브러리

공식 SDK:

- **JavaScript/TypeScript**: `@moneybuilder/sdk`
- **Python**: `moneybuilder-python`
- **Go**: `github.com/moneybuilder/go-sdk`

```bash
npm install @moneybuilder/sdk
```

```typescript
import { MoneyBuilder } from '@moneybuilder/sdk';

const client = new MoneyBuilder({
  apiKey: 'your-api-key'
});

const project = await client.projects.create({
  name: '내 프로젝트',
  template: 'blog'
});
```

## 지원

- 문서: https://docs.moneybuilder.app
- API 상태: https://status.moneybuilder.app
- 지원: support@moneybuilder.app
- 커뮤니티: https://community.moneybuilder.app
