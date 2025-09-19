import { Component } from '@angular/core';

@Component({
  selector: 'app-admin-login',
  imports: [],
  templateUrl: './admin-login.html',
  styleUrl: './admin-login.css'
})
export class AdminLogin {

};
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';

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

  submit(form?: NgForm) {
    this.error = '';
    if (!form?.valid) return;

    this.loading = true;

    // TODO: replace with your AuthService
    setTimeout(() => {
      this.loading = false;

      // Demo logic — accept only if both present
      if (this.model.adminId?.trim() && this.model.password?.length >= 6) {
        console.log('Login OK', this.model);
        // navigate to /admin after login
        // this.router.navigateByUrl('/admin');
        alert('Signed in! (hook this to your AuthService + router)');
      } else {
        this.error = 'Invalid Admin ID or password';
      }
    }, 800);
  }

  forgot() {
    // Hook your forgot flow here
    alert('Forgot password: implement your recovery flow or route.');
  }
}
