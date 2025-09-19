package com.example.springapp.service;

import com.example.springapp.model.Payment;
import com.example.springapp.repository.PaymentRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class PaymentService {

    private final PaymentRepository repo;

    public PaymentService(PaymentRepository repo) { this.repo = repo; }

    public List<Payment> getAllPayments() { return repo.findAll(); }

    public Optional<Payment> getPaymentById(Long id) { return repo.findById(id); }

    public Payment createPayment(Payment payment) { return repo.save(payment); }

    public Payment updatePayment(Payment payment) { return repo.save(payment); }

    public void deletePayment(Long id) { repo.deleteById(id); }

    public List<Payment> getByBooking(Long bookingId) { return repo.findByBooking_Id(bookingId); }

    public List<Payment> getByStatus(String status) { return repo.findByStatusIgnoreCase(status); }

    public List<Payment> getByMethod(String method) { return repo.findByMethodIgnoreCase(method); }

    public List<Payment> getByCurrency(String currency) { return repo.findByCurrencyIgnoreCase(currency); }

    public Optional<Payment> getByTransactionId(String txId) { return repo.findByTransactionId(txId); }

    public List<Payment> getByPaidAtRange(LocalDateTime from, LocalDateTime to) { return repo.findByPaidAtBetween(from, to); }

    public List<Payment> search(Long bookingId, String status, String method, String currency,
                                Double minAmount, Double maxAmount,
                                LocalDateTime paidFrom, LocalDateTime paidTo,
                                String txLike) {
        String s = (status == null || status.isBlank()) ? null : status;
        String m = (method == null || method.isBlank()) ? null : method;
        String c = (currency == null || currency.isBlank()) ? null : currency;
        String t = (txLike == null || txLike.isBlank()) ? null : txLike;
        return repo.search(bookingId, s, m, c, minAmount, maxAmount, paidFrom, paidTo, t);
    }
}
