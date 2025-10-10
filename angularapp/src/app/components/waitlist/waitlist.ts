import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../service/api.service';
import { AuthService } from '../../service/auth.service';

interface WaitlistEntry {
  id: number;
  eventId: number;
  userId: number;
  email: string;
  phone: string;
  position: number;
  joinedAt: Date;
  notified: boolean;
  status: 'active' | 'cancelled' | 'converted';
}

@Component({
  selector: 'app-waitlist',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './waitlist.html',
  styleUrls: ['./waitlist.css']
})
export class WaitlistComponent implements OnInit {
  @Input() eventId!: number;
  @Input() eventTitle: string = 'Event';
  
  isOnWaitlist = false;
  waitlistPosition = 0;
  totalWaitlist = 0;
  userEmail = '';
  userPhone = '';
  loading = false;
  success = false;
  error = '';

  constructor(
    private apiService: ApiService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadUserInfo();
    this.checkWaitlistStatus();
  }

  private loadUserInfo(): void {
    const currentUser = this.authService.getCurrentUser();
    if (currentUser) {
      this.userEmail = currentUser.email;
      this.userPhone = currentUser.phone || '';
    }
  }

  private checkWaitlistStatus(): void {
    // In a real app, this would check if user is already on waitlist
    this.loading = true;
    
    // Simulate API call
    setTimeout(() => {
      this.isOnWaitlist = false; // This would come from API
      this.waitlistPosition = 0;
      this.totalWaitlist = 0;
      this.loading = false;
    }, 1000);
  }

  joinWaitlist(): void {
    if (!this.userEmail.trim()) {
      this.error = 'Please enter your email address';
      return;
    }

    this.loading = true;
    this.error = '';

    // Simulate API call to join waitlist
    setTimeout(() => {
      this.isOnWaitlist = true;
      this.waitlistPosition = Math.floor(Math.random() * 50) + 1;
      this.totalWaitlist = this.waitlistPosition + Math.floor(Math.random() * 20);
      this.loading = false;
      this.success = true;
      
      // Hide success message after 3 seconds
      setTimeout(() => {
        this.success = false;
      }, 3000);
    }, 1500);
  }

  leaveWaitlist(): void {
    this.loading = true;
    
    // Simulate API call to leave waitlist
    setTimeout(() => {
      this.isOnWaitlist = false;
      this.waitlistPosition = 0;
      this.totalWaitlist = 0;
      this.loading = false;
    }, 1000);
  }

  getPositionText(): string {
    if (this.waitlistPosition === 1) {
      return 'You\'re next in line!';
    } else if (this.waitlistPosition <= 5) {
      return 'You\'re in the top 5!';
    } else if (this.waitlistPosition <= 10) {
      return 'You\'re in the top 10!';
    } else {
      return `You're #${this.waitlistPosition} in line`;
    }
  }

  getPositionColor(): string {
    if (this.waitlistPosition === 1) return '#4ade80';
    if (this.waitlistPosition <= 5) return '#fbbf24';
    if (this.waitlistPosition <= 10) return '#f97316';
    return '#ef4444';
  }

  getEstimatedWaitTime(): string {
    if (this.waitlistPosition <= 5) return '1-2 hours';
    if (this.waitlistPosition <= 15) return '2-4 hours';
    if (this.waitlistPosition <= 30) return '4-8 hours';
    return '8+ hours';
  }
}
