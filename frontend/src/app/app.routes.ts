import { Routes } from '@angular/router';
import { UsuariosComponent } from './features/usuarios/usuarios-module';
import { LoginComponent } from './features/auth/login.component/login.component';
import { AuthGuard } from './guards/auth.guards';

export const routes: Routes = [
    {path: '', redirectTo: 'login', pathMatch: 'full'},
    {path: 'usuarios', component: UsuariosComponent, canActivate: [AuthGuard]},
    {path: 'login', component: LoginComponent},
    {path: '**', redirectTo: 'login', pathMatch: 'full'}
];