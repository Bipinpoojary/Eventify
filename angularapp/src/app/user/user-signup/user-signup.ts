import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user-signup',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './user-signup.html',
  styleUrls: ['./user-signup.css']
})
export class UserSignup {
  signupData = { 
    name: '', 
    email: '', 
    password: ''
  };

  constructor(private router: Router) {}

  onSignup() {
    console.log('Signup:', this.signupData);
    // Add your signup logic here
    // For now, redirect to user landing page
    this.router.navigate(['/user']);
  }

  navigateToLogin() {
    this.router.navigate(['/user/login']);
  }

  navigateToHome() {
    this.router.navigate(['/user']);
  }
}