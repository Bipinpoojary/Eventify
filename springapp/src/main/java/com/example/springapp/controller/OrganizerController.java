package com.example.springapp.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/organizers")
@CrossOrigin(origins = "http://localhost:4200")
public class OrganizerController {
    
    @GetMapping("/amal/kamal")
    public ResponseEntity<List<Map<String, Object>>> getAllOrganizers() {
        // Mock data for organizers
        List<Map<String, Object>> organizers = new ArrayList<>();
        
        Map<String, Object> organizer1 = new HashMap<>();
        organizer1.put("id", 1);
        organizer1.put("name", "Sunburn Events");
        organizer1.put("email", "contact@sunburn.com");
        organizer1.put("phone", "+91-9876543210");
        organizer1.put("website", "https://sunburn.in");
        organizer1.put("description", "India's premier electronic music festival organizer");
        organizer1.put("logo", "https://example.com/sunburn-logo.jpg");
        organizer1.put("verified", true);
        organizer1.put("rating", 4.8);
        organizer1.put("totalEvents", 150);
        organizer1.put("status", "active");
        organizer1.put("createdAt", "2020-01-01T00:00:00Z");
        organizer1.put("updatedAt", "2025-09-29T10:00:00Z");
        organizers.add(organizer1);
        
        Map<String, Object> organizer2 = new HashMap<>();
        organizer2.put("id", 2);
        organizer2.put("name", "BOHO Events");
        organizer2.put("email", "info@bohoevents.com");
        organizer2.put("phone", "+91-9876543211");
        organizer2.put("website", "https://bohoevents.com");
        organizer2.put("description", "Luxury event planning and management");
        organizer2.put("logo", "https://example.com/boho-logo.jpg");
        organizer2.put("verified", true);
        organizer2.put("rating", 4.6);
        organizer2.put("totalEvents", 75);
        organizer2.put("status", "active");
        organizer2.put("createdAt", "2021-01-01T00:00:00Z");
        organizer2.put("updatedAt", "2025-09-29T10:00:00Z");
        organizers.add(organizer2);
        
        return ResponseEntity.ok(organizers);
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Map<String, Object>> getOrganizerById(@PathVariable Long id) {
        Map<String, Object> organizer = new HashMap<>();
        organizer.put("id", id);
        organizer.put("name", "Sample Organizer");
        organizer.put("email", "sample@organizer.com");
        organizer.put("phone", "+91-9876543210");
        organizer.put("website", "https://sampleorganizer.com");
        organizer.put("description", "Sample organizer description");
        organizer.put("logo", "https://example.com/sample-logo.jpg");
        organizer.put("verified", false);
        organizer.put("rating", 4.0);
        organizer.put("totalEvents", 10);
        organizer.put("status", "active");
        organizer.put("createdAt", "2025-01-01T00:00:00Z");
        organizer.put("updatedAt", "2025-09-29T10:00:00Z");
        
        return ResponseEntity.ok(organizer);
    }
    
    @PostMapping
    public ResponseEntity<Map<String, Object>> createOrganizer(@RequestBody Map<String, Object> organizer) {
        organizer.put("id", System.currentTimeMillis());
        organizer.put("createdAt", "2025-09-29T10:00:00Z");
        organizer.put("updatedAt", "2025-09-29T10:00:00Z");
        return ResponseEntity.ok(organizer);
    }
}
