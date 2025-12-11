import { Component } from '@angular/core';
import { AuthService } from './services/auth.service';
import { Router } from '@angular/router';
import { jwtDecode } from 'jwt-decode';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'cybersecurity-project';
  
  adminMenuOpen = false;
  isLoggingOut = false;

  constructor(
    public authService: AuthService,
    private router: Router
  ) {
    (window as any).jwtDecode = jwtDecode;
  }

  logout(): void {

    this.isLoggingOut = true;

    // pequeña animación visual antes de cerrar sesión
    setTimeout(() => {

      // Limpia sesión
      this.authService.logout(() => {

        // apagamos el spinner
        this.isLoggingOut = false;

        // navegamos al login
        this.router.navigate(['/login']);

      });

    }, 600);
  }

  toggleAdminMenu() {
    this.adminMenuOpen = !this.adminMenuOpen;
  }
}
