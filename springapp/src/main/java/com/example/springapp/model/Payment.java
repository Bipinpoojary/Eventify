package com.example.springapp.model;

import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@Entity
@Table(name = "payment", indexes = {
        @Index(name = "idx_payment_booking", columnList = "booking_id"),
        @Index(name = "idx_payment_status", columnList = "status"),
        @Index(name = "idx_payment_method", columnList = "method"),
        @Index(name = "idx_payment_currency", columnList = "currency"),
        @Index(name = "idx_payment_paidAt", columnList = "paidAt"),
        @Index(name = "idx_payment_txid", columnList = "transactionId")
})
public class Payment {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "booking_id", nullable = false)
    @lombok.ToString.Exclude
    private Booking booking;

    private double amount;

    @Column(length = 8)  private String currency;
    @Column(length = 32) private String method;
    @Column(length = 32) private String status;
    @Column(length = 191) private String transactionId;

    private LocalDateTime paidAt;
}
