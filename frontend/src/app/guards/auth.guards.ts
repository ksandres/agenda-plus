import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  constructor(private auth: AuthService, private router: Router) {}

  canActivate(): boolean {
    // Token normal
    if (this.auth.isLoggedIn()) {
      return true;
    }

    // Modo desarrollo
    if (this.auth.isDevMode()) {
      return true;
    }

    // Si no hay token válido, redirige a login
    this.router.navigate(['/login']);
    return false;
  }
}
