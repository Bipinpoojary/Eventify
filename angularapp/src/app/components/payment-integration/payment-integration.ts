import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PaymentService } from '../../service/payment.service';
import { Payment } from '../../model/payment.model';

// Define missing interfaces
interface PaymentMethod {
  id: string;
  type: string;
  name: string;
  icon: string;
  enabled: boolean;
  provider?: string;
  brand?: string;
}

interface BillingAddress {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
  country: string;
  zipCode: string;
  pincode: string;
}

interface PaymentRequest {
  amount: number;
  currency: string;
  bookingId: number;
  paymentMethod: string;
  billingAddress: BillingAddress;
}

@Component({
  selector: 'app-payment-integration',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './payment-integration.html',
  styleUrls: ['./payment-integration.css']
})
export class PaymentIntegrationComponent implements OnInit {
  @Input() amount: number = 0;
  @Input() currency: string = 'INR';
  @Input() bookingId: number = 0;
  @Input() eventTitle: string = '';
  @Output() paymentSuccess = new EventEmitter<Payment>();
  @Output() paymentError = new EventEmitter<string>();
  @Output() paymentCancelled = new EventEmitter<void>();

  // Payment form data
  selectedPaymentMethod: string = 'card';
  paymentMethods: PaymentMethod[] = [];
  billingAddress: BillingAddress = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: '',
    country: 'India',
    zipCode: '',
    pincode: ''
  };

  // Card details
  cardNumber: string = '';
  cardExpiry: string = '';
  cardCvv: string = '';

  // UPI details
  upiId: string = '';

  // Form state
  paymentStep: number = 1;
  processing: boolean = false;
  errors: { [key: string]: string } = {};

  constructor(private paymentService: PaymentService) {}

  ngOnInit(): void {
    this.loadPaymentMethods();
  }

  loadPaymentMethods(): void {
    this.paymentMethods = this.paymentService.getSupportedPaymentMethods();
  }

  selectPaymentMethod(method: string): void {
    this.selectedPaymentMethod = method;
    this.clearErrors();
  }

  nextStep(): void {
    if (this.validateCurrentStep()) {
      this.paymentStep++;
    }
  }

  previousStep(): void {
    if (this.paymentStep > 1) {
      this.paymentStep--;
    }
  }

  validateCurrentStep(): boolean {
    this.clearErrors();

    if (this.paymentStep === 1) {
      // Validate payment method selection
      if (!this.selectedPaymentMethod) {
        this.errors['paymentMethod'] = 'Please select a payment method';
        return false;
      }
    } else if (this.paymentStep === 2) {
      // Validate payment details based on method
      if (this.selectedPaymentMethod === 'card') {
        if (!this.cardNumber) {
          this.errors['cardNumber'] = 'Card number is required';
          return false;
        }
        if (!this.paymentService.validateCardNumber(this.cardNumber)) {
          this.errors['cardNumber'] = 'Invalid card number';
          return false;
        }
        if (!this.cardCvv) {
          this.errors['cardCvv'] = 'CVV is required';
          return false;
        }
        if (!this.paymentService.validateCVV(this.cardCvv)) {
          this.errors['cardCvv'] = 'Invalid CVV';
          return false;
        }

        const [month, year] = this.cardExpiry.split('/');
        if (!this.paymentService.validateExpiryDate(parseInt(month), parseInt(year))) {
          this.errors['cardExpiry'] = 'Invalid expiry date';
          return false;
        }
      } else if (this.selectedPaymentMethod === 'upi') {
        if (!this.upiId) {
          this.errors['upiId'] = 'UPI ID is required';
          return false;
        }
      }
    } else if (this.paymentStep === 3) {
      // Validate billing address
      if (!this.billingAddress.firstName) {
        this.errors['firstName'] = 'First name is required';
        return false;
      }
      if (!this.billingAddress.lastName) {
        this.errors['lastName'] = 'Last name is required';
        return false;
      }
      if (!this.billingAddress.email) {
        this.errors['email'] = 'Email is required';
        return false;
      }
      if (!this.isValidEmail(this.billingAddress.email)) {
        this.errors['email'] = 'Invalid email address';
        return false;
      }
      if (!this.billingAddress.phone) {
        this.errors['phone'] = 'Phone number is required';
        return false;
      }
      if (!this.billingAddress.addressLine1) {
        this.errors['addressLine1'] = 'Address is required';
        return false;
      }
      if (!this.billingAddress.city) {
        this.errors['city'] = 'City is required';
        return false;
      }
      if (!this.billingAddress.state) {
        this.errors['state'] = 'State is required';
        return false;
      }
      if (!this.billingAddress.pincode) {
        this.errors['pincode'] = 'Pincode is required';
        return false;
      }
    }

    return true;
  }

  processPayment(): void {
    if (!this.validateCurrentStep()) {
      return;
    }

    this.processing = true;
    this.paymentStep = 4;

    const paymentRequest: PaymentRequest = {
      bookingId: this.bookingId,
      amount: this.amount,
      currency: this.currency,
      paymentMethod: this.selectedPaymentMethod,
      billingAddress: this.billingAddress
    };

    this.paymentService.processPayment(paymentRequest).subscribe({
      next: (payment) => {
        this.processing = false;
        this.paymentStep = 4;
        this.paymentSuccess.emit(payment);
      },
      error: (error) => {
        this.processing = false;
        this.paymentError.emit(error.message || 'Payment failed');
      }
    });
  }

  // Razorpay integration
  openRazorpay(): void {
    this.paymentService.initializeRazorpay(this.amount, this.currency).subscribe({
      next: (response) => {
        const options: any = {
          key: response.key,
          amount: this.amount * 100, // Razorpay expects amount in paise
          currency: this.currency,
          name: 'Eventify',
          description: `Payment for ${this.eventTitle}`,
          prefill: {
            name: `${this.billingAddress.firstName} ${this.billingAddress.lastName}`,
            email: this.billingAddress.email,
            contact: this.billingAddress.phone || ''
          },
          handler: (response: any) => {
            this.handlePaymentSuccess(response);
          }
        };

        // Create Razorpay instance
        const rzp = new (window as any).Razorpay(options);
        rzp.open();
      },
      error: (error) => {
        this.paymentError.emit('Failed to initialize payment');
      }
    });
  }

  handlePaymentSuccess(response: any): void {
    const payment: Payment = {
      id: Date.now(),
      amount: this.amount,
      currency: this.currency,
      method: this.selectedPaymentMethod,
      status: 'completed',
      transactionId: response.razorpay_payment_id,
      gatewayTransactionId: response.razorpay_payment_id,
      paidAt: new Date().toISOString()
    };

    this.paymentSuccess.emit(payment);
  }

  generateUPIUrl(): string {
    return this.paymentService.generateUPIUrl(
      this.amount,
      this.currency,
      this.upiId
    );
  }

  clearErrors(): void {
    this.errors = {};
  }

  isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  getDeviceType(): string {
    const userAgent = navigator.userAgent;
    if (/Android/i.test(userAgent)) return 'Android';
    if (/iPhone|iPad|iPod/i.test(userAgent)) return 'iOS';
    if (/Windows/i.test(userAgent)) return 'Windows';
    if (/Mac/i.test(userAgent)) return 'Mac';
    return 'Unknown';
  }

  formatCardNumber(value: string): string {
    const cleaned = value.replace(/\D/g, '');
    const formatted = cleaned.replace(/(\d{4})(?=\d)/g, '$1 ');
    return formatted.substring(0, 19);
  }

  formatExpiryDate(value: string): string {
    const cleaned = value.replace(/\D/g, '');
    if (cleaned.length >= 2) {
      return cleaned.substring(0, 2) + '/' + cleaned.substring(2, 4);
    }
    return cleaned;
  }

  onCardNumberInput(event: any): void {
    const formatted = this.formatCardNumber(event.target.value);
    this.cardNumber = formatted;
    event.target.value = formatted;
  }

  onExpiryInput(event: any): void {
    const formatted = this.formatExpiryDate(event.target.value);
    this.cardExpiry = formatted;
    event.target.value = formatted;
  }

  onCvvInput(event: any): void {
    const value = event.target.value.replace(/\D/g, '');
    this.cardCvv = value.substring(0, 4);
    event.target.value = this.cardCvv;
  }

  getPaymentMethodIcon(method: string): string {
    const methodObj = this.paymentMethods.find(m => m.id === method);
    return methodObj?.icon || '💳';
  }

  maskCardNumber(cardNumber: string): string {
    return this.paymentService.maskCardNumber(cardNumber);
  }

  maskCvv(cvv: string): string {
    return this.paymentService.maskCVV(cvv);
  }

  formatPrice(amount: number): string {
    return this.paymentService.formatCurrency(amount, this.currency);
  }

  getServiceFee(): number {
    return this.paymentService.calculateServiceFee(this.amount);
  }

  getTaxAmount(): number {
    return this.paymentService.calculateTax(this.amount);
  }

  getTotalAmount(): number {
    return this.paymentService.calculateTotalAmount(this.amount);
  }

  cardName: string = '';

  get showBillingForm(): boolean {
    return this.paymentStep >= 3;
  }

  // Additional methods for template
  cancelPayment(): void {
    this.paymentCancelled.emit();
  }

  proceedToPayment(): void {
    this.nextStep();
  }

  goBack(): void {
    this.previousStep();
  }
}