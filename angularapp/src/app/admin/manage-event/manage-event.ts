import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../service/api.service';
import { Event } from '../../model/event.model';
import { Venue } from '../../model/venue.model';

@Component({
  selector: 'app-manage-event',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './manage-event.html',
  styleUrls: ['./manage-event.css']
})
export class ManageEventComponent implements OnInit {
  events: Event[] = [];
  venues: Venue[] = [];
  loading = false;
  error: string | null = null;
  searchQuery = '';
  selectedCategory = 'all';
  selectedStatus = 'all';
  sortBy = 'date';
  sortOrder: 'asc' | 'desc' = 'desc';

  // Modal properties
  showCreateModal = false;
  editingEvent: Event | null = null;
  eventForm = {
    title: '',
    description: '',
    venueId: 0 as number | string,
    date: '',
    time: '',
    price: 0,
    capacity: 0,
    category: 'Festival',
    status: 'draft',
    startTime: '',
    endTime: ''
  };

  categories = ['all', 'Festival', 'Cultural', 'Electronic', 'Traditional', 'Modern'];
  statuses = ['all', 'active', 'draft', 'cancelled', 'completed'];

  constructor(
    private apiService: ApiService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadEvents();
    this.loadVenues();
  }

  loadEvents(): void {
    this.loading = true;
    this.error = null;
    this.apiService.getAllEvents().subscribe({
      next: (events) => {
        this.events = events;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading events:', error);
        this.error = 'Failed to load events';
        this.loading = false;
      }
    });
  }

  loadVenues(): void {
    this.apiService.getAllVenues().subscribe({
      next: (venues) => {
        this.venues = venues;
      },
      error: (error) => {
        console.error('Error loading venues:', error);
      }
    });
  }

  get filteredEvents(): Event[] {
    let filtered = [...this.events];
    
    // Filter by search term
    if (this.searchQuery) {
      filtered = filtered.filter(event => 
        event.title?.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        event.description?.toLowerCase().includes(this.searchQuery.toLowerCase())
      );
    }
    
    // Filter by category
    if (this.selectedCategory !== 'all') {
      filtered = filtered.filter(event => event.category === this.selectedCategory);
    }
    
    // Filter by status
    if (this.selectedStatus !== 'all') {
      filtered = filtered.filter(event => event.status === this.selectedStatus);
    }
    
    // Sort
    filtered.sort((a, b) => {
      let comparison = 0;
      if (this.sortBy === 'date') {
        const dateA = new Date(a.startTime || 0).getTime();
        const dateB = new Date(b.startTime || 0).getTime();
        comparison = dateA - dateB;
      } else if (this.sortBy === 'title') {
        comparison = (a.title || '').localeCompare(b.title || '');
      }
      return this.sortOrder === 'asc' ? comparison : -comparison;
    });
    
    return filtered;
  }

  // CRUD Operations
  createEvent(): void {
    this.resetForm();
    this.showCreateModal = true;
    this.editingEvent = null;
  }

  saveEvent(): void {
    console.log('Save event called', this.eventForm);
    
    // Clear previous errors
    this.error = null;
    
    // Validate form
    if (!this.eventForm.title?.trim()) {
      this.error = 'Event title is required';
      return;
    }
    
    if (!this.eventForm.venueId || this.eventForm.venueId === 0 || this.eventForm.venueId === '0') {
      this.error = 'Please select a venue';
      return;
    }
    
    if (!this.eventForm.date) {
      this.error = 'Event date is required';
      return;
    }
    
    if (!this.eventForm.time) {
      this.error = 'Event time is required';
      return;
    }
    
    if (this.editingEvent) {
      this.updateEvent();
    } else {
      this.createNewEvent();
    }
  }

  createNewEvent(): void {
    console.log('Creating new event with form data:', this.eventForm);
    console.log('Available venues:', this.venues);
    console.log('Selected venueId:', this.eventForm.venueId);
    
    const startTime = `${this.eventForm.date}T${this.eventForm.time}:00`;
    const endTime = `${this.eventForm.date}T${this.eventForm.time}:00`; // Assuming same as start time

    // Convert venueId to number if it's a string
    const venueId = typeof this.eventForm.venueId === 'string' ? parseInt(this.eventForm.venueId) : this.eventForm.venueId;
    console.log('Converted venueId:', venueId);
    
    const selectedVenue = this.venues.find(v => v.id === venueId);
    console.log('Selected venue found:', selectedVenue);
    
    if (!selectedVenue) {
      this.error = 'Please select a valid venue';
      console.error('Venue validation failed - selectedVenue is null/undefined');
      return;
    }
    
    const newEvent: Event = {
      title: this.eventForm.title,
      description: this.eventForm.description,
      category: this.eventForm.category,
      status: this.eventForm.status,
      startTime: startTime,
      endTime: endTime,
      venue: selectedVenue
    };

    console.log('Sending event to API:', newEvent);

    this.apiService.createEvent(newEvent).subscribe({
      next: (response) => {
        console.log('Event created successfully:', response);
        this.loadEvents();
        this.closeModal();
        this.resetForm();
        this.error = null;
      },
      error: (error) => {
        console.error('Error creating event:', error);
        this.error = 'Failed to create event: ' + (error.message || 'Unknown error');
      }
    });
  }

