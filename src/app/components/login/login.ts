import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth-service';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  private authService = inject(AuthService);
  private router = inject(Router);

  loginData = { email: '', password: '' };

  onSubmit() {
    this.authService.login(this.loginData).subscribe({
      next: (res) => {
        console.log(res);
        this.router.navigate(['/']); // Redireciona após o login
      },
      error: (err) => {
        console.error('Erro no login:', err);
        alert('Usuário ou senha inválidos!');
      }
    });
  }
}
