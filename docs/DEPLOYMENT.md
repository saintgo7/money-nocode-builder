# 🚀 Deployment Guide

## Prerequisites

- Node.js 18+
- PostgreSQL 14+
- Vercel account (for frontend)
- Railway/Render account (for backend)
- Claude API key
- (Optional) Docker & Docker Compose

## Environment Variables

### Backend (.env)

```bash
# Database
DATABASE_URL="postgresql://user:password@host:5432/moneybuilder"

# API Keys
ANTHROPIC_API_KEY="sk-ant-..."
OPENAI_API_KEY="sk-..."

# Authentication
JWT_SECRET="your-super-secret-jwt-key-change-in-production"
NEXTAUTH_SECRET="your-nextauth-secret"
NEXTAUTH_URL="https://your-domain.com"

# Deployment Services
VERCEL_TOKEN="your-vercel-token"
RAILWAY_TOKEN="your-railway-token"

# Payment
STRIPE_SECRET_KEY="sk_live_..."
STRIPE_WEBHOOK_SECRET="whsec_..."

# Korean Payment Gateways
TOSS_SECRET_KEY="test_sk_..."
KAKAO_PAY_SECRET_KEY="..."

# App Config
FRONTEND_URL="https://your-domain.com"
PORT=4000
NODE_ENV="production"
```

### Frontend (.env.local)

```bash
NEXT_PUBLIC_API_URL="https://api.your-domain.com"
NEXTAUTH_URL="https://your-domain.com"
NEXTAUTH_SECRET="same-as-backend"
```

## Option 1: Vercel + Railway (Recommended)

### Step 1: Deploy Backend to Railway

1. **Create Railway Project**
   ```bash
   railway login
   railway init
   ```

2. **Add PostgreSQL Database**
   ```bash
   railway add postgresql
   ```

3. **Set Environment Variables**
   ```bash
   railway variables set ANTHROPIC_API_KEY=sk-ant-...
   railway variables set JWT_SECRET=your-secret
   # ... add all other variables
   ```

4. **Deploy Backend**
   ```bash
   cd apps/backend
   railway up
   ```

5. **Run Migrations**
   ```bash
   railway run npx prisma migrate deploy
   ```

### Step 2: Deploy Frontend to Vercel

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy**
   ```bash
   cd apps/frontend
   vercel --prod
   ```

4. **Set Environment Variables in Vercel Dashboard**
   - Go to Project Settings → Environment Variables
   - Add all required variables

## Option 2: Docker Deployment

### Step 1: Build Docker Images

**Backend Dockerfile** (`apps/backend/Dockerfile`):
```dockerfile
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npx prisma generate
RUN npm run build

FROM node:18-alpine
WORKDIR /app
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package*.json ./
EXPOSE 4000
CMD ["npm", "run", "start:prod"]
```

**Frontend Dockerfile** (`apps/frontend/Dockerfile`):
```dockerfile
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:18-alpine
WORKDIR /app
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package*.json ./
EXPOSE 3000
CMD ["npm", "start"]
```

### Step 2: Docker Compose

**docker-compose.yml**:
```yaml
version: '3.8'

services:
  postgres:
    image: postgres:14-alpine
    environment:
      POSTGRES_USER: moneybuilder
      POSTGRES_PASSWORD: your-password
      POSTGRES_DB: moneybuilder
    volumes:
      - postgres_data:/var/lib/postgresql/data
    ports:
      - "5432:5432"

  backend:
    build:
      context: ./apps/backend
      dockerfile: Dockerfile
    environment:
      DATABASE_URL: postgresql://moneybuilder:your-password@postgres:5432/moneybuilder
      ANTHROPIC_API_KEY: ${ANTHROPIC_API_KEY}
      JWT_SECRET: ${JWT_SECRET}
      PORT: 4000
    ports:
      - "4000:4000"
    depends_on:
      - postgres

  frontend:
    build:
      context: ./apps/frontend
      dockerfile: Dockerfile
    environment:
      NEXT_PUBLIC_API_URL: http://backend:4000
    ports:
      - "3000:3000"
    depends_on:
      - backend

volumes:
  postgres_data:
```

### Step 3: Deploy

```bash
docker-compose up -d
```

## Option 3: Kubernetes Deployment

### Step 1: Create Kubernetes Manifests

**backend-deployment.yaml**:
```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: backend
spec:
  replicas: 3
  selector:
    matchLabels:
      app: backend
  template:
    metadata:
      labels:
        app: backend
    spec:
      containers:
      - name: backend
        image: your-registry/backend:latest
        ports:
        - containerPort: 4000
        env:
        - name: DATABASE_URL
          valueFrom:
            secretKeyRef:
              name: app-secrets
              key: database-url
        - name: ANTHROPIC_API_KEY
          valueFrom:
            secretKeyRef:
              name: app-secrets
              key: anthropic-api-key
---
apiVersion: v1
kind: Service
metadata:
  name: backend-service
spec:
  selector:
    app: backend
  ports:
  - port: 80
    targetPort: 4000
  type: LoadBalancer
```