  editEvent(event: Event): void {
    this.editingEvent = event;
    this.eventForm = {
      title: event.title || '',
      description: event.description || '',
      venueId: event.venue?.id || 0,
      date: event.startTime ? this.formatDateForInput(event.startTime) : '',
      time: event.startTime ? this.formatTimeForInput(event.startTime) : '',
      price: this.getEventPrice(event),
      capacity: this.getEventCapacity(event),
      category: event.category || 'Festival',
      status: event.status || 'draft',
      startTime: event.startTime || '',
      endTime: event.endTime || ''
    };
    this.showCreateModal = true;
  }

  updateEvent(): void {
    if (!this.editingEvent?.id) {
      this.error = 'No event selected for update';
      return;
    }

    console.log('Updating event with form data:', this.eventForm);
    
    const startTime = `${this.eventForm.date}T${this.eventForm.time}:00`;
    const endTime = `${this.eventForm.date}T${this.eventForm.time}:00`;

    // Convert venueId to number if it's a string
    const venueId = typeof this.eventForm.venueId === 'string' ? parseInt(this.eventForm.venueId) : this.eventForm.venueId;
    const selectedVenue = this.venues.find(v => v.id === venueId);
    
    if (!selectedVenue) {
      this.error = 'Please select a valid venue';
      return;
    }

    const updatedEvent: Event = {
      ...this.editingEvent,
      title: this.eventForm.title,
      description: this.eventForm.description,
      category: this.eventForm.category,
      status: this.eventForm.status,
      startTime: startTime,
      endTime: endTime,
      venue: selectedVenue
    };

    console.log('Sending updated event to API:', updatedEvent);

    this.apiService.updateEvent(this.editingEvent.id!, updatedEvent).subscribe({
      next: (response) => {
        console.log('Event updated successfully:', response);
        this.loadEvents();
        this.closeModal();
        this.resetForm();
        this.error = null;
      },
      error: (error) => {
        console.error('Error updating event:', error);
        this.error = 'Failed to update event: ' + (error.message || 'Unknown error');
      }
    });
  }

  deleteEvent(eventId: number): void {
    if (confirm('Are you sure you want to delete this event? This action cannot be undone.')) {
      this.apiService.deleteEvent(eventId).subscribe({
        next: () => {
          this.loadEvents();
          console.log('Event deleted successfully:', eventId);
          this.error = null;
        },
        error: (error) => {
          console.error('Error deleting event:', error);
          if (error.status === 500) {
            this.error = 'Cannot delete event: It may have associated bookings or tickets. Please remove them first.';
          } else {
            this.error = 'Failed to delete event: ' + (error.message || 'Unknown error');
          }
        }
      });
    }
  }

  toggleEventStatus(eventId: number): void {
    const event = this.events.find(e => e.id === eventId);
    if (event) {
      const newStatus = event.status === 'active' ? 'draft' : 'active';
      const updatedEvent = { ...event, status: newStatus };
      
      this.apiService.updateEvent(eventId, updatedEvent).subscribe({
        next: () => {
          this.loadEvents();
          console.log('Event status updated:', eventId);
        },
        error: (error) => {
          console.error('Error updating event status:', error);
          this.error = 'Failed to update event status';
        }
      });
    }
  }

  // Modal methods
  openCreateModal(): void {
    this.showCreateModal = true;
    this.editingEvent = null;
    this.resetForm();
  }

  closeModal(): void {
    this.showCreateModal = false;
    this.editingEvent = null;
    this.resetForm();
    this.error = null;
  }

  resetForm(): void {
    this.eventForm = {
      title: '',
      description: '',
      venueId: 0,
      date: '',
      time: '',
      price: 0,
      capacity: 0,
      category: 'Festival',
      status: 'draft',
      startTime: '',
      endTime: ''
    };
  }

  // Filter methods
  onSearchChange(): void {
    // Search is handled by the filteredEvents getter
  }

  onCategoryChange(): void {
    // Filtering is handled by the filteredEvents getter
  }

  onStatusChange(): void {
    // Filtering is handled by the filteredEvents getter
  }

  // Utility methods
  formatDate(dateString: string): string {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString();
  }

  formatTime(dateString: string): string {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleTimeString();
  }

  getStatusClass(status: string): string {
    switch (status) {
      case 'active': return 'status-active';
      case 'draft': return 'status-draft';
      case 'cancelled': return 'status-cancelled';
      case 'completed': return 'status-completed';
      default: return 'status-unknown';
    }
  }

  getStatusText(status: string): string {
    switch (status) {
      case 'active': return 'Active';
      case 'draft': return 'Draft';
      case 'cancelled': return 'Cancelled';
      case 'completed': return 'Completed';
      default: return 'Unknown';
    }
  }

  getVenueName(event: Event): string {
    return event.venue?.name || 'No venue';
  }

  // Template compatibility methods
  navigateToHome(): void {
    this.router.navigate(['/admin/dashboard']);
  }

  formatCurrency(amount: number | undefined): string {
    if (!amount) return 'N/A';
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(amount);
  }

  getBookingPercentage(bookings: number, capacity: number): number {
    if (capacity === 0) return 0;
    return Math.round((bookings / capacity) * 100);
  }


  // Mock data for template compatibility
  // Remove mock UI helpers; rely on backend fields only. If backend lacks fields, show N/A.
  getEventBookings(event: Event): number { return 0; }
  getEventCapacity(event: Event): number { return event.venue?.capacity || 0; }
  getEventPrice(event: Event): number { return Number(event.price) || 0; }

  // Helper methods for date/time input
  formatDateForInput(isoString: string): string {
    return isoString ? isoString.substring(0, 10) : '';
  }

  formatTimeForInput(isoString: string): string {
    return isoString ? isoString.substring(11, 16) : '';
  }
}