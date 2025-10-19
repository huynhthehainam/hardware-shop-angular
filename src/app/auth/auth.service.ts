// auth.service.ts
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly TOKEN_KEY = 'auth_token';

  constructor(private router: Router) { }

  /** ✅ Check if user is logged in */
  isAuthenticated(): boolean {
    return !!localStorage.getItem(this.TOKEN_KEY);
  }

  /** ✅ Save token (login simulation) */
  login(token: string): void {
    localStorage.setItem(this.TOKEN_KEY, token);
  }

  /** ✅ Logout and redirect to login */
  logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    this.router.navigate(['/login']);
  }
}
