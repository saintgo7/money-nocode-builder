# Monitoring & Analytics

Comprehensive guide to the monitoring and analytics systems in Money Nocode Builder.

## Table of Contents

- [Frontend Analytics](#frontend-analytics)
- [Backend Monitoring](#backend-monitoring)
- [Health Checks](#health-checks)
- [Configuration](#configuration)
- [Custom Events](#custom-events)

## Frontend Analytics

### Setup

The analytics service supports multiple providers:
- **Google Analytics** (GA4)
- **Mixpanel**
- **PostHog**

Configure in `.env`:

```env
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
NEXT_PUBLIC_MIXPANEL_TOKEN=your_token
NEXT_PUBLIC_POSTHOG_KEY=your_key
```

### Initialization

Analytics is automatically initialized in your root layout:

```tsx
// app/layout.tsx
import { analytics } from '@/lib/analytics';

export default function RootLayout({ children }) {
  useEffect(() => {
    analytics.init();
  }, []);

  return <html>{children}</html>;
}
```

### Automatic Page View Tracking

Use the `useAnalytics` hook to automatically track page views:

```tsx
'use client';

import { useAnalytics } from '@/hooks/useAnalytics';

export default function MyPage() {
  const { track } = useAnalytics(); // Automatically tracks page views

  return <div>My Page</div>;
}
```

### Custom Event Tracking

#### Track Button Clicks

```tsx
import { useTrackClick } from '@/hooks/useAnalytics';

function MyButton() {
  const handleClick = useTrackClick('CTA_Clicked', {
    location: 'hero',
    plan: 'pro',
  });

  return <button onClick={handleClick}>Sign Up</button>;
}
```

#### Track Form Submissions

```tsx
import { useTrackForm } from '@/hooks/useAnalytics';

function ContactForm() {
  const { trackSubmit, trackError } = useTrackForm('Contact_Form');

  const handleSubmit = async (data) => {
    try {
      await submitForm(data);
      trackSubmit(true, { formType: 'contact' });
    } catch (error) {
      trackError(error.message);
    }
  };

  return <form onSubmit={handleSubmit}>...</form>;
}
```

#### Track Feature Usage

```tsx
import { useTrackFeature } from '@/hooks/useAnalytics';

function CodeEditor() {
  const { trackUsage } = useTrackFeature('Code_Editor');

  const handleAiModify = () => {
    trackUsage('AI_Modify', { language: 'typescript' });
    // ... modify code
  };

  return <Editor onChange={handleAiModify} />;
}
```

#### Track Time on Page

```tsx
import { useTrackTimeOnPage } from '@/hooks/useAnalytics';

function ArticlePage() {
  useTrackTimeOnPage('Article_Page');

  return <article>...</article>;
}
```

#### Track Scroll Depth

```tsx
import { useTrackScrollDepth } from '@/hooks/useAnalytics';

function LandingPage() {
  useTrackScrollDepth('Landing_Page');

  return <div>Long content...</div>;
}
```

### User Identification

Identify users when they log in:

```tsx
import { identifyUser } from '@/lib/analytics';

async function handleLogin(user) {
  identifyUser(user.id, {
    email: user.email,
    tier: user.tier,
    createdAt: user.createdAt,
  });
}
```

Reset on logout:

```tsx
import { analytics } from '@/lib/analytics';

function handleLogout() {
  analytics.reset();
}
```

### Track Conversions

```tsx
import { trackConversion } from '@/lib/analytics';

function handlePayment(amount) {
  trackConversion(amount, 'USD');
}
```

## Backend Monitoring

### Setup

Configure monitoring in `.env`:

```env
SENTRY_DSN=https://your-dsn@sentry.io/project
NODE_ENV=production
APP_VERSION=1.0.0
```

### Automatic Request Tracking

All API requests are automatically tracked using the `MonitoringInterceptor`:

```typescript
// main.ts
import { MonitoringInterceptor } from './monitoring/monitoring.interceptor';

app.useGlobalInterceptors(new MonitoringInterceptor(monitoringService));
```

This automatically tracks:
- Request duration
- Response status codes
- Errors and exceptions
- User context

### Manual Exception Tracking

```typescript
import { MonitoringService } from './monitoring/monitoring.service';

@Injectable()
export class MyService {
  constructor(private monitoring: MonitoringService) {}

  async doSomething() {
    try {
      // ... code
    } catch (error) {
      this.monitoring.captureException(error, {
        userId: user.id,
        action: 'do_something',
      });
      throw error;
    }
  }
}
```

### Track Performance Metrics

```typescript
// Track AI generation
this.monitoring.trackAiGeneration(
  template,
  duration,
  tokensUsed,
  success
);

// Track database queries
this.monitoring.trackDatabaseQuery(
  'SELECT * FROM users',
  duration
);

// Track user actions
this.monitoring.trackUserAction(
  userId,
  'project_created',
  { projectId, template }
);
```

## Health Checks

### Endpoints

#### Health Check
```
GET /monitoring/health
```

Returns:
```json
{
  "status": "ok",
  "timestamp": "2024-01-15T10:30:00Z",
  "uptime": 3600,
  "memory": {
    "heapUsed": 50000000,
    "heapTotal": 100000000
  },
  "errors": 0,
  "totalRequests": 1250,
  "averageResponseTime": 45
}
```

#### Metrics
```
GET /monitoring/metrics
```

Returns detailed performance metrics:
```json
{
  "timestamp": "2024-01-15T10:30:00Z",
  "metrics": [...],
  "averages": {
    "apiRequest": 45,
    "databaseQuery": 12,
    "aiGeneration": 3500
  }
}
```

#### Status
```
GET /monitoring/status
```

Returns system status with checks:
```json
{
  "status": "healthy",
  "checks": {
    "api": {
      "status": "pass",
      "averageResponseTime": 45
    },
    "database": {
      "status": "pass",
      "slowQueries": 0
    },
    "memory": {
      "status": "pass",
      "heapUsed": 50000000
    }
  }
}
```

## Configuration

### Frontend Analytics Configuration

```typescript
// lib/analytics/config.ts
export const analyticsConfig = {
  // Enable/disable specific providers
  enableGoogleAnalytics: true,
  enableMixpanel: true,
  enablePostHog: false,

  // Sampling rate (0-1)
  sampleRate: 1.0,

  // Debug mode
  debug: process.env.NODE_ENV === 'development',
};
```

### Backend Monitoring Configuration

```typescript
// monitoring/config.ts
export const monitoringConfig = {
  // Enable/disable monitoring
  enabled: process.env.NODE_ENV === 'production',

  // Error reporting threshold
  errorThreshold: 10,

  // Slow query threshold (ms)
  slowQueryThreshold: 1000,

  // Metrics retention (minutes)
  metricsRetention: 60,
};
```

## Custom Events

### Standard Event Names

Use consistent naming conventions:

```typescript
// User actions
'User_Signup'
'User_Login'
'User_Logout'

// Project actions
'Project_Created'
'Project_Deployed'
'Project_Deleted'

// AI actions
'AI_Generation_Started'
'AI_Generation_Completed'
'AI_Modification_Applied'

// Payment actions
'Subscription_Started'
'Payment_Succeeded'
'Payment_Failed'
```

### Event Properties

Include relevant context:

```typescript
track('Project_Created', {
  templateId: 'blog',
  templateName: 'Modern Blog',
  userId: user.id,
  tier: user.tier,
  duration: 5000,
});
```

## Best Practices

1. **Track meaningful events**: Focus on user actions that provide business insights
2. **Include context**: Always provide relevant properties with events
3. **Respect privacy**: Don't track PII without consent
4. **Monitor performance**: Track slow operations and errors
5. **Set up alerts**: Configure alerts for critical errors
6. **Review metrics regularly**: Use data to improve user experience

## Integration with External Services

### Sentry Setup

```bash
npm install @sentry/node @sentry/tracing
```

```typescript
import * as Sentry from '@sentry/node';

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: process.env.NODE_ENV,
  tracesSampleRate: 1.0,
});
```

### Google Analytics Setup

Already integrated! Just add your measurement ID to `.env`.

### Custom Dashboard

Build a custom dashboard using the metrics endpoints:

```typescript
// Fetch metrics
const response = await fetch('/monitoring/metrics');
const data = await response.json();

// Display in your dashboard
<MetricsChart data={data.metrics} />
```

## Troubleshooting

### Analytics not tracking

1. Check environment variables are set
2. Verify analytics.init() is called
3. Check browser console for errors
4. Ensure ad blockers are not interfering

### Monitoring not capturing errors

1. Verify SENTRY_DSN is configured
2. Check MonitoringInterceptor is registered
3. Ensure errors are being thrown (not just logged)
4. Check Sentry dashboard for events

## Support

For issues or questions:
- Check logs: `apps/backend/logs/`
- View health: `/monitoring/health`
- Check Sentry: sentry.io dashboard
- View analytics: GA4/Mixpanel dashboard
