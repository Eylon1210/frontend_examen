import {Component, inject} from '@angular/core';
import {Router, RouterLink} from '@angular/router';

import {MatToolbar} from '@angular/material/toolbar';
import {MatIconButton} from '@angular/material/button';
import {MatIcon} from '@angular/material/icon';


@Component({
  selector: 'app-navbar',
  imports: [
    MatToolbar,
    MatIconButton,
    MatIcon,
    RouterLink
  ],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {

  router: Router = inject(Router);


  haySesion(): boolean {
    return localStorage.getItem('token') != null;
  }


  esAdministrador(): boolean {
    return localStorage.getItem('rol') === 'ROLE_ADMINISTRADOR';
  }


  esGerente(): boolean {
    return localStorage.getItem('rol') === 'ROLE_GERENTE';
  }


  username(): string {
    return localStorage.getItem('username') ?? '';
  }


  rol(): string {
    return (localStorage.getItem('rol') ?? '').replace('ROLE_', '');
  }


  cerrarSesion(): void {
    localStorage.clear();
    this.router.navigate(['/login']);
  }

}
