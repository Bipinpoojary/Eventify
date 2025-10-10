export const environment = {
  production: true,
  
  // Backend API Configuration - Update with your production API URL
  apiUrl: 'https://api.yourdomain.com/api',
  
  // API Keys - Replace with your actual API keys
  eventbriteApiKey: 'CP4QTSWI5CSSBQW7HACX',
  eventbriteClientId: 'CP4QTSWI5CSSBQW7HACX',
  ticketmasterApiKey: 'SF1dHB5BB2OdFerDs6ccNpsveSt9ioiG',
  seatgeekApiKey: 'YOUR_SEATGEEK_API_KEY',
  weatherApiKey: 'ed744a0af05e5d7d01cc8ac09635d7ba',
  mapsApiKey: 'AIzaSyCYDY25tUzQy6Q9F3vMTBPjRTIfYK7tANw',
  
  // API Configuration
  apiConfig: {
    enableRealTimeUpdates: true,
    refreshInterval: 60000, // 1 minute in production
    cacheTimeout: 600000, // 10 minutes
    maxRetries: 3,
    timeout: 15000 // 15 seconds
  },
  
  // WebSocket Configuration
  websocket: {
    enabled: true,
    url: 'wss://your-production-websocket-server.com/events',
    reconnectInterval: 5000,
    maxReconnectAttempts: 5
  }
};
