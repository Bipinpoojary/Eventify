package com.example.springapp.model;

import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@Entity
@NamedQueries({
    @NamedQuery(
        name = "Venue.namedSearch",
        query = """
                SELECT v FROM Venue v
                WHERE (:name IS NULL OR LOWER(v.name) LIKE LOWER(CONCAT('%', :name, '%')))
                  AND (:city IS NULL OR LOWER(v.city) = LOWER(:city))
                  AND (:state IS NULL OR LOWER(v.state) = LOWER(:state))
                """
    )
})
@Table(name = "venue", indexes = {
        @Index(name = "idx_venue_city", columnList = "city"),
        @Index(name = "idx_venue_state", columnList = "state"),
        @Index(name = "idx_venue_name_city_state", columnList = "name,city,state")
})
public class Venue {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false) 
    private String name;

    @Column(name = "address_line1") private String addressLine1;
    @Column(name = "address_line2") private String addressLine2;

    @Column(length = 64) private String city;
    @Column(length = 64) private String state;
    @Column(length = 10) private String pincode;

    private Integer capacity;
    private String description;
    private String imageUrl;

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    @PrePersist
    void onCreate() { createdAt = updatedAt = LocalDateTime.now(); }

    @PreUpdate
    void onUpdate() { updatedAt = LocalDateTime.now(); }
}
