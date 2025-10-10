package com.example.springapp.repository;

import com.example.springapp.model.Event;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface EventRepository extends JpaRepository<Event, Long> {

    @Query("SELECT e FROM Event e JOIN FETCH e.venue")
    List<Event> findAllWithVenue();

    @Query("SELECT e FROM Event e JOIN FETCH e.venue WHERE e.venue.id = :venueId")
    List<Event> findByVenue_Id(@Param("venueId") Long venueId);

    @Query("SELECT e FROM Event e JOIN FETCH e.venue WHERE LOWER(e.status) = LOWER(:status)")
    List<Event> findByStatusIgnoreCase(@Param("status") String status);

    @Query("SELECT e FROM Event e JOIN FETCH e.venue WHERE LOWER(e.category) = LOWER(:category)")
    List<Event> findByCategoryIgnoreCase(@Param("category") String category);

    @Query("SELECT e FROM Event e JOIN FETCH e.venue WHERE LOWER(e.title) LIKE LOWER(CONCAT('%', :title, '%'))")
    List<Event> findByTitleContainingIgnoreCase(@Param("title") String title);

    @Query("SELECT e FROM Event e JOIN FETCH e.venue WHERE e.startTime BETWEEN :from AND :to")
    List<Event> findByStartTimeBetween(@Param("from") LocalDateTime from, @Param("to") LocalDateTime to);

    @Query("SELECT e FROM Event e JOIN FETCH e.venue WHERE e.endTime BETWEEN :from AND :to")
    List<Event> findByEndTimeBetween(@Param("from") LocalDateTime from, @Param("to") LocalDateTime to);

    @Query("SELECT e FROM Event e JOIN FETCH e.venue WHERE e.startTime > :now ORDER BY e.startTime ASC")
    List<Event> findUpcoming(@Param("now") LocalDateTime now);

    @Query("SELECT e FROM Event e JOIN FETCH e.venue WHERE e.endTime < :now ORDER BY e.endTime DESC")
    List<Event> findPast(@Param("now") LocalDateTime now);

    @Query("""
           SELECT e FROM Event e JOIN FETCH e.venue
           WHERE (:title IS NULL OR LOWER(e.title) LIKE LOWER(CONCAT('%', :title, '%')))
             AND (:category IS NULL OR LOWER(e.category) = LOWER(:category))
             AND (:status IS NULL OR LOWER(e.status) = LOWER(:status))
             AND (:venueId IS NULL OR e.venue.id = :venueId)
             AND (:startFrom IS NULL OR e.startTime >= :startFrom)
             AND (:startTo IS NULL OR e.startTime <= :startTo)
             AND (:endFrom IS NULL OR e.endTime >= :endFrom)
             AND (:endTo IS NULL OR e.endTime <= :endTo)
           """)
    List<Event> search(@Param("title") String title,
                       @Param("category") String category,
                       @Param("status") String status,
                       @Param("venueId") Long venueId,
                       @Param("startFrom") LocalDateTime startFrom,
                       @Param("startTo") LocalDateTime startTo,
                       @Param("endFrom") LocalDateTime endFrom,
                       @Param("endTo") LocalDateTime endTo);
}
