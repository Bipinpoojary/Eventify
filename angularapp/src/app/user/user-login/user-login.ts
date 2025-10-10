import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../service/auth.service';
import { UserLoginRequest, User } from '../../model/user.model';

interface SignupData {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
  phone: string;
}

@Component({
  selector: 'app-user-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './user-login.html',
  styleUrls: ['./user-login.css']
})
export class UserLogin {
  loginData: UserLoginRequest = { email: '', password: '' };
  signupData: SignupData = { fullName: '', email: '', password: '', confirmPassword: '', phone: '' };
  loading = false;
  error = '';
  isSignupMode = false;
  rememberMe = false;
  agreeToTerms = false;

  constructor(private router: Router, private authService: AuthService) {}

  setLoginMode() {
    this.isSignupMode = false;
    this.error = '';
  }

  setSignupMode() {
    this.isSignupMode = true;
    this.error = '';
  }

  onLogin() {
    if (!this.loginData.email || !this.loginData.password) {
      this.error = 'Please fill in all fields';
      return;
    }

    this.loading = true;
    this.error = '';

    // For demo purposes, allow login with any email/password
    if (this.loginData.email && this.loginData.password) {
      // Create a mock user for demo
      const mockUser: User = {
        id: 1,
        name: 'Demo User',
        email: this.loginData.email,
        phone: '+1234567890',
        passwordHash: 'hashed_password',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      
      this.authService.setCurrentUser(mockUser);
      this.loading = false;
      this.router.navigate(['/user']);
    } else {
      this.error = 'Invalid email or password';
      this.loading = false;
    }
  }

  onSignup() {
    if (!this.signupData.fullName || !this.signupData.email || !this.signupData.password || !this.signupData.confirmPassword) {
      this.error = 'Please fill in all required fields';
      return;
    }

    if (this.signupData.password !== this.signupData.confirmPassword) {
      this.error = 'Passwords do not match';
      return;
    }

    if (!this.agreeToTerms) {
      this.error = 'Please agree to the Terms & Conditions';
      return;
    }

    this.loading = true;
    this.error = '';

    // Create a new user
    const newUser: User = {
      id: Date.now(), // Simple ID generation
      name: this.signupData.fullName,
      email: this.signupData.email,
      phone: this.signupData.phone || '',
      passwordHash: 'hashed_' + this.signupData.password,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    // For demo purposes, just set the user and navigate
    this.authService.setCurrentUser(newUser);
    this.loading = false;
    this.router.navigate(['/user']);
  }

  navigateToHome() {
    this.router.navigate(['/user']);
  }
}
