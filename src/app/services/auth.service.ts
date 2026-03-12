import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';

interface LoginResp { access_token: string; token_type: string; role: string; username: string; }

@Injectable({ providedIn: 'root' })
export class AuthService {
  private api = 'http://localhost:8000';
  private user$ = new BehaviorSubject<{ role?: string; username?: string } | null>(null);

  constructor(private http: HttpClient) {
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('role');
    const username = localStorage.getItem('username');
    if (token) this.user$.next({ role: role || undefined, username: username || undefined });
  }

  login(username: string, password: string) {
    return this.http.post<LoginResp>(`${this.api}/auth/login`, { username, password })
      .pipe(tap(r => {
        localStorage.setItem('token', r.access_token);
        localStorage.setItem('role', r.role);
        localStorage.setItem('username', r.username);
        this.user$.next({ role: r.role, username: r.username });
      }));
  }

  register(username: string, email: string, password: string) {
    return this.http.post(`${this.api}/auth/register`, { username, email, password });
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    localStorage.removeItem('username');
    this.user$.next(null);
  }

  getToken(): string | null { return localStorage.getItem('token'); }
  getRole(): string | null { return localStorage.getItem('role'); }
  currentUser() { return this.user$.asObservable(); }
  isOwner() { return this.getRole() === 'owner'; }
}
