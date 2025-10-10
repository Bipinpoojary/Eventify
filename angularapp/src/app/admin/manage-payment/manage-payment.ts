import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-manage-payment',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './manage-payment.html',
  styleUrls: ['./manage-payment.css']
})
export class ManagePaymentComponent implements OnInit {
  payments = [
    {
      id: 'PAY001',
      bookingId: 'BK001',
      customerName: 'John Doe',
      eventName: 'Dandiya Night 2025',
      amount: 299,
      status: 'Completed',
      method: 'Credit Card',
      transactionId: 'TXN123456789',
      date: '2025-09-21',
      refundAmount: 0
    },
    {
      id: 'PAY002',
      bookingId: 'BK002',
      customerName: 'Jane Smith',
      eventName: 'Garba Fusion',
      amount: 350,
      status: 'Pending',
      method: 'UPI',
      transactionId: 'TXN123456790',
      date: '2025-09-20',
      refundAmount: 0
    },
    {
      id: 'PAY003',
      bookingId: 'BK003',
      customerName: 'Mike Johnson',
      eventName: 'Electronic Dandiya',
      amount: 450,
      status: 'Refunded',
      method: 'Net Banking',
      transactionId: 'TXN123456791',
      date: '2025-09-19',
      refundAmount: 450
    },
    {
      id: 'PAY004',
      bookingId: 'BK004',
      customerName: 'Sarah Wilson',
      eventName: 'Traditional Dandiya',
      amount: 299,
      status: 'Completed',
      method: 'Wallet',
      transactionId: 'TXN123456792',
      date: '2025-09-18',
      refundAmount: 0
    },
    {
      id: 'PAY005',
      bookingId: 'BK005',
      customerName: 'David Brown',
      eventName: 'Modern Garba',
      amount: 200,
      status: 'Failed',
      method: 'Credit Card',
      transactionId: 'TXN123456793',
      date: '2025-09-17',
      refundAmount: 0
    }
  ];

  filteredPayments = [...this.payments];
  searchQuery = '';
  selectedStatus = 'All';
  selectedMethod = 'All';
  statuses = ['All', 'Completed', 'Pending', 'Failed', 'Refunded', 'Cancelled'];
  methods = ['All', 'Credit Card', 'UPI', 'Net Banking', 'Wallet', 'Cash'];

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.loadPayments();
  }

  loadPayments(): void {
    console.log('Loading payments...');
  }

  goBack(): void {
    this.router.navigate(['/admin/dashboard']);
  }

  navigateToHome(): void {
    this.router.navigate(['/user']);
  }

  filterPayments(): void {
    this.filteredPayments = this.payments.filter(payment => {
      const matchesSearch = payment.id.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
                           payment.bookingId.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
                           payment.customerName.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
                           payment.eventName.toLowerCase().includes(this.searchQuery.toLowerCase());
      const matchesStatus = this.selectedStatus === 'All' || payment.status === this.selectedStatus;
      const matchesMethod = this.selectedMethod === 'All' || payment.method === this.selectedMethod;
      
      return matchesSearch && matchesStatus && matchesMethod;
    });
  }

  onSearchChange(): void {
    this.filterPayments();
  }

  onStatusChange(): void {
    this.filterPayments();
  }

  onMethodChange(): void {
    this.filterPayments();
  }

  processRefund(paymentId: string): void {
    const payment = this.payments.find(p => p.id === paymentId);
    if (payment && payment.status === 'Completed') {
      if (confirm(`Are you sure you want to process a refund of ${this.formatCurrency(payment.amount)} for this payment?`)) {
        payment.status = 'Refunded';
        payment.refundAmount = payment.amount;
        this.filterPayments();
        alert('Refund processed successfully!');
      }
    }
  }

  retryPayment(paymentId: string): void {
    const payment = this.payments.find(p => p.id === paymentId);
    if (payment && payment.status === 'Failed') {
      if (confirm('Are you sure you want to retry this payment?')) {
        payment.status = 'Pending';
        this.filterPayments();
        alert('Payment retry initiated!');
      }
    }
  }

  getStatusClass(status: string): string {
    switch (status.toLowerCase()) {
      case 'completed':
        return 'status-completed';
      case 'pending':
        return 'status-pending';
      case 'failed':
        return 'status-failed';
      case 'refunded':
        return 'status-refunded';
      case 'cancelled':
        return 'status-cancelled';
      default:
        return 'status-default';
    }
  }

  getMethodClass(method: string): string {
    switch (method.toLowerCase()) {
      case 'credit card':
        return 'method-card';
      case 'upi':
        return 'method-upi';
      case 'net banking':
        return 'method-banking';
      case 'wallet':
        return 'method-wallet';
      case 'cash':
        return 'method-cash';
      default:
        return 'method-default';
    }
  }

  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0
    }).format(amount);
  }

  getTotalRevenue(): number {
    return this.payments
      .filter(p => p.status === 'Completed')
      .reduce((sum, p) => sum + p.amount, 0);
  }

  getTotalRefunds(): number {
    return this.payments
      .filter(p => p.status === 'Refunded')
      .reduce((sum, p) => sum + p.refundAmount, 0);
  }
}