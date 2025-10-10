export const environment = {
  production: false,
  
  // Backend API Configuration
  apiUrl: 'http://localhost:8094/api',
  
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
    refreshInterval: 30000, // 30 seconds
    cacheTimeout: 300000, // 5 minutes
    maxRetries: 3,
    timeout: 10000 // 10 seconds
  },
  
  // WebSocket Configuration
  websocket: {
    enabled: false, // Disabled to prevent connection errors
    url: 'wss://your-websocket-server.com/events',
    reconnectInterval: 5000,
    maxReconnectAttempts: 5
  }
};
