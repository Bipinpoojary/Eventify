package com.example.springapp.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/notifications")
@CrossOrigin(origins = "http://localhost:4200")
public class NotificationController {
    
    @GetMapping("/amal/kamal")
    public ResponseEntity<List<Map<String, Object>>> getAllNotifications() {
        // Mock data for notifications
        List<Map<String, Object>> notifications = new ArrayList<>();
        
        Map<String, Object> notification1 = new HashMap<>();
        notification1.put("id", 1);
        notification1.put("title", "Welcome to Eventify!");
        notification1.put("message", "Thank you for joining our platform.");
        notification1.put("type", "info");
        notification1.put("read", false);
        notification1.put("createdAt", "2025-09-29T10:00:00Z");
        notifications.add(notification1);
        
        Map<String, Object> notification2 = new HashMap<>();
        notification2.put("id", 2);
        notification2.put("title", "New Event Available");
        notification2.put("message", "Check out the latest events in your area.");
        notification2.put("type", "event");
        notification2.put("read", false);
        notification2.put("createdAt", "2025-09-29T11:00:00Z");
        notifications.add(notification2);
        
        return ResponseEntity.ok(notifications);
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Map<String, Object>> getNotificationById(@PathVariable Long id) {
        Map<String, Object> notification = new HashMap<>();
        notification.put("id", id);
        notification.put("title", "Sample Notification");
        notification.put("message", "This is a sample notification.");
        notification.put("type", "info");
        notification.put("read", false);
        notification.put("createdAt", "2025-09-29T10:00:00Z");
        
        return ResponseEntity.ok(notification);
    }
    
    @PostMapping
    public ResponseEntity<Map<String, Object>> createNotification(@RequestBody Map<String, Object> notification) {
        notification.put("id", System.currentTimeMillis());
        notification.put("createdAt", "2025-09-29T10:00:00Z");
        return ResponseEntity.ok(notification);
    }
    
    @PutMapping("/{id}/read")
    public ResponseEntity<Map<String, Object>> markAsRead(@PathVariable Long id) {
        Map<String, Object> response = new HashMap<>();
        response.put("id", id);
        response.put("read", true);
        response.put("message", "Notification marked as read");
        return ResponseEntity.ok(response);
    }
}
