import { Controller, Get } from '@nestjs/common';
import { MonitoringService } from './monitoring.service';

/**
 * Monitoring Controller
 * Provides endpoints for health checks and metrics
 */
@Controller('monitoring')
export class MonitoringController {
  constructor(private readonly monitoringService: MonitoringService) {}

  /**
   * Health check endpoint
   * GET /monitoring/health
   */
  @Get('health')
  getHealth() {
    return {
      status: 'ok',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      memory: process.memoryUsage(),
      ...this.monitoringService.getHealthMetrics(),
    };
  }

  /**
   * Get performance metrics
   * GET /monitoring/metrics
   */
  @Get('metrics')
  getMetrics() {
    return {
      timestamp: new Date().toISOString(),
      metrics: this.monitoringService.getMetrics(),
      averages: {
        apiRequest: this.monitoringService.getAverageDuration('api_request'),
        databaseQuery: this.monitoringService.getAverageDuration('database_query'),
        aiGeneration: this.monitoringService.getAverageDuration('ai_generation'),
      },
    };
  }

  /**
   * Get system status
   * GET /monitoring/status
   */
  @Get('status')
  getStatus() {
    const health = this.monitoringService.getHealthMetrics();

    return {
      status: health.errors === 0 ? 'healthy' : 'degraded',
      checks: {
        api: {
          status: health.errors < 10 ? 'pass' : 'fail',
          averageResponseTime: health.averageResponseTime,
        },
        database: {
          status: health.slowQueries < 5 ? 'pass' : 'warn',
          slowQueries: health.slowQueries,
        },
        memory: {
          status: process.memoryUsage().heapUsed < 500000000 ? 'pass' : 'warn',
          heapUsed: process.memoryUsage().heapUsed,
        },
      },
      timestamp: new Date().toISOString(),
    };
  }
}
