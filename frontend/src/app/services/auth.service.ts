import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../../environments/environment';

interface AuthResponse {
  refreshToken: string;
  token: string;
  usuario: {
    id: string;
    nombre: string;
    email: string;
  };
}

@Injectable({
  providedIn: 'root'
})

export class AuthService {
  private apiUrl = environment.apiUrl + '/auth';

  constructor(private http: HttpClient) { }


  /** Login normal */
  login(email: string, password: string): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/login`, { email, password }).pipe(
      tap(res => {
        this.clearTokens();
        localStorage.setItem('token', res.token);
        localStorage.setItem('refreshToken', res.refreshToken); // ahora TypeScript lo reconoce
        localStorage.setItem('usuario', JSON.stringify(res.usuario));
      })
    );
  }

  /** Registro */
  register(nombre: string, email: string, password: string): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/register`, { nombre, email, password }).pipe(
      tap(res => {
        this.clearTokens();
        localStorage.setItem('token', res.token);
        localStorage.setItem('usuario', JSON.stringify(res.usuario));
      })
    );
  }

  /** Logout: borra todo */
  logout(): void {
    this.clearTokens();
  }

  /** Usar token de desarrollo */
  usarDevToken(token: string): boolean {
    if (token === environment.devToken) {
      this.clearTokens();
      localStorage.setItem('devToken', token);
      return true;
    }
    return false;
  }

  refreshToken(): Observable<{ token: string }> {
    const refreshToken = localStorage.getItem('refreshToken');
    if (!refreshToken) throw new Error('No hay refresh token');

    return this.http.post<{ token: string }>(`${this.apiUrl}/refresh-token`, { refreshToken }).pipe(
      tap(res => {
        localStorage.setItem('token', res.token); // actualiza solo el access token
      })
    );
  }

  /** Obtiene token normal*/
  getToken(): string | null {
    return localStorage.getItem('token');
  }

  /** Dev token */
  getDevToken(): string | null {
    return localStorage.getItem('devToken');
  }

  /** ¿Está logeado con token válido? */
  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  /** ¿Modo dev? */
  isDevMode(): boolean {
    return this.getDevToken() === environment.devToken;
  }

  /** Usuario logeado */
  getUsuario(): { id: string; nombre: string; email: string } | null {
    const user = localStorage.getItem('usuario');
    return user ? JSON.parse(user) : null;
  }

  /** Limpiar todos los tokens */
  private clearTokens() {
    localStorage.removeItem('token');
    localStorage.removeItem('usuario');
    localStorage.removeItem('refreshToken');
  }
}

