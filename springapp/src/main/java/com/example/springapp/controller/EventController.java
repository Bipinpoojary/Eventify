package com.example.springapp.controller;

import com.example.springapp.model.Event;
import com.example.springapp.service.EventService;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/events")
public class EventController {
    private final EventService service;

    public EventController(EventService service) { this.service = service; }

    @GetMapping
    public List<Event> getAllEvents() { return service.getAllEvents(); }

    @GetMapping("/{id}")
    public ResponseEntity<Event> getEventById(@PathVariable Long id) {
        return service.getEventById(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/venue/{venueId}") public List<Event> getByVenue(@PathVariable Long venueId) { return service.getByVenue(venueId); }
    @GetMapping("/status/{status}") public List<Event> getByStatus(@PathVariable String status) { return service.getByStatus(status); }
    @GetMapping("/category/{category}") public List<Event> getByCategory(@PathVariable String category) { return service.getByCategory(category); }
    @GetMapping("/title") public List<Event> getByTitleLike(@RequestParam("q") String q) { return service.getByTitleLike(q); }

    @GetMapping("/start-range")
    public List<Event> getByStartRange(@RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime from,
                                       @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime to) {
        return service.getByStartRange(from, to);
    }

    @GetMapping("/end-range")
    public List<Event> getByEndRange(@RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime from,
                                     @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime to) {
        return service.getByEndRange(from, to);
    }

    @GetMapping("/upcoming") public List<Event> getUpcoming() { return service.getUpcoming(); }
    @GetMapping("/past") public List<Event> getPast() { return service.getPast(); }

    @GetMapping("/search")
    public List<Event> search(@RequestParam(required = false) String title,
                              @RequestParam(required = false) String category,
                              @RequestParam(required = false) String status,
                              @RequestParam(required = false) Long venueId,
                              @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime startFrom,
                              @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime startTo,
                              @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime endFrom,
                              @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime endTo) {
        return service.search(title, category, status, venueId, startFrom, startTo, endFrom, endTo);
    }

    @PostMapping
    public Event createEvent(@RequestBody Event event) { return service.createEvent(event); }

    @PutMapping("/{id}")
    public ResponseEntity<Event> updateEvent(@PathVariable Long id, @RequestBody Event event) {
        return service.getEventById(id).map(existingEvent -> {
            existingEvent.setTitle(event.getTitle());
            existingEvent.setCategory(event.getCategory());
            existingEvent.setDescription(event.getDescription());
            existingEvent.setStartTime(event.getStartTime());
            existingEvent.setEndTime(event.getEndTime());
            existingEvent.setVenue(event.getVenue());
            existingEvent.setStatus(event.getStatus());
            existingEvent.setBannerUrl(event.getBannerUrl());
            return ResponseEntity.ok(service.updateEvent(existingEvent));
        }).orElse(ResponseEntity.notFound().build());
    }

    @PatchMapping("/{id}")
    public ResponseEntity<Event> patchEvent(@PathVariable Long id, @RequestBody Event patch) {
        return service.getEventById(id).map(e -> {
            if (patch.getTitle() != null) e.setTitle(patch.getTitle());
            if (patch.getCategory() != null) e.setCategory(patch.getCategory());
            if (patch.getDescription() != null) e.setDescription(patch.getDescription());
            if (patch.getStartTime() != null) e.setStartTime(patch.getStartTime());
            if (patch.getEndTime() != null) e.setEndTime(patch.getEndTime());
            if (patch.getVenue() != null) e.setVenue(patch.getVenue());
            if (patch.getStatus() != null) e.setStatus(patch.getStatus());
            if (patch.getBannerUrl() != null) e.setBannerUrl(patch.getBannerUrl());
            return ResponseEntity.ok(service.updateEvent(e));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteEvent(@PathVariable Long id) {
        try {
            service.deleteEvent(id);
            return ResponseEntity.noContent().build();
        } catch (Exception e) {
            System.err.println("Error deleting event: " + e.getMessage());
            return ResponseEntity.status(500).build();
        }
    }
}
