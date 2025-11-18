# API Documentation

Complete API reference for Money Nocode Builder platform.

## Table of Contents

- [Authentication](#authentication)
- [Projects](#projects)
- [AI Code Generation](#ai-code-generation)
- [Templates](#templates)
- [Deployments](#deployments)
- [Payments](#payments)
- [Collaboration](#collaboration)
- [Monitoring](#monitoring)

## Base URL

```
Development: http://localhost:4000/api
Production: https://api.moneybuilder.app/api
```

## Authentication

All API requests (except `/auth/login` and `/auth/register`) require authentication using JWT tokens.

### Headers

```http
Authorization: Bearer <your-jwt-token>
Content-Type: application/json
```

### Register

Create a new user account.

```http
POST /auth/register
```

**Request Body:**

```json
{
  "email": "user@example.com",
  "password": "securePassword123",
  "name": "John Doe"
}
```

**Response:** `201 Created`

```json
{
  "user": {
    "id": "clq1234...",
    "email": "user@example.com",
    "name": "John Doe",
    "tier": "FREE",
    "createdAt": "2024-01-15T10:30:00Z"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Login

Authenticate an existing user.

```http
POST /auth/login
```

**Request Body:**

```json
{
  "email": "user@example.com",
  "password": "securePassword123"
}
```

**Response:** `200 OK`

```json
{
  "user": {
    "id": "clq1234...",
    "email": "user@example.com",
    "name": "John Doe",
    "tier": "PRO"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Get Current User

Get authenticated user's profile.

```http
GET /auth/me
```

**Response:** `200 OK`

```json
{
  "id": "clq1234...",
  "email": "user@example.com",
  "name": "John Doe",
  "tier": "PRO",
  "createdAt": "2024-01-15T10:30:00Z"
}
```

## Projects

### List Projects

Get all projects for the authenticated user.

```http
GET /projects
```

**Query Parameters:**

- `status` (optional): Filter by status (`GENERATING`, `READY`, `DEPLOYED`, `FAILED`)
- `template` (optional): Filter by template ID

**Response:** `200 OK`

```json
[
  {
    "id": "clp5678...",
    "name": "My Blog",
    "description": "A personal blog about technology",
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

### Get Project

Get a specific project by ID.

```http
GET /projects/:id
```

**Response:** `200 OK`

```json
{
  "id": "clp5678...",
  "name": "My Blog",
  "description": "A personal blog about technology",
  "template": "blog",
  "status": "READY",
  "files": [...],
  "deployments": [...]
}
```

### Create Project

Generate a new project using AI.

```http
POST /projects
```

**Request Body:**

```json
{
  "name": "My E-commerce Store",
  "description": "Online store selling handmade crafts",
  "template": "ecommerce",
  "prompt": "Create an e-commerce site with product listings, cart, and Stripe checkout. Include a blog section for updates."
}
```

**Response:** `201 Created`

```json
{
  "id": "clp5678...",
  "name": "My E-commerce Store",
  "template": "ecommerce",
  "status": "GENERATING",
  "message": "Project generation started"
}
```

### Update Project

Update project details.

```http
PATCH /projects/:id
```

**Request Body:**

```json
{
  "name": "Updated Project Name",
  "description": "Updated description"
}
```

**Response:** `200 OK`

### Delete Project

Delete a project permanently.

```http
DELETE /projects/:id
```

**Response:** `204 No Content`

## AI Code Generation

### Generate Application

Generate a complete application from a natural language prompt.

```http
POST /ai/generate
```

**Request Body:**

```json
{
  "prompt": "Create a blog with dark mode, comment system, and SEO optimization",
  "template": "blog",
  "options": {
    "includeAuth": true,
    "includeDatabase": true,
    "styling": "tailwindcss"
  }
}
```

**Response:** `200 OK`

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
  "instructions": "# Setup Instructions\n\n1. Run `npm install`...",
  "tokensUsed": 5420
}
```

### Modify Code

Modify existing code using natural language.

```http
POST /ai/modify
```

**Request Body:**

```json
{
  "code": "export default function Home() { return <div>Hello</div> }",
  "prompt": "Add a dark mode toggle button",
  "language": "typescript"
}
```

**Response:** `200 OK`

```json
{
  "modifiedCode": "...",
  "explanation": "Added a dark mode toggle using useState and CSS variables",
  "tokensUsed": 320
}
```

## Templates

### List Templates

Get all available templates.

```http
GET /templates
```

**Query Parameters:**

- `category` (optional): Filter by category (`blog`, `ecommerce`, `portfolio`, `landing`, `dashboard`)
- `price` (optional): Filter by price (`free`, `paid`)

**Response:** `200 OK`

```json
[
  {
    "id": "clt7890...",
    "name": "Modern Blog",
    "category": "blog",
    "description": "Full-featured blog with MDX support",
    "price": 0,
    "features": [
      "MDX Blog Posts",
      "SEO Optimization",
      "Comment System"
    ],
    "previewImage": "https://cdn.example.com/templates/blog-preview.jpg",
    "usageCount": 1250,
    "rating": 4.8
  }
]
```

### Get Template

Get a specific template by ID.

```http
GET /templates/:id
```

**Response:** `200 OK`

```json
{
  "id": "clt7890...",
  "name": "Modern Blog",
  "category": "blog",
  "description": "...",
  "features": [...],
  "techStack": {
    "frontend": "Next.js 14",
    "styling": "TailwindCSS",
    "database": "PostgreSQL"
  },
  "complexity": "beginner",
  "estimatedBuildTime": "5 minutes"
}
```

## Deployments

### List Deployments

Get all deployments for a project.

```http
GET /projects/:projectId/deployments
```

**Response:** `200 OK`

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

### Create Deployment

Deploy a project to a hosting platform.

```http
POST /deployments
```

**Request Body:**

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

**Response:** `201 Created`

```json
{
  "id": "cld3456...",
  "projectId": "clp5678...",
  "platform": "VERCEL",
  "status": "DEPLOYING",
  "message": "Deployment started"
}
```

### Get Deployment Status

Check deployment status.

```http
GET /deployments/:id
```

**Response:** `200 OK`

```json
{
  "id": "cld3456...",
  "status": "DEPLOYED",
  "url": "https://my-blog-abc123.vercel.app",
  "logs": "Building application...\nDeployment successful!"
}
```

## Payments

### Create Checkout Session

Create a Stripe checkout session for subscription.

```http
POST /payments/checkout
```

**Request Body:**

```json
{
  "priceId": "price_1ABC...",
  "successUrl": "https://app.example.com/success",
  "cancelUrl": "https://app.example.com/cancel"
}
```

**Response:** `200 OK`

```json
{
  "sessionId": "cs_test_abc123...",
  "url": "https://checkout.stripe.com/pay/cs_test_abc123..."
}
```

### Get Subscription

Get current subscription details.

```http
GET /payments/subscription
```

**Response:** `200 OK`

```json
{
  "id": "sub_abc123",
  "status": "active",
  "tier": "PRO",
  "currentPeriodEnd": "2024-02-15T10:30:00Z",
  "cancelAtPeriodEnd": false
}
```

### Cancel Subscription

Cancel subscription at period end.

```http
POST /payments/subscription/cancel
```

**Response:** `200 OK`

```json
{
  "message": "Subscription will be canceled at the end of the billing period",
  "cancelAt": "2024-02-15T10:30:00Z"
}
```

## Collaboration

Real-time collaboration via WebSocket.

### Connect

```javascript
import io from 'socket.io-client';

const socket = io('http://localhost:4000', {
  auth: {
    token: 'your-jwt-token'
  }
});

socket.emit('project:join', {
  projectId: 'clp5678...',
  user: { id: '...', name: 'John' }
});
```

### Events

#### Cursor Movement

```javascript
// Send cursor position
socket.emit('cursor:move', {
  projectId: 'clp5678...',
  position: { x: 100, y: 200 }
});

// Receive cursor updates
socket.on('cursor:update', ({ userId, position }) => {
  // Update cursor position for user
});
```

#### Code Changes

```javascript
// Send code change
socket.emit('code:change', {
  projectId: 'clp5678...',
  fileId: 'clf9012...',
  changes: [
    { from: 10, to: 15, insert: 'new code' }
  ]
});

// Receive code changes
socket.on('code:update', ({ fileId, changes }) => {
  // Apply changes to editor
});
```

#### Chat

```javascript
// Send message
socket.emit('chat:message', {
  projectId: 'clp5678...',
  message: 'Hello team!'
});

// Receive messages
socket.on('chat:new_message', ({ userId, message, timestamp }) => {
  // Display message
});
```

## Monitoring

### Health Check

Check API health status.

```http
GET /monitoring/health
```

**Response:** `200 OK`

```json
{
  "status": "ok",
  "uptime": 3600,
  "timestamp": "2024-01-15T10:30:00Z",
  "errors": 0,
  "averageResponseTime": 45
}
```

### Metrics

Get performance metrics.

```http
GET /monitoring/metrics
```

**Response:** `200 OK`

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

## Error Responses

All endpoints may return these error responses:

### 400 Bad Request

```json
{
  "statusCode": 400,
  "message": "Validation failed",
  "errors": [
    {
      "field": "email",
      "message": "Invalid email format"
    }
  ]
}
```

### 401 Unauthorized

```json
{
  "statusCode": 401,
  "message": "Unauthorized",
  "error": "Invalid or expired token"
}
```

### 403 Forbidden

```json
{
  "statusCode": 403,
  "message": "Forbidden",
  "error": "Insufficient permissions"
}
```

### 404 Not Found

```json
{
  "statusCode": 404,
  "message": "Not Found",
  "error": "Resource not found"
}
```

### 429 Too Many Requests

```json
{
  "statusCode": 429,
  "message": "Too Many Requests",
  "error": "Rate limit exceeded. Try again in 60 seconds"
}
```

### 500 Internal Server Error

```json
{
  "statusCode": 500,
  "message": "Internal Server Error",
  "error": "An unexpected error occurred"
}
```

## Rate Limiting

API endpoints are rate limited based on user tier:

- **FREE**: 100 requests/hour
- **STARTER**: 500 requests/hour
- **PRO**: 2000 requests/hour
- **ENTERPRISE**: Unlimited

Rate limit headers are included in responses:

```http
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1705320000
```

## Webhooks

Configure webhooks to receive real-time updates.

### Stripe Webhooks

```http
POST /webhooks/stripe
```

Handles Stripe events:
- `checkout.session.completed`
- `customer.subscription.updated`
- `customer.subscription.deleted`
- `invoice.payment_succeeded`
- `invoice.payment_failed`

## SDKs and Libraries

Official SDKs:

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
  name: 'My Project',
  template: 'blog'
});
```

## Support

- Documentation: https://docs.moneybuilder.app
- API Status: https://status.moneybuilder.app
- Support: support@moneybuilder.app
- Community: https://community.moneybuilder.app
