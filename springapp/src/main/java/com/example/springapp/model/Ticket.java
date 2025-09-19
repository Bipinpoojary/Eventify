package com.example.springapp.model;

import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
@Table(name = "ticket", indexes = {
        @Index(name = "idx_ticket_event", columnList = "event_id"),
        @Index(name = "idx_ticket_type", columnList = "type"),
        @Index(name = "idx_ticket_status", columnList = "status"),
        @Index(name = "idx_ticket_currency", columnList = "currency")
})
public class Ticket {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "event_id", nullable = false)
    @lombok.ToString.Exclude
    private Event event;

    @Column(nullable = false, length = 50)
    private String type;

    private double price;

    private Integer totalQuantity;
    private Integer availableQuantity;

    @Column(length = 32)
    private String status;

    @Column(length = 8)
    private String currency;
}
