import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HeaderComponent } from '../../components/header/header.component';
import { ApiService } from '../../service/api.service';
import { Event as EventModel } from '../../model/event.model';

@Component({
  selector: 'app-event',
  standalone: true,
  imports: [CommonModule, FormsModule, HeaderComponent],
  templateUrl: './event.html',
  styleUrls: ['./event.css']
})
export class EventComponent implements OnInit {
  searchQuery: string = '';
  activeTimeFilter: string = 'all';
  filteredEvents: EventModel[] = [];
  events: EventModel[] = [];
  loading = true;
  error: string | null = null;

  constructor(private router: Router, private apiService: ApiService, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.loadEvents();
  }

  loadEvents(): void {
    this.loading = true;
    this.error = null;
    
    this.apiService.getAllEvents().subscribe({
      next: (events) => {
        this.events = events.map(event => ({
          ...event,
          bannerImage: this.getEventImage(event)
        }));
        this.filteredEvents = [...this.events];
        this.loading = false;
        this.cdr.detectChanges();
        console.log('Loaded events from database:', this.events.length);
      },
      error: (error) => {
        console.error('Error loading events:', error);
        this.error = 'Failed to load events. Please try again.';
        this.loading = false;
        this.events = [];
        this.filteredEvents = [];
        this.cdr.detectChanges();
      }
    });
  }

  getEventImage(event: EventModel): string {
    // If event already has a banner URL, use it
    if (event.bannerUrl) {
      return event.bannerUrl;
    }
    
    // Generate image based on event category and title
    const categoryImages: { [key: string]: string } = {
      'Cultural': 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop&q=80',
      'Festival': 'https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=400&h=300&fit=crop&q=80',
      'Electronic': 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=300&fit=crop&q=80',
      'Traditional': 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop&q=80',
      'Modern': 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400&h=300&fit=crop&q=80'
    };
    
    // Use category-based image or default
    return categoryImages[event.category || ''] || 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop&q=80';
  }

  navigateToHome(): void {
    this.router.navigate(['/user']);
  }

  shareEvent(): void {
    if (navigator.share) {
      navigator.share({
        title: 'Events in Bengaluru',
        text: 'Explore the vibrant nightlife of Bengaluru with our curated selection of the city\'s best club events.',
        url: window.location.href
      });
    } else {
      // Fallback for browsers that don't support Web Share API
      navigator.clipboard.writeText(window.location.href).then(() => {
        alert('Event link copied to clipboard!');
      });
    }
  }

  onSearchChange(): void {
    this.applyFilters();
  }

  setTimeFilter(filter: string): void {
    this.activeTimeFilter = filter;
    this.applyFilters();
  }


  private applyFilters(): void {
    let filtered = [...this.events];

    // Apply search filter
    if (this.searchQuery.trim()) {
      const query = this.searchQuery.toLowerCase();
      filtered = filtered.filter(event => 
        event.title?.toLowerCase().includes(query) ||
        event.venue?.name?.toLowerCase().includes(query) ||
        event.venue?.city?.toLowerCase().includes(query) ||
        event.category?.toLowerCase().includes(query) ||
        event.description?.toLowerCase().includes(query)
      );
    }

    // Apply time filter
    if (this.activeTimeFilter !== 'all') {
      filtered = filtered.filter(event => {
        switch (this.activeTimeFilter) {
          case 'today':
            return this.isToday(event.startTime || '');
          case 'tomorrow':
            return this.isTomorrow(event.startTime || '');
          case 'weekend':
            return this.isWeekend(event.startTime || '');
          default:
            return true;
        }
      });
    }

    this.filteredEvents = filtered;
  }

  private isToday(dateTime: string): boolean {
    if (!dateTime) return false;
    const today = new Date();
    const eventDate = new Date(dateTime);
    return eventDate.toDateString() === today.toDateString();
  }

  private isTomorrow(dateTime: string): boolean {
    if (!dateTime) return false;
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const eventDate = new Date(dateTime);
    return eventDate.toDateString() === tomorrow.toDateString();
  }

  private isWeekend(dateTime: string): boolean {
    if (!dateTime) return false;
    const eventDate = new Date(dateTime);
    const dayOfWeek = eventDate.getDay();
    return dayOfWeek === 0 || dayOfWeek === 6; // Sunday or Saturday
  }

  bookEvent(event: EventModel): void {
    this.router.navigate(['/user/booking'], {
      queryParams: {
        eventId: event.id,
        eventTitle: event.title
      }
    });
  }

  // Helper methods for template
  formatEventDateTime(dateTime: string | undefined): string {
    if (!dateTime) return 'TBD';
    
    try {
      const date = new Date(dateTime);
      if (isNaN(date.getTime())) return 'TBD';
      
      return date.toLocaleDateString('en-IN', {
        weekday: 'short',
        day: '2-digit',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      });
    } catch (error) {
      return 'TBD';
    }
  }

  getEventPrice(event: EventModel): string {
    // Mock pricing for now - in real app, this would come from event data
    const basePrice = 299;
    return `₹ ${basePrice} Onwards`;
  }

  getEventDiscount(event: EventModel): string | null {
    // Mock discount logic - in real app, this would come from event data
    const discounts = ['₹200 OFF*', '10% OFF*', '15% OFF*', '20% OFF*'];
    return discounts[Math.floor(Math.random() * discounts.length)];
  }

  isEventFillingFast(event: EventModel): boolean {
    // Mock logic - in real app, this would be based on ticket availability
    return Math.random() > 0.7;
  }

  getEventStatusText(status: string | undefined): string {
    if (!status) return 'TBD';
    return status.charAt(0).toUpperCase() + status.slice(1);
  }
}