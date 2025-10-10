# Eventify API Integration Setup Guide

This guide will help you set up real-time event data integration with multiple external APIs.

## 🚀 Quick Start

### 1. Backend Setup (Spring Boot)

#### Required Dependencies
Add these to your `pom.xml`:

```xml
<!-- External API Integration -->
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-webflux</artifactId>
</dependency>
<dependency>
    <groupId>com.fasterxml.jackson.core</groupId>
    <artifactId>jackson-databind</artifactId>
</dependency>
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-cache</artifactId>
</dependency>
<dependency>
    <groupId>com.github.ben-manes.caffeine</groupId>
    <artifactId>caffeine</artifactId>
</dependency>
```

#### Environment Variables
Create a `.env` file or set these environment variables:

```bash
# Eventbrite API
EVENTBRITE_TOKEN=your_eventbrite_token_here

# Ticketmaster API
TICKETMASTER_API_KEY=your_ticketmaster_api_key_here

# SeatGeek API
SEATGEEK_CLIENT_ID=your_seatgeek_client_id_here
SEATGEEK_CLIENT_SECRET=your_seatgeek_client_secret_here

# Google Maps API (optional)
GOOGLE_MAPS_API_KEY=your_google_maps_api_key_here

# OpenWeatherMap API (optional)
OPENWEATHERMAP_API_KEY=your_openweathermap_api_key_here
```

### 2. Frontend Setup (Angular)

The frontend is already configured to work with the new backend APIs. No additional setup required.

## 🔑 API Keys Setup

