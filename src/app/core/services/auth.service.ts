import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, throwError } from 'rxjs';
import { catchError, map, tap } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
import { StorageService } from './storage.service';
import { 
  User, 
  LoginRequest, 
  RegisterRequest, 
  AuthResponse 
} from '../../models/user';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = environment.apiUrl;
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor(
    private http: HttpClient,
    private storage: StorageService
  ) {
    this.loadUserFromStorage();
  }

  private async loadUserFromStorage() {
    const token = await this.storage.getToken();
    const user = await this.storage.getUser();
    if (token && user) {
      this.currentUserSubject.next(user);
    }
  }

  get currentUserValue(): User | null {
    return this.currentUserSubject.value;
  }

  get isAuthenticated(): boolean {
    return !!this.currentUserSubject.value;
  }

  login(credentials: LoginRequest): Observable<AuthResponse> {
  return new Observable<AuthResponse>((observer) => {
    
    setTimeout(() => {
      
      if (credentials.email === 'test@test.com' && credentials.password === '123456') {
        const user: User = {
          id: 1,
          email: credentials.email,
          name: 'Usuario',
          lastName: 'Test',
          phone: '1234567890'
        };
        
        const response: AuthResponse = {
          user,
          token: 'fake-jwt-token-12345',
          message: 'Login exitoso'
        };

        this.storage.setToken(response.token);
        this.storage.setUser(response.user);
        this.currentUserSubject.next(response.user);

        
        observer.next(response);
        observer.complete();
      } else {
        observer.error({
          error: {
            message: 'Credenciales inválidas. Usa: test@test.com / 123456'
          }
        });
      }
    }, 1000);
  });
}

register(data: RegisterRequest): Observable<AuthResponse> {
  return new Observable<AuthResponse>((observer) => {
    setTimeout(() => {
      const user: User = {
        id: 2,
        email: data.email,
        name: data.name,
        lastName: data.lastName,
        phone: data.phone
      };
      
      const response: AuthResponse = {
        user,
        token: 'fake-jwt-token-67890',
        message: 'Registro exitoso'
      };
      
      observer.next(response);
      observer.complete();
    }, 1000);
  });
}

  async logout(): Promise<void> {
    await this.storage.removeToken();
    await this.storage.removeUser();
    this.currentUserSubject.next(null);
  }

  updateProfile(userData: Partial<User>): Observable<User> {
    return this.http.put<User>(`${this.apiUrl}/user/profile`, userData)
      .pipe(
        tap(user => {
          this.storage.setUser(user);
          this.currentUserSubject.next(user);
        })
      );
  }
}