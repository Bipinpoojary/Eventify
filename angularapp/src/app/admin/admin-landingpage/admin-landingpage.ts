import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-admin-landingpage',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './admin-landingpage.html',
  styleUrls: ['./admin-landingpage.css']
})
export class AdminLandingpage {
  constructor(private router: Router) {}

  navigateToLogin(): void {
    this.router.navigate(['/admin/login']);
  }

  navigateToUser(): void {
    this.router.navigate(['/user']);
  }
}
