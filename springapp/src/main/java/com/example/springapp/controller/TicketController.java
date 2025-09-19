package com.example.springapp.controller;

import com.example.springapp.model.Ticket;
import com.example.springapp.service.TicketService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/tickets")
public class TicketController {
    private final TicketService service;

    public TicketController(TicketService service) { this.service = service; }

    @GetMapping("/amal/kamal")
    public List<Ticket> getAllTickets() { return service.getAllTickets(); }

    @GetMapping("/{id}")
    public ResponseEntity<Ticket> getTicketById(@PathVariable Long id) {
        return service.getTicketById(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/event/{eventId}") public List<Ticket> getByEvent(@PathVariable Long eventId) { return service.getByEvent(eventId); }
    @GetMapping("/type/{type}") public List<Ticket> getByType(@PathVariable String type) { return service.getByType(type); }
    @GetMapping("/status/{status}") public List<Ticket> getByStatus(@PathVariable String status) { return service.getByStatus(status); }
    @GetMapping("/currency/{currency}") public List<Ticket> getByCurrency(@PathVariable String currency) { return service.getByCurrency(currency); }
    @GetMapping("/available") public List<Ticket> getAvailable() { return service.getAvailable(); }

    @GetMapping("/search")
    public List<Ticket> search(@RequestParam(required = false) Long eventId,
                               @RequestParam(required = false) String type,
                               @RequestParam(required = false) String status,
                               @RequestParam(required = false) String currency,
                               @RequestParam(required = false) Double minPrice,
                               @RequestParam(required = false) Double maxPrice,
                               @RequestParam(required = false, defaultValue = "false") boolean onlyAvailable) {
        return service.search(eventId, type, status, currency, minPrice, maxPrice, onlyAvailable);
    }

    @PostMapping
    public Ticket createTicket(@RequestBody Ticket ticket) { return service.createTicket(ticket); }

    @PutMapping("/{id}")
    public ResponseEntity<Ticket> updateTicket(@PathVariable Long id, @RequestBody Ticket ticket) {
        ticket.setId(id); return ResponseEntity.ok(service.updateTicket(ticket));
    }

    @PatchMapping("/{id}")
    public ResponseEntity<Ticket> patchTicket(@PathVariable Long id, @RequestBody Ticket patch) {
        return service.getTicketById(id).map(t -> {
            if (patch.getEvent() != null) t.setEvent(patch.getEvent());
            if (patch.getType() != null) t.setType(patch.getType());
            if (patch.getPrice() != 0) t.setPrice(patch.getPrice());
            if (patch.getTotalQuantity() != null) t.setTotalQuantity(patch.getTotalQuantity());
            if (patch.getAvailableQuantity() != null) t.setAvailableQuantity(patch.getAvailableQuantity());
            if (patch.getStatus() != null) t.setStatus(patch.getStatus());
            if (patch.getCurrency() != null) t.setCurrency(patch.getCurrency());
            return ResponseEntity.ok(service.updateTicket(t));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTicket(@PathVariable Long id) {
        service.deleteTicket(id); return ResponseEntity.noContent().build();
    }
}
