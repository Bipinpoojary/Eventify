import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { BehaviorSubject, Observable, interval, from, throwError } from 'rxjs';
import { map, catchError, retry, timeout, switchMap, tap } from 'rxjs/operators';
import { ApiConfigService } from './api-config.service';
import { Event } from '../model/event.model';
import { Venue } from '../model/venue.model';
import { environment } from '../../environments/environment';

export interface RealTimeEventData {
  id: string;
  title: string;
  description: string;
  startTime: string;
  endTime: string;
  venue: {
    name: string;
    address: string;
    city: string;
    state: string;
    country: string;
    latitude: number;
    longitude: number;
  };
  category: string;
  price: {
    min: number;
    max: number;
    currency: string;
  };
  imageUrl: string;
  capacity: number;
  soldTickets: number;
  source: 'eventbrite' | 'ticketmaster' | 'seatgeek';
  externalId: string;
  url: string;
  status: 'live' | 'cancelled' | 'postponed' | 'sold_out';
  weather?: {
    temperature: number;
    condition: string;
    humidity: number;
    windSpeed: number;
  };
}

export interface EventSearchParams {
  query?: string;
  location?: string;
  category?: string;
  startDate?: string;
  endDate?: string;
  priceMin?: number;
  priceMax?: number;
  radius?: number;
  sortBy?: 'relevance' | 'date' | 'price' | 'distance';
  page?: number;
  limit?: number;
}

@Injectable({
  providedIn: 'root'
})
export class RealtimeDataService {
  private eventsSubject = new BehaviorSubject<RealTimeEventData[]>([]);
  private venuesSubject = new BehaviorSubject<Venue[]>([]);
  private categoriesSubject = new BehaviorSubject<any[]>([]);
  private loadingSubject = new BehaviorSubject<boolean>(false);
  private errorSubject = new BehaviorSubject<string | null>(null);

  public events$ = this.eventsSubject.asObservable();
  public venues$ = this.venuesSubject.asObservable();
  public categories$ = this.categoriesSubject.asObservable();
  public loading$ = this.loadingSubject.asObservable();
  public error$ = this.errorSubject.asObservable();

  private refreshInterval?: any;
  private cache = new Map<string, { data: any; timestamp: number }>();

  constructor(
    private http: HttpClient,
    private apiConfig: ApiConfigService
  ) {
    this.initializeRealTimeUpdates();
  }

  private initializeRealTimeUpdates() {
    if (environment.apiConfig.enableRealTimeUpdates) {
      this.startAutoRefresh();
    }
  }

  // Eventbrite API Integration
  searchEventbriteEvents(params: EventSearchParams): Observable<RealTimeEventData[]> {
    const config = this.apiConfig.getEventbriteConfig();
    if (!this.apiConfig.isApiKeyValid('eventbrite')) {
      return throwError('Eventbrite API key not configured');
    }

    const httpParams = new HttpParams()
      .set('token', config.apiKey)
      .set('q', params.query || '')
      .set('location.address', params.location || '')
      .set('start_date.range_start', params.startDate || new Date().toISOString())
      .set('categories', params.category || '')
      .set('price', params.priceMin ? `free,${params.priceMin}-${params.priceMax || 1000}` : 'free')
      .set('sort_by', params.sortBy || 'relevance')
      .set('page', (params.page || 1).toString())
      .set('expand', 'venue,category');

    return this.http.get<any>(`${config.baseUrl}${config.endpoints.search}`, { params: httpParams })
      .pipe(
        timeout(environment.apiConfig.timeout),
        retry(environment.apiConfig.maxRetries),
        map(response => this.transformEventbriteEvents(response.events || [])),
        catchError(error => this.handleError('Eventbrite', error))
      );
  }

