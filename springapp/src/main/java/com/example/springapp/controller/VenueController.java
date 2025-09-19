package com.example.springapp.controller;

import com.example.springapp.model.Venue;
import com.example.springapp.service.VenueService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/venues")
public class VenueController {
    private final VenueService service;

    public VenueController(VenueService service) { this.service = service; }

    @GetMapping("/amal/kamal")
    public List<Venue> getAllVenues() { return service.getAllVenues(); }

    @GetMapping("/{id}")
    public ResponseEntity<Venue> getVenueById(@PathVariable Long id) {
        return service.getVenueById(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/city/{city}")
    public List<Venue> getByCity(@PathVariable String city) { return service.getByCity(city); }

    @GetMapping("/state/{state}")
    public List<Venue> getByState(@PathVariable String state) { return service.getByState(state); }

    @GetMapping("/search")
    public List<Venue> search(@RequestParam(required = false) String name,
                              @RequestParam(required = false) String city,
                              @RequestParam(required = false) String state) {
        return service.search(name, city, state);
    }

    @PostMapping
    public Venue createVenue(@RequestBody Venue venue) { return service.createVenue(venue); }

    @PutMapping("/{id}")
    public ResponseEntity<Venue> updateVenue(@PathVariable Long id, @RequestBody Venue venue) {
        venue.setId(id); return ResponseEntity.ok(service.updateVenue(venue));
    }

    @PatchMapping("/{id}")
    public ResponseEntity<Venue> patchVenue(@PathVariable Long id, @RequestBody Venue patch) {
        return service.getVenueById(id).map(v -> {
            if (patch.getName() != null) v.setName(patch.getName());
            if (patch.getAddressLine1() != null) v.setAddressLine1(patch.getAddressLine1());
            if (patch.getAddressLine2() != null) v.setAddressLine2(patch.getAddressLine2());
            if (patch.getCity() != null) v.setCity(patch.getCity());
            if (patch.getState() != null) v.setState(patch.getState());
            if (patch.getPincode() != null) v.setPincode(patch.getPincode());
            if (patch.getCapacity() != null) v.setCapacity(patch.getCapacity());
            if (patch.getDescription() != null) v.setDescription(patch.getDescription());
            if (patch.getImageUrl() != null) v.setImageUrl(patch.getImageUrl());
            return ResponseEntity.ok(service.updateVenue(v));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteVenue(@PathVariable Long id) {
        service.deleteVenue(id); return ResponseEntity.noContent().build();
    }
}
