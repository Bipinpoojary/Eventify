package com.example.springapp.service;

import com.example.springapp.model.Booking;
import com.example.springapp.repository.BookingRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class BookingService {

    private final BookingRepository repo;

    public BookingService(BookingRepository repo) { this.repo = repo; }

    public List<Booking> getAllBookings() { return repo.findAll(); }

    public Optional<Booking> getBookingById(Long id) { return repo.findById(id); }

    public Booking createBooking(Booking booking) { return repo.save(booking); }

    public Booking updateBooking(Booking booking) { return repo.save(booking); }

    public void deleteBooking(Long id) { repo.deleteById(id); }

    public List<Booking> getByUser(Long userId) { return repo.findByUser_Id(userId); }

    public List<Booking> getByEvent(Long eventId) { return repo.findByEvent_Id(eventId); }

    public List<Booking> getByTicket(Long ticketId) { return repo.findByTicket_Id(ticketId); }

    public List<Booking> getByStatus(String status) { return repo.findByStatusIgnoreCase(status); }

    public List<Booking> getByCreatedAtRange(LocalDateTime from, LocalDateTime to) { return repo.findByCreatedAtBetween(from, to); }

    public List<Booking> search(Long userId, Long eventId, Long ticketId, String status,
                                Integer minQty, Integer maxQty, Double minTotal, Double maxTotal,
                                LocalDateTime createdFrom, LocalDateTime createdTo) {
        String s = (status == null || status.isBlank()) ? null : status;
        return repo.search(userId, eventId, ticketId, s, minQty, maxQty, minTotal, maxTotal, createdFrom, createdTo);
    }
}
