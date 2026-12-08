import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface ApiResponse<T> {
  code: number;
  message: string;
  data: T;
}

@Injectable()
export class ResponseInterceptor<T> implements NestInterceptor<T, any> {
  intercept(_context: ExecutionContext, next: CallHandler<T>): Observable<any> {
    return next.handle().pipe(
      map((data) => {
        if (data !== null && typeof data === 'object') {
          const obj = data as Record<string, unknown>;
          if (('code' in obj && 'message' in obj && 'data' in obj) || 'success' in obj) {
            return data;
          }
        }
        return { code: 0, message: 'ok', data };
      }),
    );
  }
}
