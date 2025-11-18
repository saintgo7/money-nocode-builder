# 🏗️ Architecture Overview

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         Client Layer                             │
├─────────────────────────────────────────────────────────────────┤
│  Next.js 14 Frontend                                             │
│  ├── Visual Editor (dnd-kit)                                     │
│  ├── Code Editor (Monaco)                                        │
│  ├── Dashboard & UI                                              │
│  └── Real-time Collaboration (Socket.io Client)                  │
└───────────────────────┬─────────────────────────────────────────┘
                        │ HTTP/WebSocket
┌───────────────────────┴─────────────────────────────────────────┐
│                      API Gateway Layer                           │
├─────────────────────────────────────────────────────────────────┤
│  NestJS Backend                                                   │
│  ├── REST API Controllers                                        │
│  ├── WebSocket Gateway                                           │
│  ├── Authentication Middleware (JWT)                             │
│  └── Rate Limiting & Validation                                  │
└───────────┬────────────┬──────────────┬─────────────────────────┘
            │            │              │
   ┌────────┴────┐  ┌───┴────┐   ┌────┴─────────┐
   │ AI Service  │  │Projects│   │  Deployment  │
   │             │  │Service │   │   Service    │
   │ ├─Claude AI │  │        │   │              │
   │ ├─GPT-4     │  │ ├─CRUD │   │ ├─Vercel API│
   │ └─CodeLlama │  │ └─Files│   │ └─Railway   │
   └─────────────┘  └────────┘   └──────────────┘
            │
┌───────────┴─────────────────────────────────────────────────────┐
│                        Data Layer                                │
├─────────────────────────────────────────────────────────────────┤
│  PostgreSQL Database (Prisma ORM)                                │
│  ├── Users & Authentication                                      │
│  ├── Projects & Files                                            │
│  ├── Templates & Marketplace                                     │
│  └── Deployments & Subscriptions                                 │
└─────────────────────────────────────────────────────────────────┘
```

## Core Components

### 1. AI Code Generation Engine

**Location**: `apps/backend/src/ai/`

**Responsibilities**:
- Parse natural language prompts
- Generate complete application code
- Modify existing code based on instructions
- Validate generated code syntax
- Extract dependencies

**Key Files**:
- `code-generator.service.ts` - Main AI integration
- `code-parser.service.ts` - Code analysis
- `ai.service.ts` - Business logic

**Flow**:
```
User Prompt → AI Service → Claude API → Parse Response →
Generate Files → Validate → Store in DB
```

### 2. Visual Editor

**Location**: `apps/frontend/src/components/editor/`

**Responsibilities**:
- Drag & drop UI builder
- Component palette management
- Real-time preview
- Code synchronization

**Key Components**:
- `Canvas.tsx` - Main editor container
- `ComponentPalette.tsx` - Available components
- `CanvasArea.tsx` - Drop zone
- `PropertiesPanel.tsx` - Component properties
- `CodePreview.tsx` - Generated code view

**State Management**:
```typescript
interface ComponentNode {
  id: string;
  type: string;
  props: Record<string, any>;
  children: ComponentNode[];
  style: React.CSSProperties;
}
```

### 3. Code Editor

**Location**: `apps/frontend/src/components/editor/CodeEditor.tsx`

**Features**:
- Monaco Editor integration
- Syntax highlighting
- AI-powered modifications
- Auto-formatting
- Multi-language support

**Integration**:
```typescript
<CodeEditor
  file={selectedFile}
  onSave={handleSave}
  onAiModify={handleAiModify}
/>
```

### 4. Project Management

**Location**: `apps/backend/src/projects/`

**Responsibilities**:
- CRUD operations for projects
- File management
- Version control
- Collaboration

**Database Schema**:
```prisma
model Project {
  id          String   @id @default(cuid())
  name        String
  template    String
  status      ProjectStatus
  userId      String
  files       File[]
  deployments Deployment[]
}
```

### 5. Deployment System

**Location**: `apps/backend/src/deployment/`

**Supported Platforms**:
- Vercel
- Railway
- Custom Docker

**Flow**:
```
Project Files → Bundle → Platform API → Deploy →
Monitor Status → Update URL
```

## Data Flow

### Project Creation Flow

```
1. User submits prompt + template
   ↓
2. Frontend → POST /api/projects
   ↓
3. Backend creates project (status: BUILDING)
   ↓
4. AI Service generates code
   ├── Parse prompt
   ├── Select template
   ├── Generate files
   └── Create dependencies list
   ↓
5. Save files to database
   ↓
6. Update project status (READY)
   ↓
7. Return project with files to frontend
```

### Code Modification Flow

```
1. User selects file in editor
   ↓
2. User types AI instruction
   ↓
3. Frontend → POST /api/projects/:id/modify
   ↓
4. Backend:
   ├── Fetch current file content
   ├── Send to Claude API with instruction
   ├── Receive modified code
   ├── Validate syntax
   └── Update file in database
   ↓
5. Return modified code to frontend
   ↓
6. Editor updates with new code
```

### Deployment Flow

```
1. User clicks "Deploy" button
   ↓
2. Frontend → POST /api/deployment/vercel
   ↓
