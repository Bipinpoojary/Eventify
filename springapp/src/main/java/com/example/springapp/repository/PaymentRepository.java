package com.example.springapp.repository;

import com.example.springapp.model.Payment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface PaymentRepository extends JpaRepository<Payment, Long> {

    @Query("SELECT p FROM Payment p WHERE p.booking.id = :bookingId")
    List<Payment> findByBooking_Id(@Param("bookingId") Long bookingId);

    @Query("SELECT p FROM Payment p WHERE LOWER(p.status) = LOWER(:status)")
    List<Payment> findByStatusIgnoreCase(@Param("status") String status);

    @Query("SELECT p FROM Payment p WHERE LOWER(p.method) = LOWER(:method)")
    List<Payment> findByMethodIgnoreCase(@Param("method") String method);

    @Query("SELECT p FROM Payment p WHERE LOWER(p.currency) = LOWER(:currency)")
    List<Payment> findByCurrencyIgnoreCase(@Param("currency") String currency);

    @Query("SELECT p FROM Payment p WHERE p.transactionId = :tx")
    Optional<Payment> findByTransactionId(@Param("tx") String tx);

    @Query("SELECT p FROM Payment p WHERE p.paidAt BETWEEN :from AND :to")
    List<Payment> findByPaidAtBetween(@Param("from") LocalDateTime from, @Param("to") LocalDateTime to);

    @Query("""
           SELECT p FROM Payment p
           WHERE (:bookingId IS NULL OR p.booking.id = :bookingId)
             AND (:status IS NULL OR LOWER(p.status) = LOWER(:status))
             AND (:method IS NULL OR LOWER(p.method) = LOWER(:method))
             AND (:currency IS NULL OR LOWER(p.currency) = LOWER(:currency))
             AND (:minAmount IS NULL OR p.amount >= :minAmount)
             AND (:maxAmount IS NULL OR p.amount <= :maxAmount)
             AND (:paidFrom IS NULL OR p.paidAt >= :paidFrom)
             AND (:paidTo IS NULL OR p.paidAt <= :paidTo)
             AND (:txLike IS NULL OR LOWER(p.transactionId) LIKE LOWER(CONCAT('%', :txLike, '%')))
           """)
    List<Payment> search(@Param("bookingId") Long bookingId,
                         @Param("status") String status,
                         @Param("method") String method,
                         @Param("currency") String currency,
                         @Param("minAmount") Double minAmount,
                         @Param("maxAmount") Double maxAmount,
                         @Param("paidFrom") LocalDateTime paidFrom,
                         @Param("paidTo") LocalDateTime paidTo,
                         @Param("txLike") String txLike);
}
