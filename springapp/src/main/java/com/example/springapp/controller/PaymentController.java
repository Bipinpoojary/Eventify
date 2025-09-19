package com.example.springapp.controller;

import com.example.springapp.model.Payment;
import com.example.springapp.service.PaymentService;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/payments")
public class PaymentController {
    private final PaymentService service;

    public PaymentController(PaymentService service) { this.service = service; }

    @GetMapping("/amal/kamal")
    public List<Payment> getAllPayments() { return service.getAllPayments(); }

    @GetMapping("/{id}")
    public ResponseEntity<Payment> getPaymentById(@PathVariable Long id) {
        return service.getPaymentById(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/booking/{bookingId}") public List<Payment> getByBooking(@PathVariable Long bookingId) { return service.getByBooking(bookingId); }
    @GetMapping("/status/{status}") public List<Payment> getByStatus(@PathVariable String status) { return service.getByStatus(status); }
    @GetMapping("/method/{method}") public List<Payment> getByMethod(@PathVariable String method) { return service.getByMethod(method); }
    @GetMapping("/currency/{currency}") public List<Payment> getByCurrency(@PathVariable String currency) { return service.getByCurrency(currency); }

    @GetMapping("/tx/{transactionId}")
    public ResponseEntity<Payment> getByTransactionId(@PathVariable String transactionId) {
        return service.getByTransactionId(transactionId).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/date")
    public List<Payment> getByPaidAtRange(@RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime from,
                                          @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime to) {
        return service.getByPaidAtRange(from, to);
    }

    @GetMapping("/search")
    public List<Payment> search(@RequestParam(required = false) Long bookingId,
                                @RequestParam(required = false) String status,
                                @RequestParam(required = false) String method,
                                @RequestParam(required = false) String currency,
                                @RequestParam(required = false) Double minAmount,
                                @RequestParam(required = false) Double maxAmount,
                                @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime paidFrom,
                                @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime paidTo,
                                @RequestParam(required = false) String txLike) {
        return service.search(bookingId, status, method, currency, minAmount, maxAmount, paidFrom, paidTo, txLike);
    }

    @PostMapping
    public Payment createPayment(@RequestBody Payment payment) { return service.createPayment(payment); }

    @PutMapping("/{id}")
    public ResponseEntity<Payment> updatePayment(@PathVariable Long id, @RequestBody Payment payment) {
        payment.setId(id); return ResponseEntity.ok(service.updatePayment(payment));
    }

    @PatchMapping("/{id}")
    public ResponseEntity<Payment> patchPayment(@PathVariable Long id, @RequestBody Payment patch) {
        return service.getPaymentById(id).map(p -> {
            if (patch.getBooking() != null) p.setBooking(patch.getBooking());
            if (patch.getAmount() != 0) p.setAmount(patch.getAmount());
            if (patch.getCurrency() != null) p.setCurrency(patch.getCurrency());
            if (patch.getMethod() != null) p.setMethod(patch.getMethod());
            if (patch.getStatus() != null) p.setStatus(patch.getStatus());
            if (patch.getTransactionId() != null) p.setTransactionId(patch.getTransactionId());
            if (patch.getPaidAt() != null) p.setPaidAt(patch.getPaidAt());
            return ResponseEntity.ok(service.updatePayment(p));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletePayment(@PathVariable Long id) {
        service.deletePayment(id); return ResponseEntity.noContent().build();
    }
}
