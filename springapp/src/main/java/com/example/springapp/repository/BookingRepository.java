package com.example.springapp.repository;

import com.example.springapp.model.Booking;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface BookingRepository extends JpaRepository<Booking, Long> {

    @Query("SELECT b FROM Booking b WHERE b.user.id = :userId")
    List<Booking> findByUser_Id(@Param("userId") Long userId);

    @Query("SELECT b FROM Booking b WHERE b.event.id = :eventId")
    List<Booking> findByEvent_Id(@Param("eventId") Long eventId);

    @Query("SELECT b FROM Booking b WHERE b.ticket.id = :ticketId")
    List<Booking> findByTicket_Id(@Param("ticketId") Long ticketId);

    @Query("SELECT b FROM Booking b WHERE LOWER(b.status) = LOWER(:status)")
    List<Booking> findByStatusIgnoreCase(@Param("status") String status);

    @Query("SELECT b FROM Booking b WHERE b.createdAt BETWEEN :from AND :to")
    List<Booking> findByCreatedAtBetween(@Param("from") LocalDateTime from, @Param("to") LocalDateTime to);

    @Query("""
           SELECT b FROM Booking b
           WHERE (:userId IS NULL OR b.user.id = :userId)
             AND (:eventId IS NULL OR b.event.id = :eventId)
             AND (:ticketId IS NULL OR b.ticket.id = :ticketId)
             AND (:status IS NULL OR LOWER(b.status) = LOWER(:status))
             AND (:minQty IS NULL OR b.quantity >= :minQty)
             AND (:maxQty IS NULL OR b.quantity <= :maxQty)
             AND (:minTotal IS NULL OR b.totalAmount >= :minTotal)
             AND (:maxTotal IS NULL OR b.totalAmount <= :maxTotal)
             AND (:createdFrom IS NULL OR b.createdAt >= :createdFrom)
             AND (:createdTo IS NULL OR b.createdAt <= :createdTo)
           """)
    List<Booking> search(@Param("userId") Long userId,
                         @Param("eventId") Long eventId,
                         @Param("ticketId") Long ticketId,
                         @Param("status") String status,
                         @Param("minQty") Integer minQty,
                         @Param("maxQty") Integer maxQty,
                         @Param("minTotal") Double minTotal,
                         @Param("maxTotal") Double maxTotal,
                         @Param("createdFrom") LocalDateTime createdFrom,
                         @Param("createdTo") LocalDateTime createdTo);
}
