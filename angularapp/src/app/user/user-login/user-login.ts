import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './user-login.html',
  styleUrls: ['./user-login.css']
})
export class UserLogin {
  loginData = { email: '', password: '' };

  constructor(private router: Router) {}

  onLogin() {
    console.log('Login:', this.loginData);
    // Add your login logic here
    // For now, redirect to user landing page
    this.router.navigate(['/user']);
  }

  navigateToSignup() {
    this.router.navigate(['/user/signup']);
  }

  navigateToHome() {
    this.router.navigate(['/user']);
  }
}
