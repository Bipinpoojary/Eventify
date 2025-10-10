package com.example.springapp.service;

import com.example.springapp.model.Ticket;
import com.example.springapp.repository.TicketRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class TicketService {

    private final TicketRepository repo;

    public TicketService(TicketRepository repo) { this.repo = repo; }

    public List<Ticket> getAllTickets() { 
        return repo.findAllWithEvent(); 
    }

    public Optional<Ticket> getTicketById(Long id) { return repo.findById(id); }

    public Ticket createTicket(Ticket ticket) { return repo.save(ticket); }

    public Ticket updateTicket(Ticket ticket) { return repo.save(ticket); }

    public void deleteTicket(Long id) { repo.deleteById(id); }

    public List<Ticket> getByEvent(Long eventId) { return repo.findByEvent_Id(eventId); }

    public List<Ticket> getByType(String type) { return repo.findByTypeIgnoreCase(type); }

    public List<Ticket> getByStatus(String status) { return repo.findByStatusIgnoreCase(status); }

    public List<Ticket> getByCurrency(String currency) { return repo.findByCurrencyIgnoreCase(currency); }

    public List<Ticket> getAvailable() { return repo.findByAvailableQuantityGreaterThan(0); }

    public List<Ticket> search(Long eventId, String type, String status, String currency,
                               Double minPrice, Double maxPrice, boolean onlyAvailable) {
        String t = (type == null || type.isBlank()) ? null : type;
        String s = (status == null || status.isBlank()) ? null : status;
        String c = (currency == null || currency.isBlank()) ? null : currency;
        return repo.search(eventId, t, s, c, minPrice, maxPrice, onlyAvailable);
    }
}
