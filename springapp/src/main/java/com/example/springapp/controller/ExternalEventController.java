package com.example.springapp.controller;

import com.example.springapp.model.Event;
import com.example.springapp.service.ExternalEventService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/external")
@CrossOrigin(origins = "http://localhost:4200")
public class ExternalEventController {
    
    private final ExternalEventService externalEventService;
    
    public ExternalEventController(ExternalEventService externalEventService) {
        this.externalEventService = externalEventService;
    }
    
    /**
     * Fetch events from Eventbrite
     */
    @GetMapping("/eventbrite")
    public ResponseEntity<List<Event>> getEventbriteEvents(
            @RequestParam(defaultValue = "New York") String location,
            @RequestParam(defaultValue = "103") String category,
            @RequestParam(defaultValue = "20") int pageSize) {
        
        List<Event> events = externalEventService.fetchEventbriteEvents(location, category, pageSize);
        return ResponseEntity.ok(events);
    }
    
    /**
     * Fetch events from Ticketmaster
     */
    @GetMapping("/ticketmaster")
    public ResponseEntity<List<Event>> getTicketmasterEvents(
            @RequestParam(defaultValue = "New York") String city,
            @RequestParam(defaultValue = "Music") String classification,
            @RequestParam(defaultValue = "20") int pageSize) {
        
        List<Event> events = externalEventService.fetchTicketmasterEvents(city, classification, pageSize);
        return ResponseEntity.ok(events);
    }
    
    /**
     * Fetch events from SeatGeek
     */
    @GetMapping("/seatgeek")
    public ResponseEntity<List<Event>> getSeatgeekEvents(
            @RequestParam(defaultValue = "New York") String city,
            @RequestParam(defaultValue = "concert") String type,
            @RequestParam(defaultValue = "20") int pageSize) {
        
        List<Event> events = externalEventService.fetchSeatgeekEvents(city, type, pageSize);
        return ResponseEntity.ok(events);
    }
    
    /**
     * Sync events from all external sources
     */
    @PostMapping("/sync")
    public ResponseEntity<List<Event>> syncExternalEvents(
            @RequestParam(defaultValue = "New York") String location,
            @RequestParam(defaultValue = "Music") String category,
            @RequestParam(defaultValue = "20") int pageSize) {
        
        List<Event> events = externalEventService.syncExternalEvents(location, category, pageSize);
        return ResponseEntity.ok(events);
    }
    
    /**
     * Get real-time event data from all sources
     */
    @GetMapping("/realtime")
    public ResponseEntity<List<Event>> getRealTimeEvents(
            @RequestParam(defaultValue = "New York") String location,
            @RequestParam(defaultValue = "Music") String category,
            @RequestParam(defaultValue = "10") int pageSize) {
        
        List<Event> events = externalEventService.syncExternalEvents(location, category, pageSize);
        return ResponseEntity.ok(events);
    }
}
