import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-payment',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './payment.html',
  styleUrls: ['./payment.css']
})
export class Payment implements OnInit {
  // User Details
  userDetails = {
    name: 'Bipin Poojary',
    phone: '7483706316',
    email: ''
  };

  // Ticket Details
  ticketDetails = {
    type: 'Early Bird - Entry for One',
    quantity: 1,
    price: 299,
    platformFee: 17.64
  };

  // Discounts
  discountCode = '';
  appliedDiscount: any = null;
  discounts = [
    {
      title: 'Start with a Discount! 10% OFF',
      description: 'Enjoy 10% OFF (up to ₹100) on your very first ticket booking through our mobile app. Book now and make your first event even more special!',
      code: 'TQAPPWELCOME',
      discount: 10,
      maxDiscount: 100
    },
    {
      title: 'Exclusive Deal Flat Rs 200 OFF',
      description: 'Get flat ₹200 off on your ticket booking. Limited time offer!',
      code: 'SUNBURN200TQ',
      discount: 200,
      type: 'flat'
    }
  ];

  // Order Summary
  orderSummary = {
    totalTicketsPrice: 0,
    platformFee: 0,
    discountAmount: 0,
    totalPayable: 0
  };

  // Terms
  agreeToTerms = true;

  // Payment Modal
  showPaymentModal = false;
  paymentProcessing = false;
  paymentSuccess = false;
  paymentError = '';
  selectedPaymentMethod = '';

  // Payment Methods
  paymentMethods = [
    { id: 'card', name: 'Credit/Debit Card', icon: '💳' },
    { id: 'upi', name: 'UPI', icon: '📱' },
    { id: 'netbanking', name: 'Net Banking', icon: '🏦' },
    { id: 'wallet', name: 'Wallet', icon: '💰' }
  ];

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.calculateOrderSummary();
  }

  updateQuantity(change: number): void {
    this.ticketDetails.quantity = Math.max(1, this.ticketDetails.quantity + change);
    this.calculateOrderSummary();
  }

  applyDiscount(): void {
    if (!this.discountCode.trim()) return;

    const discount = this.discounts.find(d => 
      d.code.toLowerCase() === this.discountCode.toLowerCase()
    );

    if (discount) {
      this.appliedDiscount = discount;
      this.calculateOrderSummary();
    } else {
      alert('Invalid discount code');
    }
  }

  removeDiscount(): void {
    this.appliedDiscount = null;
    this.discountCode = '';
    this.calculateOrderSummary();
  }

  calculateOrderSummary(): void {
    this.orderSummary.totalTicketsPrice = this.ticketDetails.price * this.ticketDetails.quantity;
    this.orderSummary.platformFee = this.ticketDetails.platformFee * this.ticketDetails.quantity;
    
    let discountAmount = 0;
    if (this.appliedDiscount) {
      if (this.appliedDiscount.type === 'flat') {
        discountAmount = this.appliedDiscount.discount;
      } else {
        const percentageDiscount = (this.orderSummary.totalTicketsPrice * this.appliedDiscount.discount) / 100;
        discountAmount = Math.min(percentageDiscount, this.appliedDiscount.maxDiscount);
      }
    }
    
    this.orderSummary.discountAmount = discountAmount;
    this.orderSummary.totalPayable = this.orderSummary.totalTicketsPrice + this.orderSummary.platformFee - discountAmount;
  }

  proceedToPayment(): void {
    if (!this.userDetails.email.trim()) {
      this.showError('Please enter your email address');
      return;
    }

    if (!this.agreeToTerms) {
      this.showError('Please agree to the Terms & Conditions');
      return;
    }

    console.log('Proceeding to payment with:', {
      userDetails: this.userDetails,
      ticketDetails: this.ticketDetails,
      orderSummary: this.orderSummary
    });

    // Show payment modal
    this.showPaymentModal = true;
    this.paymentProcessing = false;
    this.paymentSuccess = false;
    this.paymentError = '';
  }

  selectPaymentMethod(methodId: string): void {
    this.selectedPaymentMethod = methodId;
  }

  processPayment(): void {
    if (!this.selectedPaymentMethod) {
      this.showError('Please select a payment method');
      return;
    }

    this.paymentProcessing = true;
    this.paymentError = '';

    // Simulate payment processing
    setTimeout(() => {
      this.paymentProcessing = false;
      this.paymentSuccess = true;
      
      // After 3 seconds, navigate to success page
      setTimeout(() => {
        this.router.navigate(['/user/ticket']);
      }, 3000);
    }, 3000);
  }

  closePaymentModal(): void {
    this.showPaymentModal = false;
    this.paymentProcessing = false;
    this.paymentSuccess = false;
    this.paymentError = '';
    this.selectedPaymentMethod = '';
  }

  showError(message: string): void {
    this.paymentError = message;
    setTimeout(() => {
      this.paymentError = '';
    }, 5000);
  }

  generateTransactionId(): string {
    return 'TXN' + Date.now();
  }

  goBack(): void {
    this.router.navigate(['/user/event']);
  }

  navigateToHome(): void {
    this.router.navigate(['/user']);
  }
}
