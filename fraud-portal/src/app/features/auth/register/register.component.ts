import { Component } from '@angular/core';
import { AuthService } from '../../../core/services/auth.service';
import { RegisterRequest } from '../../../shared/models/auth.model';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html'
})
export class RegisterComponent {

  form: RegisterRequest = {
    username: '',
    password: '',
    email: ''
  };

  message = '';

  constructor(private authService: AuthService) {}

  onSubmit() {
    this.authService.register(this.form).subscribe({
      next: (res) => this.message = res.message,
      error: () => this.message = 'Registration failed'
    });
  }
}
