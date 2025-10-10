import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-manage-booking',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './manage-booking.html',
  styleUrls: ['./manage-booking.css']
})
export class ManageBookingComponent implements OnInit {
  bookings = [
    {
      id: 'BK001',
      eventName: 'Dandiya Night 2025',
      customerName: 'John Doe',
      customerEmail: 'john@example.com',
      amount: 299,
      status: 'Confirmed',
      date: '2025-09-21',
      bookingDate: '2025-09-20'
    },
    {
      id: 'BK002',
      eventName: 'Garba Fusion',
      customerName: 'Jane Smith',
      customerEmail: 'jane@example.com',
      amount: 350,
      status: 'Pending',
      date: '2025-09-20',
      bookingDate: '2025-09-19'
    },
    {
      id: 'BK003',
      eventName: 'Electronic Dandiya',
      customerName: 'Mike Johnson',
      customerEmail: 'mike@example.com',
      amount: 450,
      status: 'Confirmed',
      date: '2025-09-19',
      bookingDate: '2025-09-18'
    }
  ];

  filteredBookings = [...this.bookings];
  searchQuery = '';
  selectedStatus = 'All';
  statuses = ['All', 'Confirmed', 'Pending', 'Cancelled', 'Refunded'];

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.loadBookings();
  }

  loadBookings(): void {
    console.log('Loading bookings...');
  }

  goBack(): void {
    this.router.navigate(['/admin/dashboard']);
  }

  navigateToHome(): void {
    this.router.navigate(['/user']);
  }

  filterBookings(): void {
    this.filteredBookings = this.bookings.filter(booking => {
      const matchesSearch = booking.id.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
                           booking.eventName.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
                           booking.customerName.toLowerCase().includes(this.searchQuery.toLowerCase());
      const matchesStatus = this.selectedStatus === 'All' || booking.status === this.selectedStatus;
      
      return matchesSearch && matchesStatus;
    });
  }

  onSearchChange(): void {
    this.filterBookings();
  }

  onStatusChange(): void {
    this.filterBookings();
  }

  updateBookingStatus(bookingId: string, newStatus: string): void {
    const booking = this.bookings.find(b => b.id === bookingId);
    if (booking) {
      booking.status = newStatus;
      this.filterBookings();
    }
  }

  getStatusClass(status: string): string {
    switch (status.toLowerCase()) {
      case 'confirmed':
        return 'status-confirmed';
      case 'pending':
        return 'status-pending';
      case 'cancelled':
        return 'status-cancelled';
      case 'refunded':
        return 'status-refunded';
      default:
        return 'status-default';
    }
  }

  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0
    }).format(amount);
  }
}