  // Ticketmaster API Integration
  searchTicketmasterEvents(params: EventSearchParams): Observable<RealTimeEventData[]> {
    const config = this.apiConfig.getTicketmasterConfig();
    if (!this.apiConfig.isApiKeyValid('ticketmaster')) {
      return throwError('Ticketmaster API key not configured');
    }

    const httpParams = new HttpParams()
      .set('apikey', config.apiKey)
      .set('keyword', params.query || '')
      .set('city', params.location || '')
      .set('classificationName', params.category || '')
      .set('startDateTime', params.startDate || new Date().toISOString())
      .set('endDateTime', params.endDate || '')
      .set('size', (params.limit || 20).toString())
      .set('sort', params.sortBy || 'relevance,asc');

    return this.http.get<any>(`${config.baseUrl}${config.endpoints.search}`, { params: httpParams })
      .pipe(
        timeout(environment.apiConfig.timeout),
        retry(environment.apiConfig.maxRetries),
        map(response => this.transformTicketmasterEvents(response._embedded?.events || [])),
        catchError(error => this.handleError('Ticketmaster', error))
      );
  }

  // SeatGeek API Integration
  searchSeatgeekEvents(params: EventSearchParams): Observable<RealTimeEventData[]> {
    const config = this.apiConfig.getSeatgeekConfig();
    if (!this.apiConfig.isApiKeyValid('seatgeek')) {
      return throwError('SeatGeek API key not configured');
    }

    const httpParams = new HttpParams()
      .set('client_id', config.apiKey)
      .set('q', params.query || '')
      .set('venue.city', params.location || '')
      .set('taxonomies.name', params.category || '')
      .set('datetime_utc.gte', params.startDate || new Date().toISOString())
      .set('datetime_utc.lte', params.endDate || '')
      .set('per_page', (params.limit || 20).toString())
      .set('sort', params.sortBy || 'score.desc');

    return this.http.get<any>(`${config.baseUrl}${config.endpoints.search}`, { params: httpParams })
      .pipe(
        timeout(environment.apiConfig.timeout),
        retry(environment.apiConfig.maxRetries),
        map(response => this.transformSeatgeekEvents(response.events || [])),
        catchError(error => this.handleError('SeatGeek', error))
      );
  }

  // Combined search across all APIs
  searchAllEvents(params: EventSearchParams): Observable<RealTimeEventData[]> {
    this.loadingSubject.next(true);
    this.errorSubject.next(null);

    const searches = [
      this.searchEventbriteEvents(params),
      this.searchTicketmasterEvents(params),
      this.searchSeatgeekEvents(params)
    ];

    return from(searches).pipe(
      switchMap(search => search),
      map(events => events || []),
      tap(allEvents => {
        const combinedEvents = allEvents.flat();
        this.eventsSubject.next(combinedEvents);
        this.loadingSubject.next(false);
      }),
      catchError(error => {
        this.loadingSubject.next(false);
        this.errorSubject.next(error.message);
        return throwError(error);
      })
    );
  }

  // Get weather data for event location
  getEventWeather(latitude: number, longitude: number): Observable<any> {
    const config = this.apiConfig.getWeatherConfig();
    if (!this.apiConfig.isApiKeyValid('weather')) {
      return throwError('Weather API key not configured');
    }

    const httpParams = new HttpParams()
      .set('lat', latitude.toString())
      .set('lon', longitude.toString())
      .set('appid', config.apiKey)
      .set('units', 'metric');

    return this.http.get<any>(`${config.baseUrl}${config.endpoints.current}`, { params: httpParams })
      .pipe(
        timeout(environment.apiConfig.timeout),
        retry(environment.apiConfig.maxRetries),
        catchError(error => this.handleError('Weather', error))
      );
  }

