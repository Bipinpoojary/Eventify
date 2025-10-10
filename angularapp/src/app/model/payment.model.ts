import { Booking } from './booking.model';

export interface Payment {
  id?: number;
  booking?: Booking;
  amount: number;
  currency?: string;
  method?: string;
  status?: string;
  transactionId?: string;
  gatewayTransactionId?: string;
  paidAt?: string;
}

export interface PaymentRequest {
  bookingId: number;
  amount: number;
  currency?: string;
  method?: string;
  status?: string;
  transactionId?: string;
}