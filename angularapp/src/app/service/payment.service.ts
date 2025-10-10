import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Payment } from '../model/payment.model';

@Injectable({
  providedIn: 'root'
})
export class PaymentService {

  constructor() {}

  // Payment Gateway Management
  getAllPaymentGateways(): Observable<any[]> {
    // Mock implementation since this API doesn't exist
    return of([
      { id: 1, name: 'Razorpay', status: 'active' },
      { id: 2, name: 'Stripe', status: 'active' }
    ]);
  }

  getPaymentGatewayById(id: number): Observable<any> {
    // Mock implementation since this API doesn't exist
    return of({ id, name: 'Mock Gateway', status: 'active' });
  }

  createPaymentGateway(gateway: any): Observable<any> {
    // Mock implementation since this API doesn't exist
    return of({ id: 1, ...gateway });
  }

  updatePaymentGateway(id: number, gateway: any): Observable<any> {
    // Mock implementation since this API doesn't exist
    return of({ id, ...gateway });
  }

  deletePaymentGateway(id: number): Observable<any> {
    // Mock implementation since this API doesn't exist
    return of({ success: true });
  }

  // Payment Processing
  processPayment(payment: any): Observable<any> {
    // Mock implementation
    return of({ 
      success: true, 
      transactionId: 'mock-txn-123', 
      status: 'completed' 
    });
  }

  // Refund Processing
  processRefund(refund: any): Observable<any> {
    // Mock implementation since this API doesn't exist
    return of({ success: true, refundId: 'mock-refund-123' });
  }

  getRefundStatus(paymentId: number): Observable<any> {
    // Mock implementation since this API doesn't exist
    return of({ status: 'completed', amount: 100 });
  }

  // Validation methods
  validateCardNumber(cardNumber: string): boolean {
    // Simple Luhn algorithm validation
    const cleaned = cardNumber.replace(/\D/g, '');
    if (cleaned.length < 13 || cleaned.length > 19) return false;
    
    let sum = 0;
    let isEven = false;
    for (let i = cleaned.length - 1; i >= 0; i--) {
      let digit = parseInt(cleaned[i]);
      if (isEven) {
        digit *= 2;
        if (digit > 9) digit -= 9;
      }
      sum += digit;
      isEven = !isEven;
    }
    return sum % 10 === 0;
  }

  validateCVV(cvv: string): boolean {
    return /^\d{3,4}$/.test(cvv);
  }

  validateExpiryDate(month: number, year: number): boolean {
    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth() + 1;
    
    if (year < currentYear) return false;
    if (year === currentYear && month < currentMonth) return false;
    if (month < 1 || month > 12) return false;
    
    return true;
  }

  // Payment processing methods
  initializeRazorpay(amount: number, currency: string): Observable<any> {
    // Mock implementation
    return of({ 
      success: true, 
      orderId: 'mock-order-123',
      key: 'mock-key'
    });
  }

  generateUPIUrl(amount: number, currency: string, upiId: string): string {
    // Mock UPI URL generation
    return `upi://pay?pa=${upiId}&am=${amount}&cu=${currency}`;
  }

  // Utility methods
  maskCardNumber(cardNumber: string): string {
    if (!cardNumber) return '';
    const cleaned = cardNumber.replace(/\D/g, '');
    if (cleaned.length < 8) return cardNumber;
    return cleaned.slice(0, 4) + ' **** **** ' + cleaned.slice(-4);
  }

  maskCVV(cvv: string): string {
    return '***';
  }

  formatCurrency(amount: number, currency: string = 'INR'): string {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: currency
    }).format(amount);
  }

  calculateServiceFee(amount: number): number {
    return Math.round(amount * 0.02); // 2% service fee
  }

  calculateTax(amount: number): number {
    return Math.round(amount * 0.18); // 18% GST
  }

  calculateTotalAmount(amount: number): number {
    const serviceFee = this.calculateServiceFee(amount);
    const tax = this.calculateTax(amount);
    return amount + serviceFee + tax;
  }

  getSupportedPaymentMethods(): PaymentMethod[] {
    return [
      { id: 'card', type: 'card', name: 'Credit/Debit Card', icon: '💳', enabled: true, provider: 'Visa/Mastercard' },
      { id: 'upi', type: 'upi', name: 'UPI', icon: '📱', enabled: true, provider: 'UPI' },
      { id: 'netbanking', type: 'netbanking', name: 'Net Banking', icon: '🏦', enabled: true, provider: 'Bank' },
      { id: 'wallet', type: 'wallet', name: 'Digital Wallet', icon: '💰', enabled: true, provider: 'Wallet' }
    ];
  }
}

// Define PaymentMethod interface
interface PaymentMethod {
  id: string;
  type: string;
  name: string;
  icon: string;
  enabled: boolean;
  provider?: string;
  brand?: string;
}