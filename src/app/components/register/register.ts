import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth-service';
import { RegisterRequest } from '../../models/auth-response';

@Component({
  selector: 'app-register',
  imports: [FormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register {
  private authService = inject(AuthService);
  private router = inject(Router);

  // Objeto limpo seguindo o DTO do Java
  registerData: RegisterRequest = {
    name: '',
    email: '',
    password: ''
  };

  confirmPassword: string = '';

  // Função para verificar se as senhas são iguais
  passwordsMatch(): boolean {
    return this.registerData.password === this.confirmPassword && this.confirmPassword !== '';
  }

  onRegister() {
    if (!this.passwordsMatch()) {
      alert('As senhas não coincidem!');
      return;
    }

  this.authService.register(this.registerData).subscribe({
    next: (res: any) => { // Adicione o : any aqui
      console.log(res);
      this.router.navigate(['/']);
    },
    error: (err: any) => { // Adicione o : any aqui
      console.error('Erro!', err);
    }
  });
}
}
