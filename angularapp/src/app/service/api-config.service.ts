import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';

export interface ApiConfig {
  eventbrite: {
    baseUrl: string;
    apiKey: string;
    clientId: string;
    endpoints: {
      events: string;
      venues: string;
      categories: string;
      search: string;
    };
  };
  ticketmaster: {
    baseUrl: string;
    apiKey: string;
    endpoints: {
      events: string;
      venues: string;
      classifications: string;
      search: string;
    };
  };
  seatgeek: {
    baseUrl: string;
    apiKey: string;
    endpoints: {
      events: string;
      venues: string;
      performers: string;
      search: string;
    };
  };
  weather: {
    baseUrl: string;
    apiKey: string;
    endpoints: {
      current: string;
      forecast: string;
    };
  };
  maps: {
    apiKey: string;
    baseUrl: string;
  };
}

@Injectable({
  providedIn: 'root'
})
export class ApiConfigService {
  private config: ApiConfig = {
    eventbrite: {
      baseUrl: 'https://www.eventbriteapi.com/v3',
      apiKey: environment.eventbriteApiKey || 'YOUR_EVENTBRITE_API_KEY',
      clientId: environment.eventbriteClientId || 'YOUR_EVENTBRITE_CLIENT_ID',
      endpoints: {
        events: '/events',
        venues: '/venues',
        categories: '/categories',
        search: '/events/search'
      }
    },
    ticketmaster: {
      baseUrl: 'https://app.ticketmaster.com/discovery/v2',
      apiKey: environment.ticketmasterApiKey || 'YOUR_TICKETMASTER_API_KEY',
      endpoints: {
        events: '/events.json',
        venues: '/venues.json',
        classifications: '/classifications.json',
        search: '/events.json'
      }
    },
    seatgeek: {
      baseUrl: 'https://api.seatgeek.com/2',
      apiKey: environment.seatgeekApiKey || 'YOUR_SEATGEEK_API_KEY',
      endpoints: {
        events: '/events',
        venues: '/venues',
        performers: '/performers',
        search: '/events'
      }
    },
    weather: {
      baseUrl: 'https://api.openweathermap.org/data/2.5',
      apiKey: environment.weatherApiKey || 'YOUR_WEATHER_API_KEY',
      endpoints: {
        current: '/weather',
        forecast: '/forecast'
      }
    },
    maps: {
      apiKey: environment.mapsApiKey || 'YOUR_GOOGLE_MAPS_API_KEY',
      baseUrl: 'https://maps.googleapis.com/maps/api'
    }
  };

  getConfig(): ApiConfig {
    return this.config;
  }

  getEventbriteConfig() {
    return this.config.eventbrite;
  }

  getTicketmasterConfig() {
    return this.config.ticketmaster;
  }

  getSeatgeekConfig() {
    return this.config.seatgeek;
  }

  getWeatherConfig() {
    return this.config.weather;
  }

  getMapsConfig() {
    return this.config.maps;
  }

  updateApiKey(service: keyof ApiConfig, apiKey: string) {
    if (service === 'eventbrite') {
      this.config.eventbrite.apiKey = apiKey;
    } else if (service === 'ticketmaster') {
      this.config.ticketmaster.apiKey = apiKey;
    } else if (service === 'seatgeek') {
      this.config.seatgeek.apiKey = apiKey;
    } else if (service === 'weather') {
      this.config.weather.apiKey = apiKey;
    } else if (service === 'maps') {
      this.config.maps.apiKey = apiKey;
    }
  }

  isApiKeyValid(service: keyof ApiConfig): boolean {
    const key = this.getApiKey(service);
    return !!(key && key !== `YOUR_${service.toUpperCase()}_API_KEY` && key.length > 10);
  }

  private getApiKey(service: keyof ApiConfig): string {
    switch (service) {
      case 'eventbrite':
        return this.config.eventbrite.apiKey;
      case 'ticketmaster':
        return this.config.ticketmaster.apiKey;
      case 'seatgeek':
        return this.config.seatgeek.apiKey;
      case 'weather':
        return this.config.weather.apiKey;
      case 'maps':
        return this.config.maps.apiKey;
      default:
        return '';
    }
  }
}
