import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-login.component',
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
})
export class LoginComponent {
  email = '';
  password = '';
  error = '';
  devToken = '';

  constructor(public authService: AuthService, private router: Router) {}

  /** Login normal */
  onSubmit() {
    this.authService.login(this.email, this.password).subscribe({
      next: () => this.router.navigate(['/usuarios']),
      error: (err: any) => {
        this.error = 'Credenciales incorrectas.';
        console.error(err);
      }
    });
  }

  /** Usar dev token */
  usarDevToken() {
    if (this.authService.usarDevToken(this.devToken)) {
      this.router.navigate(['/usuarios']);
    } else {
      this.error = 'Token de desarrollo incorrecto.';
    }
  }
}
