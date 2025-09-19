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
  appliedDiscount = null;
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
      alert('Please enter your email address');
      return;
    }

    if (!this.agreeToTerms) {
      alert('Please agree to the Terms & Conditions');
      return;
    }

    console.log('Proceeding to payment with:', {
      userDetails: this.userDetails,
      ticketDetails: this.ticketDetails,
      orderSummary: this.orderSummary
    });

    // Navigate to actual payment gateway or show success message
    alert('Payment processing... (This would integrate with a payment gateway)');
  }

  goBack(): void {
    this.router.navigate(['/user/event']);
  }
}
