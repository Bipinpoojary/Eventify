package com.example.springapp.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/event-types")
@CrossOrigin(origins = "http://localhost:4200")
public class EventTypeController {
    
    @GetMapping("/amal/kamal")
    public ResponseEntity<List<Map<String, Object>>> getAllEventTypes() {
        // Mock data for event types
        List<Map<String, Object>> eventTypes = new ArrayList<>();
        
        Map<String, Object> type1 = new HashMap<>();
        type1.put("id", 1);
        type1.put("name", "Concert");
        type1.put("icon", "🎵");
        type1.put("color", "#FF6B6B");
        type1.put("description", "Live music performances");
        type1.put("isTrending", true);
        eventTypes.add(type1);
        
        Map<String, Object> type2 = new HashMap<>();
        type2.put("id", 2);
        type2.put("name", "Festival");
        type2.put("icon", "🎪");
        type2.put("color", "#96CEB4");
        type2.put("description", "Cultural and entertainment festivals");
        type2.put("isTrending", true);
        eventTypes.add(type2);
        
        Map<String, Object> type3 = new HashMap<>();
        type3.put("id", 3);
        type3.put("name", "Party");
        type3.put("icon", "🎉");
        type3.put("color", "#DDA0DD");
        type3.put("description", "Social and celebration events");
        type3.put("isTrending", true);
        eventTypes.add(type3);
        
        return ResponseEntity.ok(eventTypes);
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Map<String, Object>> getEventTypeById(@PathVariable Long id) {
        Map<String, Object> eventType = new HashMap<>();
        eventType.put("id", id);
        eventType.put("name", "Sample Event Type");
        eventType.put("icon", "🎵");
        eventType.put("color", "#FF6B6B");
        eventType.put("description", "Sample description");
        eventType.put("isTrending", false);
        
        return ResponseEntity.ok(eventType);
    }
    
    @PostMapping
    public ResponseEntity<Map<String, Object>> createEventType(@RequestBody Map<String, Object> eventType) {
        eventType.put("id", System.currentTimeMillis());
        return ResponseEntity.ok(eventType);
    }
}
