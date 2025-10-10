package com.example.springapp.service;

import com.example.springapp.model.Event;
import com.example.springapp.model.Venue;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.util.UriComponentsBuilder;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class ExternalEventService {
    
    private final RestTemplate restTemplate;
    private final ObjectMapper objectMapper;
    private final EventService eventService;
    private final VenueService venueService;
    
    @Value("${api.eventbrite.token:}")
    private String eventbriteToken;
    
    @Value("${api.ticketmaster.key:}")
    private String ticketmasterKey;
    
    @Value("${api.seatgeek.client-id:}")
    private String seatgeekClientId;
    
    @Value("${api.seatgeek.client-secret:}")
    private String seatgeekClientSecret;
    
    public ExternalEventService(EventService eventService, VenueService venueService) {
        this.restTemplate = new RestTemplate();
        this.objectMapper = new ObjectMapper();
        this.eventService = eventService;
        this.venueService = venueService;
    }
    
    /**
     * Fetch events from Eventbrite API
     */
    public List<Event> fetchEventbriteEvents(String location, String category, int pageSize) {
        List<Event> events = new ArrayList<>();
        
        if (eventbriteToken.isEmpty()) {
            return events;
        }
        
        try {
            String url = UriComponentsBuilder.fromUriString("https://www.eventbriteapi.com/v3/events/search/")
                    .queryParam("token", eventbriteToken)
                    .queryParam("location.address", location)
                    .queryParam("categories", category)
                    .queryParam("page_size", pageSize)
                    .queryParam("status", "live")
                    .queryParam("order_by", "start_asc")
                    .build()
                    .toUriString();
            
            HttpHeaders headers = new HttpHeaders();
            headers.set("Authorization", "Bearer " + eventbriteToken);
            
            HttpEntity<String> entity = new HttpEntity<>(headers);
            ResponseEntity<String> response = restTemplate.exchange(url, HttpMethod.GET, entity, String.class);
            
            JsonNode root = objectMapper.readTree(response.getBody());
            JsonNode eventsNode = root.path("events");
            
            for (JsonNode eventNode : eventsNode) {
                Event event = parseEventbriteEvent(eventNode);
                if (event != null) {
                    events.add(event);
                }
            }
            
        } catch (Exception e) {
            System.err.println("Error fetching Eventbrite events: " + e.getMessage());
        }
        
        return events;
    }
    
    /**
     * Fetch events from Ticketmaster API
     */
    public List<Event> fetchTicketmasterEvents(String city, String classification, int pageSize) {
        List<Event> events = new ArrayList<>();
        
        if (ticketmasterKey.isEmpty()) {
            return events;
        }
        
        try {
            String url = UriComponentsBuilder.fromUriString("https://app.ticketmaster.com/discovery/v2/events.json")
                    .queryParam("apikey", ticketmasterKey)
                    .queryParam("city", city)
                    .queryParam("classificationName", classification)
                    .queryParam("size", pageSize)
                    .queryParam("sort", "date,asc")
                    .build()
                    .toUriString();
            
            ResponseEntity<String> response = restTemplate.getForEntity(url, String.class);
            JsonNode root = objectMapper.readTree(response.getBody());
            JsonNode eventsNode = root.path("_embedded").path("events");
            
            for (JsonNode eventNode : eventsNode) {
                Event event = parseTicketmasterEvent(eventNode);
                if (event != null) {
                    events.add(event);
                }
            }
            
        } catch (Exception e) {
            System.err.println("Error fetching Ticketmaster events: " + e.getMessage());
        }
        
        return events;
    }
    
    /**
     * Fetch events from SeatGeek API
     */
    public List<Event> fetchSeatgeekEvents(String city, String type, int pageSize) {
        List<Event> events = new ArrayList<>();
        
        if (seatgeekClientId.isEmpty() || seatgeekClientSecret.isEmpty()) {
            return events;
        }
        
        try {
            String url = UriComponentsBuilder.fromUriString("https://api.seatgeek.com/2/events")
                    .queryParam("client_id", seatgeekClientId)
                    .queryParam("client_secret", seatgeekClientSecret)
                    .queryParam("venue.city", city)
                    .queryParam("type", type)
                    .queryParam("per_page", pageSize)
                    .queryParam("sort", "datetime.asc")
                    .build()
                    .toUriString();
            
            ResponseEntity<String> response = restTemplate.getForEntity(url, String.class);
            JsonNode root = objectMapper.readTree(response.getBody());
            JsonNode eventsNode = root.path("events");
            
            for (JsonNode eventNode : eventsNode) {
                Event event = parseSeatgeekEvent(eventNode);
                if (event != null) {
                    events.add(event);
                }
            }
            
        } catch (Exception e) {
            System.err.println("Error fetching SeatGeek events: " + e.getMessage());
        }
        
        return events;
    }
    
    /**
     * Sync external events to database
     */
    public List<Event> syncExternalEvents(String location, String category, int pageSize) {
        List<Event> allEvents = new ArrayList<>();
        
        // Fetch from all sources
        allEvents.addAll(fetchEventbriteEvents(location, category, pageSize));
        allEvents.addAll(fetchTicketmasterEvents(location, category, pageSize));
        allEvents.addAll(fetchSeatgeekEvents(location, category, pageSize));
        
        // Save to database
        List<Event> savedEvents = new ArrayList<>();
        for (Event event : allEvents) {
            try {
                // Check if event already exists
                Optional<Event> existingEvent = eventService.getEventById(event.getId());
                if (existingEvent.isEmpty()) {
                    Event savedEvent = eventService.createEvent(event);
                    savedEvents.add(savedEvent);
                }
            } catch (Exception e) {
                System.err.println("Error saving event: " + e.getMessage());
            }
        }
        
        return savedEvents;
    }
    
    private Event parseEventbriteEvent(JsonNode eventNode) {
        try {
            Event event = new Event();
            
            // Basic event info
            event.setTitle(eventNode.path("name").path("text").asText());
            event.setDescription(eventNode.path("description").path("text").asText());
            
            // Dates
            String startDate = eventNode.path("start").path("utc").asText();
            String endDate = eventNode.path("end").path("utc").asText();
            
            if (!startDate.isEmpty()) {
                event.setStartTime(LocalDateTime.parse(startDate, DateTimeFormatter.ISO_DATE_TIME));
            }
            if (!endDate.isEmpty()) {
                event.setEndTime(LocalDateTime.parse(endDate, DateTimeFormatter.ISO_DATE_TIME));
            }
            
            // Category
            JsonNode categoryNode = eventNode.path("category_id");
            if (!categoryNode.isMissingNode()) {
                event.setCategory(mapEventbriteCategory(categoryNode.asText()));
            }
            
            // Status
            event.setStatus("published");
            
            // Banner URL
            JsonNode logoNode = eventNode.path("logo");
            if (!logoNode.isMissingNode()) {
                event.setBannerUrl(logoNode.path("url").asText());
            }
            
            // Venue
            JsonNode venueNode = eventNode.path("venue");
            if (!venueNode.isMissingNode()) {
                Venue venue = parseEventbriteVenue(venueNode);
                if (venue != null) {
                    event.setVenue(venue);
                }
            }
            
            return event;
            
        } catch (Exception e) {
            System.err.println("Error parsing Eventbrite event: " + e.getMessage());
            return null;
        }
    }
    
    private Event parseTicketmasterEvent(JsonNode eventNode) {
        try {
            Event event = new Event();
            
            // Basic event info
            event.setTitle(eventNode.path("name").asText());
            event.setDescription(eventNode.path("info").asText());
            
            // Dates
            JsonNode datesNode = eventNode.path("dates").path("start");
            String startDate = datesNode.path("dateTime").asText();
            
            if (!startDate.isEmpty()) {
                event.setStartTime(LocalDateTime.parse(startDate, DateTimeFormatter.ISO_DATE_TIME));
            }
            
            // Category
            JsonNode classificationsNode = eventNode.path("classifications");
            if (classificationsNode.isArray() && classificationsNode.size() > 0) {
                String genre = classificationsNode.get(0).path("genre").path("name").asText();
                event.setCategory(mapTicketmasterCategory(genre));
            }
            
            // Status
            event.setStatus("published");
            
            // Banner URL
            JsonNode imagesNode = eventNode.path("images");
            if (imagesNode.isArray() && imagesNode.size() > 0) {
                event.setBannerUrl(imagesNode.get(0).path("url").asText());
            }
            
            // Venue
            JsonNode venueNode = eventNode.path("_embedded").path("venues");
            if (venueNode.isArray() && venueNode.size() > 0) {
                Venue venue = parseTicketmasterVenue(venueNode.get(0));
                if (venue != null) {
                    event.setVenue(venue);
                }
            }
            
            return event;
            
        } catch (Exception e) {
            System.err.println("Error parsing Ticketmaster event: " + e.getMessage());
            return null;
        }
    }
    
    private Event parseSeatgeekEvent(JsonNode eventNode) {
        try {
            Event event = new Event();
            
            // Basic event info
            event.setTitle(eventNode.path("title").asText());
            event.setDescription(eventNode.path("description").asText());
            
            // Dates
            String startDate = eventNode.path("datetime_utc").asText();
            if (!startDate.isEmpty()) {
                event.setStartTime(LocalDateTime.parse(startDate, DateTimeFormatter.ISO_DATE_TIME));
            }
            
            // Category
            String type = eventNode.path("type").asText();
            event.setCategory(mapSeatgeekCategory(type));
            
            // Status
            event.setStatus("published");
            
            // Banner URL
            event.setBannerUrl(eventNode.path("performers").path(0).path("image").asText());
            
            // Venue
            JsonNode venueNode = eventNode.path("venue");
            if (!venueNode.isMissingNode()) {
                Venue venue = parseSeatgeekVenue(venueNode);
                if (venue != null) {
                    event.setVenue(venue);
                }
            }
            
            return event;
            
        } catch (Exception e) {
            System.err.println("Error parsing SeatGeek event: " + e.getMessage());
            return null;
        }
    }
    
    private Venue parseEventbriteVenue(JsonNode venueNode) {
        try {
            Venue venue = new Venue();
            venue.setName(venueNode.path("name").asText());
            venue.setAddressLine1(venueNode.path("address").path("address_1").asText());
            venue.setCity(venueNode.path("address").path("city").asText());
            venue.setState(venueNode.path("address").path("region").asText());
            venue.setPincode(venueNode.path("address").path("postal_code").asText());
            venue.setCapacity(venueNode.path("capacity").asInt());
            
            return venueService.createVenue(venue);
        } catch (Exception e) {
            System.err.println("Error parsing Eventbrite venue: " + e.getMessage());
            return null;
        }
    }
    
    private Venue parseTicketmasterVenue(JsonNode venueNode) {
        try {
            Venue venue = new Venue();
            venue.setName(venueNode.path("name").asText());
            venue.setAddressLine1(venueNode.path("address").path("line1").asText());
            venue.setCity(venueNode.path("city").path("name").asText());
            venue.setState(venueNode.path("state").path("name").asText());
            venue.setPincode(venueNode.path("postalCode").asText());
            
            return venueService.createVenue(venue);
        } catch (Exception e) {
            System.err.println("Error parsing Ticketmaster venue: " + e.getMessage());
            return null;
        }
    }
    
    private Venue parseSeatgeekVenue(JsonNode venueNode) {
        try {
            Venue venue = new Venue();
            venue.setName(venueNode.path("name").asText());
            venue.setAddressLine1(venueNode.path("address").asText());
            venue.setCity(venueNode.path("city").asText());
            venue.setState(venueNode.path("state").asText());
            venue.setPincode(venueNode.path("postal_code").asText());
            venue.setCapacity(venueNode.path("capacity").asInt());
            
            return venueService.createVenue(venue);
        } catch (Exception e) {
            System.err.println("Error parsing SeatGeek venue: " + e.getMessage());
            return null;
        }
    }
    
    private String mapEventbriteCategory(String categoryId) {
        // Map Eventbrite category IDs to our categories
        switch (categoryId) {
            case "103": return "Music";
            case "104": return "Business";
            case "105": return "Science & Technology";
            case "106": return "Health";
            case "107": return "Sports & Fitness";
            case "108": return "Travel & Outdoor";
            case "109": return "Charity & Causes";
            case "110": return "Religion & Spirituality";
            case "111": return "Community & Culture";
            case "112": return "Arts";
            case "113": return "Film, Media & Entertainment";
            case "114": return "Fashion & Beauty";
            case "115": return "Food & Drink";
            case "116": return "Government & Politics";
            case "117": return "Family & Education";
            case "118": return "Hobbies & Special Interest";
            case "119": return "Other";
            default: return "Other";
        }
    }
    
    private String mapTicketmasterCategory(String genre) {
        // Map Ticketmaster genres to our categories
        switch (genre.toLowerCase()) {
            case "music": return "Music";
            case "sports": return "Sports";
            case "arts & theatre": return "Arts";
            case "film": return "Film";
            case "miscellaneous": return "Other";
            default: return "Other";
        }
    }
    
    private String mapSeatgeekCategory(String type) {
        // Map SeatGeek types to our categories
        switch (type.toLowerCase()) {
            case "concert": return "Music";
            case "sports": return "Sports";
            case "theater": return "Arts";
            case "comedy": return "Entertainment";
            case "family": return "Family";
            default: return "Other";
        }
    }
}
