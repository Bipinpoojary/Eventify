package com.example.springapp.service;

import com.example.springapp.model.Event;
import com.example.springapp.repository.EventRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class EventService {

    private final EventRepository repo;

    public EventService(EventRepository repo) { this.repo = repo; }

    public List<Event> getAllEvents() { return repo.findAllWithVenue(); }

    public Optional<Event> getEventById(Long id) { return repo.findById(id); }

    public Event createEvent(Event event) { return repo.save(event); }

    public Event updateEvent(Event event) { return repo.save(event); }

    public void deleteEvent(Long id) { repo.deleteById(id); }

    public List<Event> getByVenue(Long venueId) { return repo.findByVenue_Id(venueId); }

    public List<Event> getByStatus(String status) { return repo.findByStatusIgnoreCase(status); }

    public List<Event> getByCategory(String category) { return repo.findByCategoryIgnoreCase(category); }

    public List<Event> getByTitleLike(String q) { return repo.findByTitleContainingIgnoreCase(q); }

    public List<Event> getByStartRange(LocalDateTime from, LocalDateTime to) { return repo.findByStartTimeBetween(from, to); }

    public List<Event> getByEndRange(LocalDateTime from, LocalDateTime to) { return repo.findByEndTimeBetween(from, to); }

    public List<Event> getUpcoming() { return repo.findUpcoming(LocalDateTime.now()); }

    public List<Event> getPast() { return repo.findPast(LocalDateTime.now()); }

    public List<Event> search(String title, String category, String status, Long venueId,
                              LocalDateTime startFrom, LocalDateTime startTo,
                              LocalDateTime endFrom, LocalDateTime endTo) {
        String t = (title == null || title.isBlank()) ? null : title;
        String c = (category == null || category.isBlank()) ? null : category;
        String s = (status == null || status.isBlank()) ? null : status;
        return repo.search(t, c, s, venueId, startFrom, startTo, endFrom, endTo);
    }
}
