import { Injectable, inject, signal, computed } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { tap, switchMap, catchError, throwError } from 'rxjs';

interface LoginResponse {
  accessToken: string;
}

interface UserProfile {
  username: string;
  firstName: string;
  role: string;
}

@Injectable({
  providedIn: 'root'
})
export class Auth {

  http = inject(HttpClient);

  token = signal(localStorage.getItem('accessToken') ?? '');

  role = signal(localStorage.getItem('role') ?? '');

  isLoggedIn = computed(() => this.token() !== '');

  login(username: string, password: string) {

    this.role.set('');
localStorage.removeItem('role');

    return this.http.post<LoginResponse>(
      'https://dummyjson.com/auth/login',
      { username, password }
    ).pipe(

      tap(response => {
        localStorage.setItem('accessToken', response.accessToken);
        this.token.set(response.accessToken);
      }),

      switchMap(response => {

        const headers = new HttpHeaders({
          Authorization: `Bearer ${response.accessToken}`
        });

        return this.http.get<UserProfile>(
          'https://dummyjson.com/auth/me',
          { headers }
        );

      }),

      tap(user => {
  const userRole = (user.role || 'user').toLowerCase();

  this.role.set(userRole);
  localStorage.setItem('role', userRole);

  console.log('Logged-in user role:', userRole);
}),

      catchError(error => {
        this.logout();
        return throwError(() => error);
      })

    );
  }

  logout() {

    localStorage.removeItem('accessToken');
    localStorage.removeItem('role');

    this.token.set('');
    this.role.set('');

  }
}