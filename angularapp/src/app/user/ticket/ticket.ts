import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../../service/api.service';
import { Ticket } from '../../model/ticket.model';
import { Event } from '../../model/event.model';

@Component({
  selector: 'app-ticket',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './ticket.html',
  styleUrls: ['./ticket.css']
})
export class TicketComponent implements OnInit {
  tickets: Ticket[] = [];
  filteredTickets: Ticket[] = [];
  loading = false;
  error: string | null = null;

  // Filter and search
  searchTerm = '';
  sortBy = 'date';
  sortOrder: 'asc' | 'desc' = 'desc';
  filterStatus = 'all';

  // Pagination
  currentPage = 1;
  itemsPerPage = 10;

  constructor(
    private apiService: ApiService,
    public router: Router
  ) {}

  ngOnInit(): void {
    this.loadTickets();
  }

  loadTickets(): void {
    this.loading = true;
    this.error = null;

    // Try to load from API first
    this.apiService.getAllTickets().subscribe({
      next: (tickets) => {
        this.tickets = tickets;
        this.filteredTickets = [...tickets];
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading tickets:', error);
        // Fallback to mock data
        this.loadMockTickets();
        this.loading = false;
      }
    });
  }

  loadMockTickets(): void {
    // Simplified mock data that matches the Ticket model
    this.tickets = [
      {
        id: 1,
        type: 'VIP',
        price: 1500,
        totalQuantity: 100,
        availableQuantity: 50,
        status: 'active',
        currency: 'INR',
        event: {
          id: 1,
          title: 'Dandiya and DJ Fusion',
          description: 'Experience the best of traditional Dandiya with modern DJ beats',
          startTime: '2025-09-26T19:45:00Z',
          endTime: '2025-09-26T23:45:00Z',
          category: 'Festival',
          venue: {
            id: 1,
            name: 'Sunburn Union',
            addressLine1: '123 Koramangala Main Road',
            city: 'Bengaluru',
            state: 'Karnataka',
            pincode: '560034',
            capacity: 500,
            description: 'Premium event venue',
            imageUrl: 'https://images.unsplash.com/photo-1571266028243-e68f8570c1e8?w=800&h=400&fit=crop',
            createdAt: '2025-10-04T19:46:20',
            updatedAt: '2025-10-04T19:46:20'
          },
          status: 'published',
          bannerUrl: 'https://images.unsplash.com/photo-1571266028243-e68f8570c1e8?w=800&h=400&fit=crop'
        }
      },
      {
        id: 2,
        type: 'General',
        price: 800,
        totalQuantity: 200,
        availableQuantity: 150,
        status: 'active',
        currency: 'INR',
        event: {
          id: 2,
          title: 'Dandiya Night Special',
          description: 'Traditional Dandiya celebration with live music',
          startTime: '2025-09-27T16:00:00Z',
          endTime: '2025-09-27T20:00:00Z',
          category: 'Cultural',
          venue: {
            id: 2,
            name: 'BDA Complex Ground',
            addressLine1: 'Doddabanahalli, Whitefield',
            city: 'Bengaluru',
            state: 'Karnataka',
            pincode: '560066',
            capacity: 1000,
            description: 'Large outdoor venue',
            imageUrl: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800&h=400&fit=crop',
            createdAt: '2025-10-04T19:46:20',
            updatedAt: '2025-10-04T19:46:20'
          },
          status: 'published',
          bannerUrl: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800&h=400&fit=crop'
        }
      }
    ];

    this.filteredTickets = [...this.tickets];
  }

  searchTickets(): void {
    if (!this.searchTerm.trim()) {
      this.filteredTickets = [...this.tickets];
    } else {
      const searchLower = this.searchTerm.toLowerCase();
      this.filteredTickets = this.tickets.filter(ticket =>
        ticket.event?.title?.toLowerCase().includes(searchLower) ||
        ticket.event?.venue?.name?.toLowerCase().includes(searchLower) ||
        (ticket.id?.toString() || '').toLowerCase().includes(searchLower)
      );
    }

    this.applySorting();
  }

  applySorting(): void {
    this.filteredTickets.sort((a, b) => {
      let comparison = 0;

      switch (this.sortBy) {
        case 'date':
          const aDate = a.event?.startTime ? new Date(a.event.startTime).getTime() : 0;
          const bDate = b.event?.startTime ? new Date(b.event.startTime).getTime() : 0;
          comparison = aDate - bDate;
          break;
        case 'price':
          comparison = (a.price || 0) - (b.price || 0);
          break;
        case 'event':
          const aTitle = a.event?.title || '';
          const bTitle = b.event?.title || '';
          comparison = aTitle.localeCompare(bTitle);
          break;
        default:
          comparison = 0;
      }

      return this.sortOrder === 'desc' ? -comparison : comparison;
    });
  }

