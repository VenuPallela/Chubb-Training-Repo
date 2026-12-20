import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Auth } from '../auth';

@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  auth = inject(Auth);
  router = inject(Router);

  errorMessage = signal('');

  login(username: string, password: string) {

    this.errorMessage.set('');

    this.auth.login(username, password).subscribe({

      next: user => {

        if (user.role === 'admin') {
          this.router.navigate(['/admin']);
        }
        else {
          this.router.navigate(['/dashboard']);
        }

      },

      error: err => {

  console.error('Login error:', err);

  console.error('Status:', err.status);

  console.error('Error details:', err.error);

  this.errorMessage.set(
    err.error?.message || 'Login failed'
  );

}

    });

  }

}