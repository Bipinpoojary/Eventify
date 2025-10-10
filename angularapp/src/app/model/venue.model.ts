export interface Venue {
  id?: number;
  name: string;
  addressLine1?: string;
  addressLine2?: string;
  city?: string;
  state?: string;
  pincode?: string;
  capacity?: number;
  description?: string;
  imageUrl?: string;
  createdAt?: string;
  updatedAt?: string;
  country?: string;
  zipCode?: string;
  amenities?: string[];
  images?: string[];
  location?: {
    lat: number;
    lng: number;
  };
}

export interface VenueSearchParams {
  name?: string;
  city?: string;
  state?: string;
}
