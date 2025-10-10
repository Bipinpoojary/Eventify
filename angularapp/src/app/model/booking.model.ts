import { User } from './user.model';
import { Event } from './event.model';
import { Ticket } from './ticket.model';

export interface Booking {
  id?: number;
  user?: User;
  event?: Event;
  ticket?: Ticket;
  quantity: number;
  unitPrice: number;
  totalAmount: number;
  status?: string;
  createdAt?: string;
}

export interface BookingRequest {
  userId: number;
  eventId: number;
  ticketId: number;
  quantity: number;
}

export interface BookingSearchParams {
  userId?: number;
  eventId?: number;
  ticketId?: number;
  status?: string;
  minQty?: number;
  maxQty?: number;
  minTotal?: number;
  maxTotal?: number;
  createdFrom?: string;
  createdTo?: string;
}
