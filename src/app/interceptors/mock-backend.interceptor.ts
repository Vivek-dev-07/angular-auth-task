import { Injectable } from '@angular/core';
import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest, HttpResponse } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { delay, mergeMap } from 'rxjs/operators';

@Injectable()
export class MockBackendInterceptor implements HttpInterceptor {
  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    // Simulate server api with small delay
    return of(null).pipe(
      delay(400),
      mergeMap(() => {
        // Login
        if (request.url.endsWith('/api/login') && request.method === 'POST') {
          const { email } = request.body || {};
          if (!email) {
            return throwError(() => ({ status: 400, error: { message: 'Email required' } }));
          }
          const body = { token: 'fake-jwt-token', user: { email } };
          return of(new HttpResponse({ status: 200, body }));
        }

        // Items
        if (request.url.endsWith('/api/items') && request.method === 'GET') {
          const items = [
            { id: 1, name: 'Item 1', description: 'Description 1' },
            { id: 2, name: 'Item 2', description: 'Description 2' },
            { id: 3, name: 'Item 3', description: 'Description 3' }
          ];
          return of(new HttpResponse({ status: 200, body: items }));
        }

        // Pass through any requests not handled above
        return next.handle(request);
      })
    );
  }
}
