
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CookieService } from 'ngx-cookie-service';
import { Observable, tap } from 'rxjs';
import { Router } from '@angular/router';

interface LoginResponse {
  token: string;
  user: { email: string };
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private readonly TOKEN_KEY = 'auth_token';
  private readonly EMAIL_KEY = 'user_email';

  constructor(private http: HttpClient, private cookie: CookieService, private router: Router) { }

  login(email: string, password: string): Observable<LoginResponse> {
    return this.http.post<LoginResponse>('/api/login', { email, password }).pipe(
      tap(res => {
        // store token and email in cookies
        this.cookie.set(this.TOKEN_KEY, res.token);
        this.cookie.set(this.EMAIL_KEY, res.user.email);
      })
    );
  }

  logout() {
    this.cookie.delete(this.TOKEN_KEY);
    this.cookie.delete(this.EMAIL_KEY);
    this.router.navigate(['/login']);
  }

  isAuthenticated(): boolean {
    return this.cookie.check(this.TOKEN_KEY);
  }

  getUserEmail(): string | null {
    return this.cookie.get(this.EMAIL_KEY) || null;
  }
}
