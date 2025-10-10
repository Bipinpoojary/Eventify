# API Integration Guide for EventIfy

This guide explains how to set up and use the real-time API integration features in EventIfy.

## 🚀 Features

- **Multi-API Integration**: Eventbrite, Ticketmaster, SeatGeek
- **Real-time Data**: Live event updates via WebSocket
- **Weather Integration**: OpenWeatherMap for event locations
- **Maps Integration**: Google Maps for location services
- **Caching System**: Intelligent data caching and refresh
- **API Key Management**: Secure API key configuration

## 📋 Prerequisites

Before using the real-time features, you need to obtain API keys from the following services:

### 1. Eventbrite API
- **Website**: https://www.eventbrite.com/platform/api-keys/
- **Required**: API Key + Client ID
- **Rate Limit**: 1000 requests/hour
- **Features**: Event search, venue data, categories

### 2. Ticketmaster API
- **Website**: https://developer.ticketmaster.com/
- **Required**: API Key
- **Rate Limit**: 5000 requests/day
- **Features**: Event discovery, venue information

### 3. SeatGeek API
- **Website**: https://platform.seatgeek.com/
- **Required**: Client ID
- **Rate Limit**: 1000 requests/hour
- **Features**: Event listings, performer data

### 4. OpenWeatherMap API
- **Website**: https://openweathermap.org/api
- **Required**: API Key
- **Rate Limit**: 1000 calls/day (free tier)
- **Features**: Current weather, forecasts

### 5. Google Maps API
- **Website**: https://developers.google.com/maps/documentation/javascript/get-api-key
- **Required**: API Key
- **Rate Limit**: Varies by usage
- **Features**: Maps, geocoding, places

## ⚙️ Configuration

### Step 1: Set Environment Variables

Create or update `src/environments/environment.ts`:

```typescript
export const environment = {
  production: false,
  // Replace with your actual API keys
  eventbriteApiKey: 'YOUR_EVENTBRITE_API_KEY',
  eventbriteClientId: 'YOUR_EVENTBRITE_CLIENT_ID',
  ticketmasterApiKey: 'YOUR_TICKETMASTER_API_KEY',
  seatgeekApiKey: 'YOUR_SEATGEEK_API_KEY',
  weatherApiKey: 'YOUR_OPENWEATHER_API_KEY',
  mapsApiKey: 'YOUR_GOOGLE_MAPS_API_KEY',
  
  // API Configuration
  apiConfig: {
    enableRealTimeUpdates: true,
    refreshInterval: 30000, // 30 seconds
    cacheTimeout: 300000, // 5 minutes
    maxRetries: 3,
    timeout: 10000 // 10 seconds
  }
};
```

### Step 2: Configure API Keys via UI

1. Navigate to `/user/api-keys` in your application
2. Enter your API keys in the form
3. Test each API key using the "Test" buttons
4. Save the configuration

### Step 3: Enable Real-time Updates

The real-time updates are automatically enabled when valid API keys are configured. You can toggle this feature in the API Key Manager.

## 🔧 Usage

### Basic Event Search with Real-time Data

```typescript
import { RealtimeDataService } from './service/realtime-data.service';

constructor(private realtimeDataService: RealtimeDataService) {}

// Search for events
searchEvents() {
  const params = {
    query: 'music concert',
    location: 'New York',
    category: 'Music',
    startDate: new Date().toISOString(),
    endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    limit: 20
  };

  this.realtimeDataService.searchAllEvents(params).subscribe({
    next: (events) => {
      console.log('Real-time events:', events);
    },
    error: (error) => {
      console.error('Error fetching events:', error);
    }
  });
}
```

### Using the Enhanced API Service

```typescript
import { ApiService } from './service/api.service';

constructor(private apiService: ApiService) {}

// Search events with real-time data
searchEventsWithRealTime() {
  const params = {
    query: 'tech conference',
    location: 'San Francisco',
    category: 'Technology'
  };

  this.apiService.searchEventsWithRealTimeData(params).subscribe(events => {
    console.log('Combined local and real-time events:', events);
  });
}

// Get only external API events
searchExternalEvents() {
  const params = {
    query: 'sports',
    location: 'Los Angeles'
  };

  this.apiService.searchExternalEvents(params).subscribe(events => {
    console.log('External API events:', events);
  });
}
```