3. Backend:
   ├── Fetch all project files
   ├── Prepare deployment package
   ├── Call Vercel API
   ├── Monitor deployment status
   └── Save deployment record
   ↓
4. Return deployment URL
   ↓
5. Frontend displays live URL
```

## Security Architecture

### Authentication

```
┌──────────┐
│  Client  │
└────┬─────┘
     │ 1. Login (email + password)
     ↓
┌────┴──────────┐
│ Auth Service  │ → bcrypt hash verification
└────┬──────────┘
     │ 2. Generate JWT
     ↓
┌────┴─────┐
│  Client  │ → Store token
└────┬─────┘
     │ 3. API Requests (Bearer token)
     ↓
┌────┴──────────┐
│ JWT Strategy  │ → Validate & decode
└────┬──────────┘
     │ 4. User context
     ↓
┌────┴─────────┐
│  Controller  │
└──────────────┘
```

### Authorization

**Tier-based Access Control**:

```typescript
enum Tier {
  FREE      → 1 project, 50 AI generations/month
  STARTER   → 3 projects, 500 AI generations/month
  PRO       → 10 projects, unlimited AI
  ENTERPRISE→ Unlimited
}
```

**Permission Checks**:
```typescript
@UseGuards(JwtAuthGuard)
@CheckTier(Tier.PRO)
async createProject() { ... }
```

## Scalability Considerations

### Horizontal Scaling

**Frontend**:
- Deployed on Vercel Edge Network
- Automatic global CDN
- Serverless functions for API routes

**Backend**:
- Stateless NestJS services
- Load balancer ready
- Horizontal pod autoscaling (K8s)

### Caching Strategy

```typescript
// Redis caching (future)
@Cacheable('projects', 300) // 5 min TTL
async findOne(id: string) { ... }

// Client-side caching
const { data } = useQuery({
  queryKey: ['project', id],
  staleTime: 5 * 60 * 1000,
});
```

### Database Optimization

**Indexes**:
```prisma
@@index([userId])
@@index([status])
@@index([createdAt])
```

**Query Optimization**:
```typescript
// Include only needed relations
await prisma.project.findMany({
  select: {
    id: true,
    name: true,
    _count: { select: { files: true } }
  }
});
```

## Monitoring & Observability

### Logging

```typescript
// Structured logging with Winston
logger.log({
  level: 'info',
  message: 'Project created',
  projectId: project.id,
  userId: user.id,
  timestamp: new Date(),
});
```

### Metrics (Future)

- API response times
- AI generation success rate
- Deployment success rate
- User tier distribution

### Error Tracking

- Sentry integration for error monitoring
- Custom error boundaries in React
- Structured error responses from API

## Performance Optimization

### Frontend

1. **Code Splitting**
   ```typescript
   const CodeEditor = dynamic(() => import('@/components/editor/CodeEditor'), {
     ssr: false,
     loading: () => <Spinner />
   });
   ```

2. **Image Optimization**
   ```typescript
   import Image from 'next/image';
   <Image src="/logo.png" width={200} height={50} alt="Logo" />
   ```

3. **Lazy Loading**
   ```typescript
   const { data } = useQuery({
     queryKey: ['files'],
     queryFn: fetchFiles,
     enabled: isVisible, // Only load when visible
   });
   ```

### Backend

1. **Database Connection Pooling**
   ```typescript
   datasource db {
     provider = "postgresql"
     url      = env("DATABASE_URL")
     connection_limit = 20
   }
   ```

2. **Batch Operations**
   ```typescript
   await prisma.file.createMany({
     data: files,
     skipDuplicates: true,
   });
   ```

3. **Async Processing**
   ```typescript
   // Queue heavy tasks
   @OnQueueActive()
   async onActive(job: Job) {
     await this.generateCode(job.data);
   }
   ```

## Testing Strategy

### Unit Tests
```typescript
describe('CodeGeneratorService', () => {
  it('should generate valid React component', async () => {
    const result = await service.generateApp(prompt, template);
    expect(result.files).toBeDefined();
    expect(result.files[0].language).toBe('typescript');
  });
});
```

### Integration Tests
```typescript
describe('Projects API', () => {
  it('should create project with AI generation', async () => {
    const response = await request(app)
      .post('/api/projects')
      .send({ name: 'Test', template: 'blog', prompt: '...' });

    expect(response.status).toBe(201);
    expect(response.body.files.length).toBeGreaterThan(0);
  });
});
```

### E2E Tests
```typescript
test('User can create and deploy project', async ({ page }) => {
  await page.goto('/dashboard');
  await page.click('text=New Project');
  await page.fill('[name=prompt]', 'Create a blog');
  await page.click('text=Create');
  await page.waitForSelector('text=READY');
  await page.click('text=Deploy');
  await expect(page.locator('text=Deployment successful')).toBeVisible();
});
```

## Future Enhancements

1. **Microservices Architecture**
   - Separate AI service
   - Dedicated deployment service
   - Event-driven communication

2. **Real-time Collaboration**
   - CRDTs for conflict resolution
   - WebRTC for peer-to-peer
   - Operational transformation

3. **Plugin System**
   - Community plugins
   - Custom code generators
   - Third-party integrations

4. **AI Improvements**
   - Fine-tuned models
   - Context-aware suggestions
   - Automated testing generation
