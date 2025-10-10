import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../service/api.service';
import { LocationService } from '../../service/location.service';
import { Event as EventModel } from '../../model/event.model';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-category-concert',
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './category-concert.html',
  styleUrls: ['./category-concert.css']
})
export class CategoryConcert implements OnInit, OnDestroy {
  events: EventModel[] = [];
  filteredEvents: EventModel[] = [];
  loading = true;
  error = '';
  selectedLocation = 'Delhi';
  searchQuery = '';
  sortBy = 'date';
  priceRange = { min: 0, max: 10000 };
  dateRange = { start: '', end: '' };
  showFilters = false;
  
  private subscriptions: Subscription[] = [];

  constructor(
    private apiService: ApiService,
    private locationService: LocationService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Subscribe to location changes
    this.subscriptions.push(
      this.locationService.selectedLocation$.subscribe(location => {
        this.selectedLocation = location;
        this.loadEvents();
      })
    );

    this.loadEvents();
  }

  ngOnDestroy(): void {
    this.subscriptions.forEach(sub => sub.unsubscribe());
  }

  loadEvents(): void {
    this.loading = true;
    this.error = '';

    // Load all events and filter by Concert category
    this.apiService.getAllEvents().subscribe({
      next: (events) => {
        // Filter events by Concert category
        this.events = events.filter(event => event.category === 'Concert');
        this.filteredEvents = this.events;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading concert events:', error);
        // Fallback to mock data
        this.loadMockEvents();
      }
    });
  }

  private loadMockEvents(): void {
    // Mock concert events based on location
    const mockEvents = this.getMockConcertEvents();
    this.events = mockEvents;
    this.filteredEvents = mockEvents;
    this.loading = false;
  }

  private getMockConcertEvents(): EventModel[] {
    const baseEvents = [
      {
        id: 101,
        title: 'Rock Concert 2025',
        description: 'Amazing rock music performance with top artists',
        startTime: '2025-10-15T19:00:00Z',
        endTime: '2025-10-15T23:00:00Z',
        venue: { 
          name: this.getVenueName('Concert Hall'),
          city: this.selectedLocation,
          addressLine1: this.getVenueAddress(),
          location: { lat: 28.6139, lng: 77.2090 }
        },
        status: 'published',
        image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400&h=300&fit=crop&q=80',
        pricing: { basePrice: 1500, currency: 'INR' },
        capacity: 2000,
        soldTickets: 1200,
        availableTickets: 800,
        organizer: { 
          id: 1,
          name: 'Concert Events Co', 
          email: 'contact@concertevents.com',
          verified: true
        },
        eventType: { name: 'Concert', color: '#FF6B6B' },
        views: 2500,
        likes: 180,
        shares: 45
      },
      {
        id: 102,
        title: 'Jazz Night Special',
        description: 'Intimate jazz performance in a cozy setting',
        startTime: '2025-10-20T20:00:00Z',
        endTime: '2025-10-20T23:30:00Z',
        venue: { 
          name: this.getVenueName('Jazz Club'),
          city: this.selectedLocation,
          addressLine1: this.getVenueAddress(),
          location: { lat: 28.6139, lng: 77.2090 }
        },
        status: 'published',
        image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=300&fit=crop&q=80',
        pricing: { basePrice: 800, currency: 'INR' },
        capacity: 300,
        soldTickets: 200,
        availableTickets: 100,
        organizer: { 
          id: 2,
          name: 'Jazz Events', 
          email: 'info@jazzevents.com',
          verified: true
        },
        eventType: { name: 'Concert', color: '#FF6B6B' },
        views: 1200,
        likes: 95,
        shares: 25
      },
      {
        id: 103,
        title: 'Classical Music Evening',
        description: 'Traditional classical music performance',
        startTime: '2025-10-25T18:30:00Z',
        endTime: '2025-10-25T21:00:00Z',
        venue: { 
          name: this.getVenueName('Classical Hall'),
          city: this.selectedLocation,
          addressLine1: this.getVenueAddress(),
          location: { lat: 28.6139, lng: 77.2090 }
        },
        status: 'published',
        image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop&q=80',
        pricing: { basePrice: 1200, currency: 'INR' },
        capacity: 500,
        soldTickets: 350,
        availableTickets: 150,
        organizer: { 
          id: 3,
          name: 'Classical Events', 
          email: 'contact@classicalevents.com',
          verified: true
        },
        eventType: { name: 'Concert', color: '#FF6B6B' },
        views: 1800,
        likes: 120,
        shares: 30
      }
    ];

    return baseEvents;
  }

  private getVenueName(type: string): string {
    const venueMap: { [key: string]: string } = {
      'Delhi': `${type} Delhi`,
      'Mumbai': `${type} Mumbai`,
      'Bangalore': `${type} Bangalore`
    };
    return venueMap[this.selectedLocation] || `${type} ${this.selectedLocation}`;
  }

  private getVenueAddress(): string {
    const addressMap: { [key: string]: string } = {
      'Delhi': 'Connaught Place, New Delhi',
      'Mumbai': 'Bandra Kurla Complex, Mumbai',
      'Bangalore': 'Koramangala, Bangalore'
    };
    return addressMap[this.selectedLocation] || `${this.selectedLocation} City Center`;
  }

  searchEvents(): void {
    if (!this.searchQuery.trim()) {
      this.filteredEvents = this.events;
      return;
    }

    this.filteredEvents = this.events.filter(event =>
      event.title.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
      (event.description && event.description.toLowerCase().includes(this.searchQuery.toLowerCase())) ||
      (event.venue && event.venue.name && event.venue.name.toLowerCase().includes(this.searchQuery.toLowerCase()))
    );
  }

  sortEvents(): void {
    switch (this.sortBy) {
      case 'date':
        this.filteredEvents.sort((a, b) => {
          const dateA = a.startTime ? new Date(a.startTime).getTime() : 0;
          const dateB = b.startTime ? new Date(b.startTime).getTime() : 0;
          return dateA - dateB;
        });
        break;
      case 'price':
        this.filteredEvents.sort((a, b) => {
          const priceA = 500; // Default price
          const priceB = 500; // Default price
          return priceA - priceB;
        });
        break;
      case 'popularity':
        this.filteredEvents.sort((a, b) => 0); // No sorting by views
        break;
    }
  }

  filterByPrice(): void {
    this.filteredEvents = this.events.filter(event =>
      true // Always show events (no price filtering)
    );
  }

  clearFilters(): void {
    this.searchQuery = '';
    this.priceRange = { min: 0, max: 10000 };
    this.dateRange = { start: '', end: '' };
    this.sortBy = 'date';
    this.filteredEvents = this.events;
  }

  bookEvent(event: EventModel): void {
    this.router.navigate(['/user/booking'], { 
      queryParams: { eventId: event.id, eventTitle: event.title }
    });
  }

  goBack(): void {
    this.router.navigate(['/user']);
  }

  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }

  formatTime(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  }
}
