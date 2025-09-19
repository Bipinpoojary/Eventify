package com.example.springapp.model;

import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@Entity
@NamedQueries({
    @NamedQuery(
        name = "Event.namedSearch",
        query = """
                SELECT e FROM Event e
                WHERE (:title IS NULL OR LOWER(e.title) LIKE LOWER(CONCAT('%', :title, '%')))
                  AND (:category IS NULL OR LOWER(e.category) = LOWER(:category))
                  AND (:status IS NULL OR LOWER(e.status) = LOWER(:status))
                  AND (:venueId IS NULL OR e.venue.id = :venueId)
                  AND (:startFrom IS NULL OR e.startTime >= :startFrom)
                  AND (:startTo IS NULL OR e.startTime <= :startTo)
                  AND (:endFrom IS NULL OR e.endTime >= :endFrom)
                  AND (:endTo IS NULL OR e.endTime <= :endTo)
                """
    )
})
@Table(name = "event", indexes = {
        @Index(name = "idx_event_venue", columnList = "venue_id"),
        @Index(name = "idx_event_start_time", columnList = "start_time"),
        @Index(name = "idx_event_status", columnList = "status"),
        @Index(name = "idx_event_category", columnList = "category"),
        @Index(name = "idx_event_title", columnList = "title")
})
public class Event {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 191) private String title;
    @Column(length = 64) private String category;

    @Column(columnDefinition = "TEXT") private String description;

    @Column(name = "start_time") private LocalDateTime startTime;
    @Column(name = "end_time") private LocalDateTime endTime;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "venue_id", nullable = false)
    @lombok.ToString.Exclude
    private Venue venue;

    @Column(length = 32) private String status;

    private String bannerUrl;
}
