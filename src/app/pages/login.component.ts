import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="login">
      <h2>Login</h2>
      <form (ngSubmit)="submit()">
        <label>Username
          <input name="username" [(ngModel)]="form.username" />
        </label>
        <label>Password
          <input name="password" type="password" [(ngModel)]="form.password" />
        </label>
        <div *ngIf="error" class="error">{{ error }}</div>
        <button type="submit">Login</button>
      </form>
    </div>
  `
})
export class LoginComponent {
  form = { username: '', password: '' };
  error: string | null = null;

  constructor(private auth: AuthService, private router: Router) {}

  submit() {
    this.error = null;
    this.auth.login(this.form.username, this.form.password).subscribe({
      next: (r: any) => {
        if (r?.role === 'owner') this.router.navigate(['/owner']);
        else this.router.navigate(['/']);
      },
      error: err => this.error = err.error?.detail || 'Login failed'
    });
  }
}
