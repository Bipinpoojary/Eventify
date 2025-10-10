package com.example.springapp.repository;

import com.example.springapp.model.Ticket;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TicketRepository extends JpaRepository<Ticket, Long> {

    @Query("SELECT t FROM Ticket t LEFT JOIN FETCH t.event LEFT JOIN FETCH t.event.venue")
    List<Ticket> findAllWithEvent();

    @Query("SELECT t FROM Ticket t WHERE t.event.id = :eventId")
    List<Ticket> findByEvent_Id(@Param("eventId") Long eventId);

    @Query("SELECT t FROM Ticket t WHERE LOWER(t.type) = LOWER(:type)")
    List<Ticket> findByTypeIgnoreCase(@Param("type") String type);

    @Query("SELECT t FROM Ticket t WHERE LOWER(t.status) = LOWER(:status)")
    List<Ticket> findByStatusIgnoreCase(@Param("status") String status);

    @Query("SELECT t FROM Ticket t WHERE LOWER(t.currency) = LOWER(:currency)")
    List<Ticket> findByCurrencyIgnoreCase(@Param("currency") String currency);

    @Query("SELECT t FROM Ticket t WHERE t.availableQuantity > :qty")
    List<Ticket> findByAvailableQuantityGreaterThan(@Param("qty") int qty);

    @Query("""
           SELECT t FROM Ticket t
           WHERE (:eventId IS NULL OR t.event.id = :eventId)
             AND (:type IS NULL OR LOWER(t.type) LIKE LOWER(CONCAT('%', :type, '%')))
             AND (:status IS NULL OR LOWER(t.status) = LOWER(:status))
             AND (:currency IS NULL OR LOWER(t.currency) = LOWER(:currency))
             AND (:minPrice IS NULL OR t.price >= :minPrice)
             AND (:maxPrice IS NULL OR t.price <= :maxPrice)
             AND (:onlyAvailable = false OR t.availableQuantity > 0)
           """)
    List<Ticket> search(@Param("eventId") Long eventId,
                        @Param("type") String type,
                        @Param("status") String status,
                        @Param("currency") String currency,
                        @Param("minPrice") Double minPrice,
                        @Param("maxPrice") Double maxPrice,
                        @Param("onlyAvailable") boolean onlyAvailable);
}