### Eventbrite API
1. Go to [Eventbrite Developer Portal](https://www.eventbrite.com/platform/api-keys/)
2. Create a new app
3. Get your Private Token
4. Set `EVENTBRITE_TOKEN` environment variable

### Ticketmaster API
1. Go to [Ticketmaster Developer Portal](https://developer.ticketmaster.com/)
2. Create a new app
3. Get your API Key
4. Set `TICKETMASTER_API_KEY` environment variable

### SeatGeek API
1. Go to [SeatGeek Developer Portal](https://platform.seatgeek.com/)
2. Create a new app
3. Get your Client ID and Client Secret
4. Set `SEATGEEK_CLIENT_ID` and `SEATGEEK_CLIENT_SECRET` environment variables

### Google Maps API (Optional)
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Enable Maps JavaScript API
3. Create credentials
4. Set `GOOGLE_MAPS_API_KEY` environment variable

### OpenWeatherMap API (Optional)
1. Go to [OpenWeatherMap API](https://openweathermap.org/api)
2. Sign up for free account
3. Get your API Key
4. Set `OPENWEATHERMAP_API_KEY` environment variable

## 🛠️ Usage

### Backend API Endpoints

#### Get Events from Eventbrite
```http
GET /api/external/eventbrite?location=New York&category=103&pageSize=20
```

#### Get Events from Ticketmaster
```http
GET /api/external/ticketmaster?city=New York&classification=Music&pageSize=20
```

#### Get Events from SeatGeek
```http
GET /api/external/seatgeek?city=New York&type=concert&pageSize=20
```

#### Sync Events from All Sources
```http
POST /api/external/sync?location=New York&category=Music&pageSize=20
```

#### Get Real-time Events
```http
GET /api/external/realtime?location=New York&category=Music&pageSize=10
```

### Frontend Usage

The frontend automatically tries to load real external events first, then falls back to local events if external APIs are not available.

#### Manual API Calls
```typescript
// In your component
constructor(private apiService: ApiService) {}

// Fetch from specific source
this.apiService.fetchEventbriteEvents('New York', '103', 20).subscribe(events => {
  console.log('Eventbrite events:', events);
});

// Sync from all sources
this.apiService.syncExternalEvents('New York', 'Music', 20).subscribe(events => {
  console.log('Synced events:', events);
});

// Get real-time events
this.apiService.getRealTimeExternalEvents('New York', 'Music', 10).subscribe(events => {
  console.log('Real-time events:', events);
});
```

## 🔧 Configuration

### Backend Configuration

#### application.properties
```properties
# External API Configuration
api.eventbrite.token=${EVENTBRITE_TOKEN:}
api.ticketmaster.key=${TICKETMASTER_API_KEY:}
api.seatgeek.client-id=${SEATGEEK_CLIENT_ID:}
api.seatgeek.client-secret=${SEATGEEK_CLIENT_SECRET:}
api.google.maps.key=${GOOGLE_MAPS_API_KEY:}
api.openweathermap.key=${OPENWEATHERMAP_API_KEY:}

# API Rate Limiting
api.rate-limit.requests-per-minute=100
api.rate-limit.burst-capacity=200

# Cache Configuration
spring.cache.type=simple
spring.cache.cache-names=events,venues,external-events
spring.cache.caffeine.spec=maximumSize=1000,expireAfterWrite=5m
```

### Frontend Configuration

#### Environment Files
Update `src/environments/environment.ts`:

```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080/api',
  externalApiUrl: 'http://localhost:8080/api/external',
  enableRealTimeUpdates: true,
  apiConfig: {
    eventbrite: {
      token: 'your_eventbrite_token_here'
    },
    ticketmaster: {
      key: 'your_ticketmaster_api_key_here'
    },
    seatgeek: {
      clientId: 'your_seatgeek_client_id_here',
      clientSecret: 'your_seatgeek_client_secret_here'
    },
    googleMaps: {
      key: 'your_google_maps_api_key_here'
    },
    openWeatherMap: {
      key: 'your_openweathermap_api_key_here'
    }
  }
};
```

## 🚀 Running the Application

### 1. Start Backend
```bash
cd springapp
./mvnw spring-boot:run
```

### 2. Start Frontend
```bash
cd angularapp
npm start
```

### 3. Test API Integration
Visit `http://localhost:4200` and check the browser console for API integration logs.

## 📊 Data Flow

1. **Frontend** requests events from `/api/external/realtime`
2. **Backend** fetches data from multiple external APIs (Eventbrite, Ticketmaster, SeatGeek)
3. **Backend** transforms and normalizes the data
4. **Backend** caches the results
5. **Backend** returns unified event data to frontend
6. **Frontend** displays real events with fallback to mock data

## 🔍 Troubleshooting

### Common Issues

#### 1. API Keys Not Working
- Verify API keys are correctly set in environment variables
- Check API key permissions and quotas
- Ensure API keys are active and not expired

#### 2. CORS Issues
- Backend is configured with `@CrossOrigin(origins = "http://localhost:4200")`
- If using different ports, update CORS configuration

#### 3. Rate Limiting
- APIs have rate limits (typically 100-1000 requests per hour)
- Implement caching to reduce API calls
- Use pagination to limit data requests

#### 4. Data Transformation Issues
- Check console logs for parsing errors
- Verify external API response formats
- Update parsing logic if APIs change

### Debug Mode

Enable debug logging in `application.properties`:
```properties
logging.level.com.example.springapp.service.ExternalEventService=DEBUG
logging.level.com.example.springapp.controller.ExternalEventController=DEBUG
```

## 📈 Performance Optimization

### Caching Strategy
- Events are cached for 5 minutes
- Venues are cached for 1 hour
- External API responses are cached to reduce API calls

### Rate Limiting
- Implemented client-side rate limiting
- Respects external API rate limits
- Automatic retry with exponential backoff

### Data Pagination
- Default page size: 20 events
- Configurable page sizes
- Efficient data loading

## 🔄 Real-time Updates

The system supports real-time event updates through:
- WebSocket connections
- Periodic API polling
- Event-driven updates
- Cache invalidation

## 📝 API Documentation

Once running, visit:
- Swagger UI: `http://localhost:8080/swagger-ui.html`
- API Docs: `http://localhost:8080/v3/api-docs`

## 🆘 Support

For issues or questions:
1. Check the console logs
2. Verify API keys and permissions
3. Test individual API endpoints
4. Review the troubleshooting section

## 🎯 Next Steps

1. **Set up API keys** for the services you want to use
2. **Test the integration** with a small dataset
3. **Configure caching** for better performance
4. **Monitor API usage** to stay within limits
5. **Customize data transformation** for your specific needs

Happy coding! 🚀
