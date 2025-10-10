import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../service/auth.service';
import { ApiService } from '../../service/api.service';
import { User } from '../../model/user.model';
import { Booking } from '../../model/booking.model';
import { Event } from '../../model/event.model';
import { EventRecommendationsComponent } from '../../components/event-recommendations/event-recommendations';
import { GroupBookingComponent } from '../../components/group-booking/group-booking';
import { EventCalendarComponent } from '../../components/event-calendar/event-calendar';

@Component({
  selector: 'app-user-dashboard',
  imports: [CommonModule, RouterModule, EventRecommendationsComponent, GroupBookingComponent, EventCalendarComponent],
  templateUrl: './user-dashboard.html',
  styleUrl: './user-dashboard.css'
})
export class UserDashboard implements OnInit {
  currentUser: User | null = null;
  userBookings: Booking[] = [];
  upcomingEvents: Event[] = [];
  loading = true;
  error = '';

  constructor(
    private authService: AuthService,
    private apiService: ApiService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.currentUser = this.authService.getCurrentUser();
    if (!this.currentUser) {
      this.router.navigate(['/user/login']);
      return;
    }

    this.loadUserData();
  }

  loadUserData(): void {
    this.loading = true;
    this.error = '';

    // Set a timeout to prevent infinite loading
    const loadingTimeout = setTimeout(() => {
      if (this.loading) {
        console.log('Loading timeout reached, using fallback data');
        this.loadFallbackData();
      }
    }, 3000); // 3 second timeout

    // Load user bookings with fallback data
    if (this.currentUser?.id) {
      this.apiService.getBookingsByUser(this.currentUser.id).subscribe({
        next: (bookings) => {
          clearTimeout(loadingTimeout);
          this.userBookings = bookings;
          this.loading = false;
        },
        error: (error) => {
          clearTimeout(loadingTimeout);
          console.error('Error loading bookings:', error);
          this.loadFallbackData();
        }
      });
    } else {
      clearTimeout(loadingTimeout);
      this.loadFallbackData();
    }

    // Load upcoming events with fallback data
    this.apiService.getUpcomingEvents().subscribe({
      next: (events) => {
        this.upcomingEvents = events.slice(0, 6); // Show only first 6 events
      },
      error: (error) => {
        console.error('Error loading events:', error);
        // Use fallback data for demo
        this.upcomingEvents = this.getMockUpcomingEvents();
      }
    });
  }

  private loadFallbackData(): void {
    this.userBookings = this.getMockBookings();
    this.upcomingEvents = this.getMockUpcomingEvents();
    this.loading = false;
  }

  private getMockBookings(): Booking[] {
    return [
      {
        id: 1,
        user: this.currentUser || { id: 1, name: 'Demo User', email: 'demo@example.com' },
        quantity: 2,
        unitPrice: 750,
        totalAmount: 1500,
        status: 'confirmed',
        createdAt: new Date().toISOString(),
        event: {
          id: 1,
          title: 'Navratri Dandiya Mahotsav 2025',
          startTime: '2025-10-15T19:00:00Z',
          venue: { name: 'Grand Ballroom, Mumbai' }
        }
      },
      {
        id: 2,
        user: this.currentUser || { id: 1, name: 'Demo User', email: 'demo@example.com' },
        quantity: 1,
        unitPrice: 800,
        totalAmount: 800,
        status: 'pending',
        createdAt: new Date().toISOString(),
        event: {
          id: 2,
          title: 'Dandiya Utsav 2025 At Nexus Mall Koramangala',
          startTime: '2025-10-20T20:00:00Z',
          venue: { name: 'Sunburn Arena, Goa' }
        }
      }
    ];
  }

  private getMockUpcomingEvents(): Event[] {
    return [
      {
        id: 1,
        title: 'Navratri Dandiya Mahotsav 2025',
        description: 'Traditional Gujarati dance event',
        startTime: '2025-10-15T19:00:00Z',
        endTime: '2025-10-15T23:00:00Z',
        venue: { name: 'Grand Ballroom, Mumbai' },
        bannerUrl: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop'
      },
      {
        id: 2,
        title: 'Dandiya Utsav 2025 At Nexus Mall Koramangala',
        description: 'EDM and electronic music extravaganza',
        startTime: '2025-10-20T20:00:00Z',
        endTime: '2025-10-21T02:00:00Z',
        venue: { name: 'Sunburn Arena, Goa' },
        bannerUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=300&fit=crop'
      },
      {
        id: 3,
        title: 'DANDIYA GARBA',
        description: 'Stand-up comedy with top comedians',
        startTime: '2025-10-25T19:30:00Z',
        endTime: '2025-10-25T22:00:00Z',
        venue: { name: 'Comedy Club, Delhi' },
        bannerUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop'
      }
    ];
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/user']);
  }

  navigateToEvent(eventId: number): void {
    // Route to booking page with event details
    this.router.navigate(['/user/booking'], {
      queryParams: {
        eventId: eventId,
        eventTitle: this.getEventTitle(eventId)
      }
    });
  }

  navigateToEvents(): void {
    this.router.navigate(['/user/event']);
  }

  private getEventTitle(eventId: number): string {
    // Get event title from mock data
    const event = this.upcomingEvents.find(e => e.id === eventId);
    return event?.title || 'Event';
  }

  navigateToBooking(): void {
    this.router.navigate(['/user/booking']);
  }

  formatDate(dateString: string | undefined): string {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  }

  getBookingStatusClass(status: string | undefined): string {
    switch (status?.toLowerCase()) {
      case 'confirmed':
        return 'status-confirmed';
      case 'pending':
        return 'status-pending';
      case 'cancelled':
        return 'status-cancelled';
      default:
        return 'status-unknown';
    }
  }

  // Helper methods for template calculations
  getConfirmedBookingsCount(): number {
    return this.userBookings.filter(b => b.status === 'confirmed').length;
  }

  getPendingBookingsCount(): number {
    return this.userBookings.filter(b => b.status === 'pending').length;
  }

  getTotalSpent(): number {
    return this.userBookings.reduce((sum, b) => sum + (b.totalAmount || 0), 0);
  }
}
