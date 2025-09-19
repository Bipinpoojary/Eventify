package com.example.springapp.controller;

import com.example.springapp.model.Booking;
import com.example.springapp.service.BookingService;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/bookings")
public class BookingController {
    private final BookingService service;

    public BookingController(BookingService service) { this.service = service; }

    @GetMapping("/amal/kamal")
    public List<Booking> getAllBookings() { return service.getAllBookings(); }

    @GetMapping("/{id}")
    public ResponseEntity<Booking> getBookingById(@PathVariable Long id) {
        return service.getBookingById(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/user/{userId}") public List<Booking> getByUser(@PathVariable Long userId) { return service.getByUser(userId); }
    @GetMapping("/event/{eventId}") public List<Booking> getByEvent(@PathVariable Long eventId) { return service.getByEvent(eventId); }
    @GetMapping("/ticket/{ticketId}") public List<Booking> getByTicket(@PathVariable Long ticketId) { return service.getByTicket(ticketId); }
    @GetMapping("/status/{status}") public List<Booking> getByStatus(@PathVariable String status) { return service.getByStatus(status); }

    @GetMapping("/date")
    public List<Booking> getByCreatedAtRange(@RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime from,
                                             @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime to) {
        return service.getByCreatedAtRange(from, to);
    }

    @GetMapping("/search")
    public List<Booking> search(@RequestParam(required = false) Long userId,
                                @RequestParam(required = false) Long eventId,
                                @RequestParam(required = false) Long ticketId,
                                @RequestParam(required = false) String status,
                                @RequestParam(required = false) Integer minQty,
                                @RequestParam(required = false) Integer maxQty,
                                @RequestParam(required = false) Double minTotal,
                                @RequestParam(required = false) Double maxTotal,
                                @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime createdFrom,
                                @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime createdTo) {
        return service.search(userId, eventId, ticketId, status, minQty, maxQty, minTotal, maxTotal, createdFrom, createdTo);
    }

    @PostMapping
    public Booking createBooking(@RequestBody Booking booking) { return service.createBooking(booking); }

    @PutMapping("/{id}")
    public ResponseEntity<Booking> updateBooking(@PathVariable Long id, @RequestBody Booking booking) {
        booking.setId(id); return ResponseEntity.ok(service.updateBooking(booking));
    }

    @PatchMapping("/{id}")
    public ResponseEntity<Booking> patchBooking(@PathVariable Long id, @RequestBody Booking patch) {
        return service.getBookingById(id).map(b -> {
            if (patch.getUser() != null) b.setUser(patch.getUser());
            if (patch.getEvent() != null) b.setEvent(patch.getEvent());
            if (patch.getTicket() != null) b.setTicket(patch.getTicket());
            if (patch.getQuantity() != null) b.setQuantity(patch.getQuantity());
            if (patch.getStatus() != null) b.setStatus(patch.getStatus());
            if (patch.getUnitPrice() != 0) b.setUnitPrice(patch.getUnitPrice());
            if (patch.getTotalAmount() != 0) b.setTotalAmount(patch.getTotalAmount());
            if (patch.getCreatedAt() != null) b.setCreatedAt(patch.getCreatedAt());
            return ResponseEntity.ok(service.updateBooking(b));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteBooking(@PathVariable Long id) {
        service.deleteBooking(id); return ResponseEntity.noContent().build();
    }
}
