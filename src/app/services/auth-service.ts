import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { AuthResponse, LoginRequest, RegisterRequest } from '../models/auth-response';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);
  // Como são composes separados, usamos localhost:8080
  private readonly API_URL = 'http://localhost:8080/auth';

  login(dados: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.API_URL}/login`, dados).pipe(
      tap(res => {
        // Salva o token no LocalStorage para usar nas próximas requisições
        if (res.token) {
          localStorage.setItem('auth_token', res.token);
        }
      })
    );
  }

  register(dados: RegisterRequest): Observable<any> {
    return this.http.post<any>(`${this.API_URL}/register`, dados);
  }
  

  logout() {
    localStorage.removeItem('auth_token');
  }

  estaAutenticado(): boolean {
    return !!localStorage.getItem('auth_token');
  }
}