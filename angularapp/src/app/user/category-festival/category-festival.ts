import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../service/api.service';
import { LocationService } from '../../service/location.service';
import { Event as EventModel } from '../../model/event.model';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-category-festival',
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './category-festival.html',
  styleUrls: ['./category-festival.css']
})
export class CategoryFestival implements OnInit, OnDestroy {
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

    // Load all events and filter by Festival category
    this.apiService.getAllEvents().subscribe({
      next: (events) => {
        // Filter events by Festival category
        this.events = events.filter(event => event.category === 'Festival');
        this.filteredEvents = this.events;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading festival events:', error);
        // Fallback to mock data
        this.loadMockEvents();
      }
    });
  }

  private loadMockEvents(): void {
    // Mock festival events based on location
    const mockEvents = this.getMockFestivalEvents();
    this.events = mockEvents;
    this.filteredEvents = mockEvents;
    this.loading = false;
  }

  private getMockFestivalEvents(): EventModel[] {
    const baseEvents = [
      {
        id: 201,
        title: 'Cultural Festival 2025',
        description: 'Amazing cultural festival with traditional performances and food',
        startTime: '2025-10-18T10:00:00Z',
        endTime: '2025-10-20T22:00:00Z',
        venue: { 
          name: this.getVenueName('Festival Grounds'),
          city: this.selectedLocation,
          addressLine1: this.getVenueAddress(),
          location: { lat: 28.6139, lng: 77.2090 }
        },
        status: 'published',
        image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop&q=80',
        pricing: { basePrice: 500, currency: 'INR' },
        capacity: 5000,
        soldTickets: 3200,
        availableTickets: 1800,
        organizer: { 
          id: 1,
          name: 'Festival Events Co', 
          email: 'contact@festivalevents.com',
          verified: true
        },
        eventType: { name: 'Festival', color: '#96CEB4' },
        views: 4500,
        likes: 320,
        shares: 85
      },
      {
        id: 202,
        title: 'Food Festival Extravaganza',
        description: 'Culinary delights from around the world',
        startTime: '2025-10-22T12:00:00Z',
        endTime: '2025-10-24T23:00:00Z',
        venue: { 
          name: this.getVenueName('Food Court'),
          city: this.selectedLocation,
          addressLine1: this.getVenueAddress(),
          location: { lat: 28.6139, lng: 77.2090 }
        },
        status: 'published',
        image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=300&fit=crop&q=80',
        pricing: { basePrice: 300, currency: 'INR' },
        capacity: 2000,
        soldTickets: 1500,
        availableTickets: 500,
        organizer: { 
          id: 2,
          name: 'Food Festival Co', 
          email: 'info@foodfestival.com',
          verified: true
        },
        eventType: { name: 'Festival', color: '#96CEB4' },
        views: 2800,
        likes: 180,
        shares: 45
      },
      {
        id: 203,
        title: 'Art & Craft Festival',
        description: 'Traditional and contemporary art showcase',
        startTime: '2025-10-28T09:00:00Z',
        endTime: '2025-10-30T18:00:00Z',
        venue: { 
          name: this.getVenueName('Art Gallery'),
          city: this.selectedLocation,
          addressLine1: this.getVenueAddress(),
          location: { lat: 28.6139, lng: 77.2090 }
        },
        status: 'published',
        image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400&h=300&fit=crop&q=80',
        pricing: { basePrice: 200, currency: 'INR' },
        capacity: 1000,
        soldTickets: 600,
        availableTickets: 400,
        organizer: { 
          id: 3,
          name: 'Art Festival Co', 
          email: 'contact@artfestival.com',
          verified: true
        },
        eventType: { name: 'Festival', color: '#96CEB4' },
        views: 1500,
        likes: 95,
        shares: 25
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
      'Delhi': 'India Gate, New Delhi',
      'Mumbai': 'Gateway of India, Mumbai',
      'Bangalore': 'Cubbon Park, Bangalore'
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