  sortTickets(sortBy: string): void {
    if (this.sortBy === sortBy) {
      this.sortOrder = this.sortOrder === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortBy = sortBy;
      this.sortOrder = 'asc';
    }

    this.applySorting();
  }

  filterByStatus(status: string): void {
    this.filterStatus = status;
    if (status === 'all') {
      this.filteredTickets = [...this.tickets];
    } else {
      this.filteredTickets = this.tickets.filter(ticket => ticket.status === status);
    }
    this.applySorting();
  }

  clearFilters(): void {
    this.searchTerm = '';
    this.filterStatus = 'all';
    this.sortBy = 'date';
    this.sortOrder = 'desc';
    this.filteredTickets = [...this.tickets];
    this.applySorting();
  }

  // Action methods
  downloadTicket(ticket: Ticket): void {
    console.log('Downloading ticket:', ticket.id);
  }

  shareTicket(ticket: Ticket): void {
    console.log('Sharing ticket:', ticket.id);
  }

  transferTicket(ticket: Ticket): void {
    console.log('Transferring ticket:', ticket.id);
  }

  requestRefund(ticket: Ticket): void {
    console.log('Requesting refund for ticket:', ticket.id);
  }

  viewEventDetails(eventId: number): void {
    this.router.navigate(['/user/event', eventId]);
  }

  // Helper methods
  isEventUpcoming(eventStartTime: string): boolean {
    return new Date(eventStartTime) > new Date();
  }

  canTransfer(ticket: Ticket): boolean {
    return ticket.status === 'active' && this.isEventUpcoming(ticket.event?.startTime || '');
  }

  canRefund(ticket: Ticket): boolean {
    return ticket.status === 'active' && this.isEventUpcoming(ticket.event?.startTime || '');
  }

  // Summary stats methods
  getUpcomingTicketsCount(): number {
    return this.filteredTickets.filter(t => t.event?.startTime && this.isEventUpcoming(t.event.startTime)).length;
  }

  getPastTicketsCount(): number {
    return this.filteredTickets.filter(t => t.event?.startTime && !this.isEventUpcoming(t.event.startTime)).length;
  }

  getTotalSpent(): string {
    const total = this.filteredTickets.reduce((sum, t) => sum + (t.price || 0), 0);
    return this.formatCurrency(total);
  }

  // Helper methods for template null safety
  isTicketUpcoming(ticket: Ticket): boolean {
    return ticket.event?.startTime ? this.isEventUpcoming(ticket.event.startTime) : false;
  }

  formatDate(dateString: string): string {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  }

  formatTime(dateString: string): string {
    return new Date(dateString).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(amount);
  }

  formatTicketDate(ticket: Ticket): string {
    return ticket.event?.startTime ? this.formatDate(ticket.event.startTime) : 'TBD';
  }

  formatTicketCreatedAt(ticket: Ticket): string {
    return 'N/A'; // No createdAt property
  }

  // Additional methods for template
  onSearchChange(): void {
    this.searchTickets();
  }

  selectedFilter: string = 'all';

  onFilterChange(): void {
    this.filterByStatus(this.selectedFilter);
  }

  filterOptions = [
    { value: 'all', label: 'All Tickets' },
    { value: 'active', label: 'Active' },
    { value: 'used', label: 'Used' },
    { value: 'expired', label: 'Expired' }
  ];

  onSortChange(): void {
    this.applySorting();
  }

  sortOptions = [
    { value: 'date', label: 'Date' },
    { value: 'price', label: 'Price' },
    { value: 'event', label: 'Event' }
  ];

  toggleSortOrder(): void {
    this.sortOrder = this.sortOrder === 'asc' ? 'desc' : 'asc';
    this.applySorting();
  }

  isTicketPast(ticket: Ticket): boolean {
    return ticket.event?.startTime ? !this.isEventUpcoming(ticket.event.startTime) : false;
  }

  getStatusIcon(status: string): string {
    switch (status) {
      case 'active': return '✓';
      case 'used': return '✓';
      case 'expired': return '⏰';
      case 'cancelled': return '✗';
      default: return '?';
    }
  }

  getStatusClass(status: string): string {
    switch (status) {
      case 'active': return 'status-active';
      case 'used': return 'status-used';
      case 'expired': return 'status-expired';
      case 'cancelled': return 'status-cancelled';
      default: return 'status-unknown';
    }
  }
}