import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User, AuthResponse } from '../models/user.model';
import { API_CONFIG } from '../constants/api.constants';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private http = inject(HttpClient);

  login(email: string, password: string): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${API_CONFIG.baseUrl}/auth/login`, {
      email,
      password,
    });
  }

  register(
    email: string,
    password: string,
    firstName: string,
    lastName: string
  ): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${API_CONFIG.baseUrl}/auth/register`, {
      email,
      password,
      firstName,
      lastName,
    });
  }

  logout(): Observable<void> {
    return this.http.post<void>(`${API_CONFIG.baseUrl}/auth/logout`, {});
  }

  getCurrentUser(): Observable<User> {
    return this.http.get<User>(`${API_CONFIG.baseUrl}/auth/me`);
  }

  refreshToken(refreshToken: string): Observable<{ token: string }> {
    return this.http.post<{ token: string }>(
      `${API_CONFIG.baseUrl}/auth/refresh`,
      { refreshToken }
    );
  }

  forgotPassword(email: string): Observable<void> {
    return this.http.post<void>(`${API_CONFIG.baseUrl}/auth/forgot-password`, {
      email,
    });
  }

  resetPassword(token: string, password: string): Observable<void> {
    return this.http.post<void>(`${API_CONFIG.baseUrl}/auth/reset-password`, {
      token,
      password,
    });
  }
}
