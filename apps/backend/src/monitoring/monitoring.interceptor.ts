import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  HttpException,
} from '@nestjs/common';
import { Observable, throwError } from 'rxjs';
import { tap, catchError } from 'rxjs/operators';
import { MonitoringService } from './monitoring.service';

/**
 * Monitoring Interceptor
 * Automatically tracks all API requests and errors
 */
@Injectable()
export class MonitoringInterceptor implements NestInterceptor {
  constructor(private readonly monitoringService: MonitoringService) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest();
    const startTime = Date.now();

    const { method, url, user } = request;

    // Set user context if available
    if (user?.id) {
      this.monitoringService.setUser(user.id, user.email, user.name);
    }

    return next.handle().pipe(
      tap(() => {
        const duration = Date.now() - startTime;
        const response = context.switchToHttp().getResponse();

        // Track successful request
        this.monitoringService.trackApiRequest(
          url,
          method,
          response.statusCode,
          duration,
        );
      }),
      catchError((error) => {
        const duration = Date.now() - startTime;
        const statusCode =
          error instanceof HttpException ? error.getStatus() : 500;

        // Track failed request
        this.monitoringService.trackApiRequest(url, method, statusCode, duration);

        // Capture exception
        this.monitoringService.captureException(error, {
          endpoint: url,
          method,
          statusCode,
          userId: user?.id,
        });

        return throwError(() => error);
      }),
    );
  }
}
