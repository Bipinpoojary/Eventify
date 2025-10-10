import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-login.html',
  styleUrls: ['./admin-login.css']
})
export class AdminLoginComponent {
  now = new Date();
  show = false;
  loading = false;
  error = '';

  // decorative dots
  dots = new Array(12).fill(0);

  model = {
    adminId: '',
    password: '',
    remember: true
  };

  constructor(private router: Router) {}

  submit(form?: NgForm) {
    this.error = '';
    if (!form?.valid) return;

    this.loading = true;

    // Demo logic — accept only if both present
    setTimeout(() => {
      this.loading = false;

      // Demo logic — accept only if both present
      if (this.model.adminId?.trim() && this.model.password?.length >= 6) {
        console.log('Login OK', this.model);
        // Navigate to admin dashboard after login
        this.router.navigate(['/admin/dashboard']);
      } else {
        this.error = 'Invalid Admin ID or password';
      }
    }, 800);
  }

  forgot() {
    // Hook your forgot flow here
    alert('Forgot password: implement your recovery flow or route.');
  }

  goBack() {
    this.router.navigate(['/user']);
  }

  navigateToHome() {
    this.router.navigate(['/user']);
  }
}