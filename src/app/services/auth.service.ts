import { Injectable } from '@angular/core';

const TOKEN_KEY = 'preproute_token';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  setToken(token: string) {
    localStorage.setItem(TOKEN_KEY, token);
  }

  getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  clearToken() {
    localStorage.removeItem(TOKEN_KEY);
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }
}
