package com.example.springapp.service;

import com.example.springapp.model.Venue;
import com.example.springapp.repository.VenueRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class VenueService {

    private final VenueRepository repo;

    public VenueService(VenueRepository repo) { this.repo = repo; }

    public List<Venue> getAllVenues() { return repo.findAll(); }

    public Optional<Venue> getVenueById(Long id) { return repo.findById(id); }

    public Venue createVenue(Venue venue) { return repo.save(venue); }

    public Venue updateVenue(Venue venue) { return repo.save(venue); }

    public void deleteVenue(Long id) { repo.deleteById(id); }

    public List<Venue> getByCity(String city) { return repo.findByCityIgnoreCase(city); }

    public List<Venue> getByState(String state) { return repo.findByStateIgnoreCase(state); }

    public List<Venue> search(String name, String city, String state) {
        String n = (name == null || name.isBlank()) ? null : name;
        String c = (city == null || city.isBlank()) ? null : city;
        String s = (state == null || state.isBlank()) ? null : state;
        return repo.search(n, c, s);
    }
}
