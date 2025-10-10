package com.example.springapp.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/analytics")
@CrossOrigin(origins = "http://localhost:4200")
public class AnalyticsController {
    
    @GetMapping("/dashboard")
    public ResponseEntity<Map<String, Object>> getDashboardMetrics() {
        // Mock data for dashboard analytics
        Map<String, Object> metrics = new HashMap<>();
        
        Map<String, Object> events = new HashMap<>();
        events.put("total", 1250);
        events.put("thisMonth", 89);
        events.put("trending", 15);
        metrics.put("events", events);
        
        Map<String, Object> tickets = new HashMap<>();
        tickets.put("totalSold", 15680);
        tickets.put("thisMonth", 1234);
        tickets.put("revenue", 1250000);
        metrics.put("tickets", tickets);
        
        Map<String, Object> users = new HashMap<>();
        users.put("total", 4560);
        users.put("active", 2340);
        users.put("newThisMonth", 156);
        metrics.put("users", users);
        
        Map<String, Object> revenue = new HashMap<>();
        revenue.put("total", 2500000);
        revenue.put("thisMonth", 180000);
        revenue.put("growth", 12.5);
        metrics.put("revenue", revenue);
        
        return ResponseEntity.ok(metrics);
    }
    
    @GetMapping("/events")
    public ResponseEntity<Map<String, Object>> getEventAnalytics() {
        Map<String, Object> analytics = new HashMap<>();
        analytics.put("totalEvents", 1250);
        analytics.put("publishedEvents", 1100);
        analytics.put("draftEvents", 150);
        analytics.put("cancelledEvents", 25);
        analytics.put("totalViews", 45600);
        analytics.put("totalBookings", 15680);
        analytics.put("conversionRate", 34.4);
        
        return ResponseEntity.ok(analytics);
    }
    
    @GetMapping("/revenue")
    public ResponseEntity<Map<String, Object>> getRevenueAnalytics() {
        Map<String, Object> revenue = new HashMap<>();
        revenue.put("totalRevenue", 2500000);
        revenue.put("thisMonth", 180000);
        revenue.put("lastMonth", 165000);
        revenue.put("growth", 9.1);
        revenue.put("averageTicketPrice", 159.5);
        revenue.put("topEventRevenue", 45000);
        
        return ResponseEntity.ok(revenue);
    }
}
