import { Injectable } from '@angular/core';
import { Observable, Subject, BehaviorSubject } from 'rxjs';
import { environment } from '../../environments/environment';

export interface WebSocketMessage {
  type: 'event_update' | 'venue_update' | 'price_update' | 'status_update' | 'weather_update';
  data: any;
  timestamp: number;
}

@Injectable({
  providedIn: 'root'
})
export class WebSocketService {
  private socket?: WebSocket;
  private messageSubject = new Subject<WebSocketMessage>();
  private connectionStatusSubject = new BehaviorSubject<'connecting' | 'connected' | 'disconnected' | 'error'>('disconnected');
  private reconnectAttempts = 0;
  private maxReconnectAttempts = environment.websocket.maxReconnectAttempts;
  private reconnectInterval = environment.websocket.reconnectInterval;

  public messages$ = this.messageSubject.asObservable();
  public connectionStatus$ = this.connectionStatusSubject.asObservable();

  constructor() {
    if (environment.websocket.enabled) {
      this.connect();
    }
  }

  connect(): void {
    // Temporarily disable WebSocket to prevent connection errors
    console.log('WebSocket connection disabled for now');
    return;
    
    if (this.socket?.readyState === WebSocket.OPEN) {
      return;
    }

    this.connectionStatusSubject.next('connecting');

    try {
      // Use a mock WebSocket URL for now since we don't have a real WebSocket server
      this.socket = new WebSocket('ws://localhost:8080/ws');

      this.socket!.onopen = () => {
        console.log('WebSocket connected');
        this.connectionStatusSubject.next('connected');
        this.reconnectAttempts = 0;
      };

      this.socket!.onmessage = (event) => {
        try {
          const message: WebSocketMessage = JSON.parse(event.data);
          this.messageSubject.next(message);
        } catch (error) {
          console.error('Error parsing WebSocket message:', error);
        }
      };

      this.socket!.onclose = (event) => {
        console.log('WebSocket disconnected:', event.code, event.reason);
        this.connectionStatusSubject.next('disconnected');
        this.handleReconnect();
      };

      this.socket!.onerror = (error) => {
        console.error('WebSocket error:', error);
        this.connectionStatusSubject.next('error');
      };

    } catch (error) {
      console.error('Failed to create WebSocket connection:', error);
      this.connectionStatusSubject.next('error');
    }
  }

  disconnect(): void {
    if (this.socket) {
      this.socket.close();
      this.socket = undefined;
    }
    this.connectionStatusSubject.next('disconnected');
  }

  send(message: any): void {
    if (this.socket?.readyState === WebSocket.OPEN) {
      this.socket.send(JSON.stringify(message));
    } else {
      console.warn('WebSocket is not connected. Cannot send message.');
    }
  }

  private handleReconnect(): void {
    if (this.reconnectAttempts < this.maxReconnectAttempts) {
      this.reconnectAttempts++;
      console.log(`Attempting to reconnect... (${this.reconnectAttempts}/${this.maxReconnectAttempts})`);
      
      setTimeout(() => {
        this.connect();
      }, this.reconnectInterval);
    } else {
      console.error('Max reconnection attempts reached. WebSocket will not reconnect.');
    }
  }

  // Subscribe to specific message types
  subscribeToEventUpdates(): Observable<WebSocketMessage> {
    return this.messages$.pipe(
      filter(message => message.type === 'event_update')
    );
  }

  subscribeToVenueUpdates(): Observable<WebSocketMessage> {
    return this.messages$.pipe(
      filter(message => message.type === 'venue_update')
    );
  }

  subscribeToPriceUpdates(): Observable<WebSocketMessage> {
    return this.messages$.pipe(
      filter(message => message.type === 'price_update')
    );
  }

  subscribeToStatusUpdates(): Observable<WebSocketMessage> {
    return this.messages$.pipe(
      filter(message => message.type === 'status_update')
    );
  }

  subscribeToWeatherUpdates(): Observable<WebSocketMessage> {
    return this.messages$.pipe(
      filter(message => message.type === 'weather_update')
    );
  }

  // Request specific data updates
  requestEventUpdates(eventIds: string[]): void {
    this.send({
      type: 'subscribe_events',
      eventIds: eventIds
    });
  }

  requestVenueUpdates(venueIds: string[]): void {
    this.send({
      type: 'subscribe_venues',
      venueIds: venueIds
    });
  }

  requestPriceUpdates(eventIds: string[]): void {
    this.send({
      type: 'subscribe_prices',
      eventIds: eventIds
    });
  }

  // Unsubscribe from updates
  unsubscribeFromEvents(): void {
    this.send({
      type: 'unsubscribe_events'
    });
  }

  unsubscribeFromVenues(): void {
    this.send({
      type: 'unsubscribe_venues'
    });
  }

  unsubscribeFromPrices(): void {
    this.send({
      type: 'unsubscribe_prices'
    });
  }

  ngOnDestroy(): void {
    this.disconnect();
  }
}

// Import filter operator
import { filter } from 'rxjs/operators';
