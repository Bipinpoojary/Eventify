import { Venue } from './venue.model';

export interface Event {
  id?: number;
  title: string;
  category?: string;
  description?: string;
  startTime?: string;
  endTime?: string;
  venue?: Venue;
  status?: string;
  bannerUrl?: string;
  bannerImage?: string; // For UI display
  
  // Additional properties for UI display
  location?: string;
  datetime?: string;
  tags?: string[];
  price?: string;
  image?: string;
  date?: string;
  time?: string;
  originalPrice?: string;
  discount?: string;
  packages?: string[];
  priceRange?: string;
  locationArea?: string;
}

export interface EventSearchParams {
  title?: string;
  category?: string;
  status?: string;
  venueId?: number;
  startFrom?: string;
  startTo?: string;
  endFrom?: string;
  endTo?: string;
  // Additional properties for real-time search
  query?: string;
  location?: string;
  startDate?: string;
  endDate?: string;
  priceMin?: number;
  priceMax?: number;
  sortBy?: string;
  page?: number;
  limit?: number;
}