package com.example.springapp.config;

import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.client.RestTemplate;
import org.springframework.cache.CacheManager;
import org.springframework.cache.concurrent.ConcurrentMapCacheManager;

@Configuration
public class ExternalApiConfig {
    
    @Bean
    public RestTemplate restTemplate() {
        return new RestTemplate();
    }
    
    @Bean
    public CacheManager cacheManager() {
        return new ConcurrentMapCacheManager("events", "venues", "external-events");
    }
    
    @ConfigurationProperties(prefix = "api")
    public static class ApiProperties {
        private Eventbrite eventbrite = new Eventbrite();
        private Ticketmaster ticketmaster = new Ticketmaster();
        private Seatgeek seatgeek = new Seatgeek();
        private Google google = new Google();
        private Openweathermap openweathermap = new Openweathermap();
        
        // Getters and setters
        public Eventbrite getEventbrite() { return eventbrite; }
        public void setEventbrite(Eventbrite eventbrite) { this.eventbrite = eventbrite; }
        
        public Ticketmaster getTicketmaster() { return ticketmaster; }
        public void setTicketmaster(Ticketmaster ticketmaster) { this.ticketmaster = ticketmaster; }
        
        public Seatgeek getSeatgeek() { return seatgeek; }
        public void setSeatgeek(Seatgeek seatgeek) { this.seatgeek = seatgeek; }
        
        public Google getGoogle() { return google; }
        public void setGoogle(Google google) { this.google = google; }
        
        public Openweathermap getOpenweathermap() { return openweathermap; }
        public void setOpenweathermap(Openweathermap openweathermap) { this.openweathermap = openweathermap; }
        
        public static class Eventbrite {
            private String token;
            
            public String getToken() { return token; }
            public void setToken(String token) { this.token = token; }
        }
        
        public static class Ticketmaster {
            private String key;
            
            public String getKey() { return key; }
            public void setKey(String key) { this.key = key; }
        }
        
        public static class Seatgeek {
            private String clientId;
            private String clientSecret;
            
            public String getClientId() { return clientId; }
            public void setClientId(String clientId) { this.clientId = clientId; }
            
            public String getClientSecret() { return clientSecret; }
            public void setClientSecret(String clientSecret) { this.clientSecret = clientSecret; }
        }
        
        public static class Google {
            private Maps maps = new Maps();
            
            public Maps getMaps() { return maps; }
            public void setMaps(Maps maps) { this.maps = maps; }
            
            public static class Maps {
                private String key;
                
                public String getKey() { return key; }
                public void setKey(String key) { this.key = key; }
            }
        }
        
        public static class Openweathermap {
            private String key;
            
            public String getKey() { return key; }
            public void setKey(String key) { this.key = key; }
        }
    }
}