**frontend-deployment.yaml**:
```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: frontend
spec:
  replicas: 3
  selector:
    matchLabels:
      app: frontend
  template:
    metadata:
      labels:
        app: frontend
    spec:
      containers:
      - name: frontend
        image: your-registry/frontend:latest
        ports:
        - containerPort: 3000
        env:
        - name: NEXT_PUBLIC_API_URL
          value: "https://api.your-domain.com"
---
apiVersion: v1
kind: Service
metadata:
  name: frontend-service
spec:
  selector:
    app: frontend
  ports:
  - port: 80
    targetPort: 3000
  type: LoadBalancer
```

### Step 2: Create Secrets

```bash
kubectl create secret generic app-secrets \
  --from-literal=database-url="postgresql://..." \
  --from-literal=anthropic-api-key="sk-ant-..." \
  --from-literal=jwt-secret="your-secret"
```

### Step 3: Deploy

```bash
kubectl apply -f backend-deployment.yaml
kubectl apply -f frontend-deployment.yaml
```

## Database Migration

### Production Migration

```bash
# In Railway/Render
railway run npx prisma migrate deploy

# In Docker
docker-compose exec backend npx prisma migrate deploy

# In Kubernetes
kubectl exec -it backend-pod -- npx prisma migrate deploy
```

### Rollback Migration

```bash
# Rollback last migration
npx prisma migrate resolve --rolled-back 20240115_migration_name
```

## SSL/TLS Setup

### Using Let's Encrypt with Nginx

**nginx.conf**:
```nginx
server {
    listen 80;
    server_name your-domain.com;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name your-domain.com;

    ssl_certificate /etc/letsencrypt/live/your-domain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/your-domain.com/privkey.pem;

    location / {
        proxy_pass http://frontend:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }

    location /api {
        proxy_pass http://backend:4000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

## CI/CD Pipeline

### GitHub Actions

**.github/workflows/deploy.yml**:
```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      - run: npm ci
      - run: npm run test
      - run: npm run build

  deploy-backend:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Deploy to Railway
        run: |
          npm i -g @railway/cli
          railway login --token ${{ secrets.RAILWAY_TOKEN }}
          railway up

  deploy-frontend:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
          vercel-args: '--prod'
```

## Monitoring & Health Checks

### Backend Health Check Endpoint

```typescript
// apps/backend/src/health/health.controller.ts
@Get('health')
async healthCheck() {
  return {
    status: 'ok',
    timestamp: new Date(),
    uptime: process.uptime(),
    database: await this.checkDatabase(),
  };
}
```

### Monitoring with UptimeRobot

1. Create monitors for:
   - Frontend: https://your-domain.com
   - Backend: https://api.your-domain.com/health
   - Database connectivity

## Backup Strategy

### Database Backups

**Automated Daily Backups**:
```bash
# Cron job (0 2 * * *)
pg_dump $DATABASE_URL | gzip > backup-$(date +%Y%m%d).sql.gz

# Upload to S3
aws s3 cp backup-$(date +%Y%m%d).sql.gz s3://your-bucket/backups/
```

### File Storage Backups

```bash
# Sync user uploads to S3
aws s3 sync /app/uploads s3://your-bucket/uploads --delete
```

## Scaling Considerations

### Horizontal Scaling

**Auto-scaling Rules**:
```yaml
# Kubernetes HPA
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: backend-hpa
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: backend
  minReplicas: 2
  maxReplicas: 10
  metrics:
  - type: Resource
    resource:
      name: cpu
      target:
        type: Utilization
        averageUtilization: 70
```

### Database Scaling

1. **Read Replicas** for read-heavy operations
2. **Connection Pooling** with PgBouncer
3. **Caching** with Redis for frequently accessed data

## Troubleshooting

### Common Issues

1. **Database Connection Errors**
   ```bash
   # Check connection
   psql $DATABASE_URL

   # Verify Prisma schema
   npx prisma validate
   ```

2. **Build Failures**
   ```bash
   # Clear cache
   npm run clean
   rm -rf node_modules
   npm install
   ```

3. **API Timeouts**
   ```bash
   # Increase timeout in production
   export REQUEST_TIMEOUT=30000
   ```

## Security Checklist

- [ ] Change all default secrets
- [ ] Enable HTTPS/SSL
- [ ] Set up CORS properly
- [ ] Enable rate limiting
- [ ] Configure CSP headers
- [ ] Set up WAF (Web Application Firewall)
- [ ] Enable database encryption at rest
- [ ] Use secrets manager (AWS Secrets Manager, etc.)
- [ ] Set up VPC/network isolation
- [ ] Enable audit logging

## Post-Deployment

1. **Verify all endpoints work**
   ```bash
   curl https://api.your-domain.com/health
   ```

2. **Test AI generation**
   - Create a test project
   - Verify code generation works
   - Check deployment functionality

3. **Monitor logs**
   ```bash
   # Railway
   railway logs

   # Kubernetes
   kubectl logs -f deployment/backend
   ```

4. **Set up alerts**
   - Error rate > 5%
   - Response time > 2s
   - Database connection failures
   - Disk space < 20%

## Support

For deployment issues:
- Email: devops@moneybuilder.app
- Slack: #deployment-support
- Docs: https://docs.moneybuilder.app