  // Get venue details
  getVenueDetails(venueId: string, source: 'eventbrite' | 'ticketmaster' | 'seatgeek'): Observable<any> {
    const cacheKey = `venue_${source}_${venueId}`;
    const cached = this.getCachedData(cacheKey);
    if (cached) {
      return from([cached]);
    }

    let url = '';
    let params = new HttpParams();

    switch (source) {
      case 'eventbrite':
        const eventbriteConfig = this.apiConfig.getEventbriteConfig();
        url = `${eventbriteConfig.baseUrl}/venues/${venueId}`;
        params = params.set('token', eventbriteConfig.apiKey);
        break;
      case 'ticketmaster':
        const ticketmasterConfig = this.apiConfig.getTicketmasterConfig();
        url = `${ticketmasterConfig.baseUrl}/venues/${venueId}.json`;
        params = params.set('apikey', ticketmasterConfig.apiKey);
        break;
      case 'seatgeek':
        const seatgeekConfig = this.apiConfig.getSeatgeekConfig();
        url = `${seatgeekConfig.baseUrl}/venues/${venueId}`;
        params = params.set('client_id', seatgeekConfig.apiKey);
        break;
    }

    return this.http.get<any>(url, { params })
      .pipe(
        timeout(environment.apiConfig.timeout),
        retry(environment.apiConfig.maxRetries),
        tap(data => this.setCachedData(cacheKey, data)),
        catchError(error => this.handleError('Venue Details', error))
      );
  }

  // Real-time updates
  startAutoRefresh() {
    if (this.refreshInterval) {
      clearInterval(this.refreshInterval);
    }

    this.refreshInterval = setInterval(() => {
      this.refreshData();
    }, environment.apiConfig.refreshInterval);
  }

  stopAutoRefresh() {
    if (this.refreshInterval) {
      clearInterval(this.refreshInterval);
      this.refreshInterval = undefined;
    }
  }

  private refreshData() {
    // Refresh current search results
    const currentEvents = this.eventsSubject.value;
    if (currentEvents.length > 0) {
      // Re-run last search
      this.searchAllEvents({});
    }
  }

  // Data transformation methods
  private transformEventbriteEvents(events: any[]): RealTimeEventData[] {
    return events.map(event => ({
      id: event.id,
      title: event.name?.text || 'Untitled Event',
      description: event.description?.text || '',
      startTime: event.start?.utc || new Date().toISOString(),
      endTime: event.end?.utc || new Date().toISOString(),
      venue: {
        name: event.venue?.name || 'Unknown Venue',
        address: event.venue?.address?.address_1 || '',
        city: event.venue?.address?.city || '',
        state: event.venue?.address?.region || '',
        country: event.venue?.address?.country || '',
        latitude: parseFloat(event.venue?.address?.latitude || '0'),
        longitude: parseFloat(event.venue?.address?.longitude || '0')
      },
      category: event.category?.name || 'General',
      price: {
        min: parseFloat(event.ticket_availability?.minimum_ticket_price?.major_value || '0'),
        max: parseFloat(event.ticket_availability?.maximum_ticket_price?.major_value || '0'),
        currency: event.currency || 'USD'
      },
      imageUrl: event.logo?.url || '',
      capacity: parseInt(event.capacity || '0'),
      soldTickets: parseInt(event.sold_tickets || '0'),
      source: 'eventbrite' as const,
      externalId: event.id,
      url: event.url || '',
      status: this.mapEventbriteStatus(event.status)
    }));
  }