### WebSocket Real-time Updates

```typescript
import { WebSocketService } from './service/websocket.service';

constructor(private websocketService: WebSocketService) {}

// Subscribe to real-time updates
ngOnInit() {
  // Subscribe to event updates
  this.websocketService.subscribeToEventUpdates().subscribe(message => {
    console.log('Event update received:', message.data);
  });

  // Subscribe to price updates
  this.websocketService.subscribeToPriceUpdates().subscribe(message => {
    console.log('Price update received:', message.data);
  });

  // Request updates for specific events
  this.websocketService.requestEventUpdates(['event1', 'event2']);
}
```

## 📊 Data Models

### RealTimeEventData

```typescript
interface RealTimeEventData {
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
```

## 🔄 Caching System

The system includes intelligent caching to optimize API usage:

- **Cache Duration**: 5 minutes (configurable)
- **Auto-refresh**: Every 30 seconds (configurable)
- **Cache Keys**: Based on search parameters
- **Memory Management**: Automatic cleanup of expired cache

## 🛡️ Error Handling

The system includes comprehensive error handling:

- **API Failures**: Automatic retry with exponential backoff
- **Rate Limiting**: Intelligent request throttling
- **Network Issues**: Graceful degradation
- **Invalid Keys**: Clear error messages and guidance

## 📈 Performance Optimization

### Request Optimization
- **Parallel Requests**: Multiple APIs called simultaneously
- **Request Batching**: Grouped API calls where possible
- **Smart Caching**: Avoid redundant API calls

### Memory Management
- **Subscription Cleanup**: Automatic unsubscribe on component destroy
- **Cache Cleanup**: Regular cleanup of expired cache entries
- **Lazy Loading**: Load data only when needed

## 🔧 Troubleshooting

### Common Issues

1. **API Key Not Working**
   - Verify the key is correct
   - Check if the key has proper permissions
   - Ensure the key is not expired

2. **No Data Returned**
   - Check if the search parameters are valid
   - Verify the location format
   - Check if there are events in the specified date range

3. **Rate Limit Exceeded**
   - Wait for the rate limit to reset
   - Reduce the frequency of requests
   - Consider upgrading your API plan

4. **WebSocket Connection Issues**
   - Check if WebSocket is enabled in environment
   - Verify the WebSocket URL is correct
   - Check network connectivity

### Debug Mode

Enable debug logging by setting:

```typescript
// In environment.ts
apiConfig: {
  enableDebugLogging: true
}
```

## 📚 API Documentation Links

- [Eventbrite API Documentation](https://www.eventbrite.com/platform/api-keys/)
- [Ticketmaster API Documentation](https://developer.ticketmaster.com/products-and-docs/apis/getting-started/)
- [SeatGeek API Documentation](https://platform.seatgeek.com/)
- [OpenWeatherMap API Documentation](https://openweathermap.org/api)
- [Google Maps API Documentation](https://developers.google.com/maps/documentation/javascript/get-api-key)

## 🚀 Advanced Features

### Custom API Integration

To add a new API integration:

1. Add the API configuration to `ApiConfigService`
2. Create methods in `RealtimeDataService`
3. Add data transformation methods
4. Update the UI components

### Webhook Integration

For real-time updates, you can set up webhooks:

1. Configure webhook endpoints in your API provider
2. Set up a webhook receiver service
3. Connect to the WebSocket service for real-time updates

## 📝 License

This integration system is part of the EventIfy project. Please refer to the main project license for usage terms.

## 🤝 Support

For support with API integration:

1. Check the troubleshooting section
2. Review the API documentation
3. Check the browser console for errors
4. Contact the development team

---

**Happy Event Managing! 🎉**
