import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UsuarioService } from '../../services/usuario.service';
import { Usuario } from '../../models/usuario';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-usuarios',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './usuarios-module.html',
})
export class UsuariosComponent {
  usuarios$!: Observable<Usuario[]>;
  error: string = '';

  constructor(
    private authService: AuthService,
    private router: Router,
    private usuarioService: UsuarioService
  ) {
    // Inicializamos la lista de usuarios
    this.usuarios$ = this.usuarioService.getUsuarios().pipe(
      catchError(err => {
        this.error = 'No se pudieron cargar los usuarios.';
        console.error(err);
        return of([]); // retorna lista vacía para no romper el async pipe
      })
    );
  }

  // ⚠️ Método logout debe ir fuera del constructor
  logout() {
    this.authService.logout(); // borra token y devToken
    this.router.navigate(['/login']); // redirige al login
  }
}
