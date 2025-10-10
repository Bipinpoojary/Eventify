import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { User, UserLoginRequest } from '../model/user.model';
import { ApiService } from './api.service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor(private apiService: ApiService) {
    // Check if user is logged in on service initialization
    this.loadUserFromStorage();
  }

  // Login user
  login(loginRequest: UserLoginRequest): Observable<User> {
    return new Observable(observer => {
      this.apiService.getUserByEmail(loginRequest.email).subscribe({
        next: (user) => {
          // In a real app, you would verify the password hash here
          // For now, we'll just check if the user exists
          if (user && user.passwordHash) {
            this.setCurrentUser(user);
            observer.next(user);
            observer.complete();
          } else {
            observer.error('Invalid credentials');
          }
        },
        error: (error) => {
          observer.error('Login failed');
        }
      });
    });
  }


  // Logout user
  logout(): void {
    this.currentUserSubject.next(null);
    localStorage.removeItem('currentUser');
  }

  // Get current user
  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  // Check if user is logged in
  isLoggedIn(): boolean {
    return this.currentUserSubject.value !== null;
  }

  // Set current user and save to localStorage
  setCurrentUser(user: User): void {
    this.currentUserSubject.next(user);
    localStorage.setItem('currentUser', JSON.stringify(user));
  }

  // Load user from localStorage
  private loadUserFromStorage(): void {
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      try {
        const user = JSON.parse(storedUser);
        this.currentUserSubject.next(user);
      } catch (error) {
        console.error('Error parsing stored user data:', error);
        localStorage.removeItem('currentUser');
      }
    }
  }

  // Update user profile
  updateProfile(userId: number, userData: Partial<User>): Observable<User> {
    return new Observable(observer => {
      this.apiService.updateUser(userId, userData as User).subscribe({
        next: (updatedUser) => {
          this.setCurrentUser(updatedUser);
          observer.next(updatedUser);
          observer.complete();
        },
        error: (error) => {
          observer.error('Profile update failed');
        }
      });
    });
  }
}
