import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

/**
 * Monitoring Service
 * Handles error tracking, performance monitoring, and metrics
 */

interface MonitoringConfig {
  sentryDsn?: string;
  environment: string;
  release?: string;
}

interface ErrorContext {
  userId?: string;
  endpoint?: string;
  method?: string;
  statusCode?: number;
  [key: string]: any;
}

interface PerformanceMetric {
  name: string;
  duration: number;
  timestamp: Date;
  metadata?: Record<string, any>;
}

@Injectable()
export class MonitoringService {
  private readonly logger = new Logger(MonitoringService.name);
  private readonly config: MonitoringConfig;
  private metrics: PerformanceMetric[] = [];

  constructor(private configService: ConfigService) {
    this.config = {
      sentryDsn: this.configService.get<string>('SENTRY_DSN'),
      environment: this.configService.get<string>('NODE_ENV') || 'development',
      release: this.configService.get<string>('APP_VERSION'),
    };

    this.initializeSentry();
  }

  /**
   * Initialize Sentry for error tracking
   */
  private initializeSentry() {
    if (!this.config.sentryDsn) {
      this.logger.warn('Sentry DSN not configured, error tracking disabled');
      return;
    }

    // In production, you would initialize Sentry here:
    // Sentry.init({
    //   dsn: this.config.sentryDsn,
    //   environment: this.config.environment,
    //   release: this.config.release,
    // });

    this.logger.log('Monitoring service initialized');
  }

  /**
   * Capture exception
   */
  captureException(error: Error, context?: ErrorContext) {
    this.logger.error(
      `Exception captured: ${error.message}`,
      error.stack,
      JSON.stringify(context),
    );

    // In production, send to Sentry:
    // Sentry.captureException(error, { contexts: { custom: context } });

    // Also store locally for metrics
    this.recordMetric({
      name: 'error',
      duration: 0,
      timestamp: new Date(),
      metadata: {
        message: error.message,
        stack: error.stack,
        ...context,
      },
    });
  }

  /**
   * Capture message (warning/info)
   */
  captureMessage(message: string, level: 'info' | 'warning' | 'error' = 'info') {
    this.logger.log(`[${level.toUpperCase()}] ${message}`);

    // In production:
    // Sentry.captureMessage(message, level);
  }

  /**
   * Set user context
   */
  setUser(userId: string, email?: string, username?: string) {
    // In production:
    // Sentry.setUser({ id: userId, email, username });

    this.logger.log(`User context set: ${userId}`);
  }

  /**
   * Clear user context (on logout)
   */
  clearUser() {
    // In production:
    // Sentry.setUser(null);

    this.logger.log('User context cleared');
  }

  /**
   * Record performance metric
   */
  recordMetric(metric: PerformanceMetric) {
    this.metrics.push(metric);

    // Keep only last 1000 metrics in memory
    if (this.metrics.length > 1000) {
      this.metrics.shift();
    }

    // Log slow operations
    if (metric.duration > 1000) {
      this.logger.warn(
        `Slow operation detected: ${metric.name} took ${metric.duration}ms`,
      );
    }
  }

  /**
   * Get performance metrics
   */
  getMetrics(name?: string): PerformanceMetric[] {
    if (name) {
      return this.metrics.filter((m) => m.name === name);
    }
    return this.metrics;
  }

  /**
   * Get average duration for a metric
   */
  getAverageDuration(name: string): number {
    const filtered = this.metrics.filter((m) => m.name === name);
    if (filtered.length === 0) return 0;

    const sum = filtered.reduce((acc, m) => acc + m.duration, 0);
    return sum / filtered.length;
  }

  /**
   * Track database query
   */
  trackDatabaseQuery(query: string, duration: number) {
    this.recordMetric({
      name: 'database_query',
      duration,
      timestamp: new Date(),
      metadata: { query: query.substring(0, 100) }, // Limit query length
    });
  }

  /**
   * Track API request
   */
  trackApiRequest(
    endpoint: string,
    method: string,
    statusCode: number,
    duration: number,
  ) {
    this.recordMetric({
      name: 'api_request',
      duration,
      timestamp: new Date(),
      metadata: { endpoint, method, statusCode },
    });

    // Alert on errors
    if (statusCode >= 500) {
      this.captureMessage(
        `API Error: ${method} ${endpoint} returned ${statusCode}`,
        'error',
      );
    }
  }

  /**
   * Track AI generation
   */
  trackAiGeneration(
    template: string,
    duration: number,
    tokensUsed: number,
    success: boolean,
  ) {
    this.recordMetric({
      name: 'ai_generation',
      duration,
      timestamp: new Date(),
      metadata: { template, tokensUsed, success },
    });
  }

  /**
   * Track user action
   */
  trackUserAction(userId: string, action: string, metadata?: Record<string, any>) {
    this.recordMetric({
      name: 'user_action',
      duration: 0,
      timestamp: new Date(),
      metadata: { userId, action, ...metadata },
    });
  }

  /**
   * Get system health metrics
   */
  getHealthMetrics() {
    const now = Date.now();
    const last5Minutes = new Date(now - 5 * 60 * 1000);

    const recentMetrics = this.metrics.filter(
      (m) => m.timestamp >= last5Minutes,
    );

    const errors = recentMetrics.filter((m) => m.name === 'error').length;
    const apiRequests = recentMetrics.filter((m) => m.name === 'api_request');
    const avgResponseTime =
      apiRequests.length > 0
        ? apiRequests.reduce((acc, m) => acc + m.duration, 0) / apiRequests.length
        : 0;

    return {
      timestamp: new Date(),
      errors,
      totalRequests: apiRequests.length,
      averageResponseTime: Math.round(avgResponseTime),
      slowQueries: recentMetrics.filter(
        (m) => m.name === 'database_query' && m.duration > 1000,
      ).length,
    };
  }

  /**
   * Clear old metrics (housekeeping)
   */
  clearOldMetrics() {
    const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000);
    this.metrics = this.metrics.filter((m) => m.timestamp >= oneHourAgo);
    this.logger.log(`Cleared metrics older than 1 hour`);
  }
}