  private transformTicketmasterEvents(events: any[]): RealTimeEventData[] {
    return events.map(event => ({
      id: event.id,
      title: event.name || 'Untitled Event',
      description: event.info || '',
      startTime: event.dates?.start?.dateTime || new Date().toISOString(),
      endTime: event.dates?.end?.dateTime || new Date().toISOString(),
      venue: {
        name: event._embedded?.venues?.[0]?.name || 'Unknown Venue',
        address: event._embedded?.venues?.[0]?.address?.line1 || '',
        city: event._embedded?.venues?.[0]?.city?.name || '',
        state: event._embedded?.venues?.[0]?.state?.name || '',
        country: event._embedded?.venues?.[0]?.country?.name || '',
        latitude: parseFloat(event._embedded?.venues?.[0]?.location?.latitude || '0'),
        longitude: parseFloat(event._embedded?.venues?.[0]?.location?.longitude || '0')
      },
      category: event.classifications?.[0]?.segment?.name || 'General',
      price: {
        min: parseFloat(event.priceRanges?.[0]?.min || '0'),
        max: parseFloat(event.priceRanges?.[0]?.max || '0'),
        currency: event.priceRanges?.[0]?.currency || 'USD'
      },
      imageUrl: event.images?.[0]?.url || '',
      capacity: 0, // Not available in Ticketmaster API
      soldTickets: 0, // Not available in Ticketmaster API
      source: 'ticketmaster' as const,
      externalId: event.id,
      url: event.url || '',
      status: this.mapTicketmasterStatus(event.dates?.status?.code)
    }));
  }

  private transformSeatgeekEvents(events: any[]): RealTimeEventData[] {
    return events.map(event => ({
      id: event.id.toString(),
      title: event.title || 'Untitled Event',
      description: event.description || '',
      startTime: event.datetime_utc || new Date().toISOString(),
      endTime: event.datetime_utc || new Date().toISOString(),
      venue: {
        name: event.venue?.name || 'Unknown Venue',
        address: event.venue?.address || '',
        city: event.venue?.city || '',
        state: event.venue?.state || '',
        country: event.venue?.country || '',
        latitude: parseFloat(event.venue?.location?.lat || '0'),
        longitude: parseFloat(event.venue?.location?.lon || '0')
      },
      category: event.taxonomies?.[0]?.name || 'General',
      price: {
        min: parseFloat(event.stats?.lowest_price || '0'),
        max: parseFloat(event.stats?.highest_price || '0'),
        currency: 'USD'
      },
      imageUrl: event.performers?.[0]?.image || '',
      capacity: 0, // Not available in SeatGeek API
      soldTickets: 0, // Not available in SeatGeek API
      source: 'seatgeek' as const,
      externalId: event.id.toString(),
      url: event.url || '',
      status: this.mapSeatgeekStatus(event.status)
    }));
  }

  private mapEventbriteStatus(status: string): 'live' | 'cancelled' | 'postponed' | 'sold_out' {
    switch (status) {
      case 'live': return 'live';
      case 'cancelled': return 'cancelled';
      case 'postponed': return 'postponed';
      case 'sold_out': return 'sold_out';
      default: return 'live';
    }
  }

  private mapTicketmasterStatus(status: string): 'live' | 'cancelled' | 'postponed' | 'sold_out' {
    switch (status) {
      case 'onsale': return 'live';
      case 'cancelled': return 'cancelled';
      case 'postponed': return 'postponed';
      case 'soldout': return 'sold_out';
      default: return 'live';
    }
  }

  private mapSeatgeekStatus(status: string): 'live' | 'cancelled' | 'postponed' | 'sold_out' {
    switch (status) {
      case 'normal': return 'live';
      case 'cancelled': return 'cancelled';
      case 'postponed': return 'postponed';
      case 'sold_out': return 'sold_out';
      default: return 'live';
    }
  }

  // Caching methods
  private getCachedData(key: string): any {
    const cached = this.cache.get(key);
    if (cached && Date.now() - cached.timestamp < environment.apiConfig.cacheTimeout) {
      return cached.data;
    }
    return null;
  }

  private setCachedData(key: string, data: any): void {
    this.cache.set(key, {
      data,
      timestamp: Date.now()
    });
  }

  private handleError(operation: string, error: any): Observable<never> {
    console.error(`${operation} API Error:`, error);
    this.errorSubject.next(`${operation} API Error: ${error.message}`);
    return throwError(error);
  }

  // Check if real-time updates are enabled
  isRealTimeEnabled(): boolean {
    return environment.apiConfig.enableRealTimeUpdates;
  }

  // Cleanup
  ngOnDestroy() {
    this.stopAutoRefresh();
  }
}
