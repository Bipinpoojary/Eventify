import { Event } from './event.model';

export interface Ticket {
  id?: number;
  event?: Event;
  type?: string;
  price?: number;
  totalQuantity?: number;
  availableQuantity?: number;
  status?: string;
  currency?: string;
}

export interface TicketRequest {
  eventId: number;
  type: string;
  price: number;
  totalQuantity: number;
  availableQuantity: number;
  status?: string;
  currency?: string;
}