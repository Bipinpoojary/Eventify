package com.example.springapp.repository;

import com.example.springapp.model.Venue;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface VenueRepository extends JpaRepository<Venue, Long> {

    @Query("SELECT v FROM Venue v WHERE LOWER(v.city) = LOWER(:city)")
    List<Venue> findByCityIgnoreCase(@Param("city") String city);

    @Query("SELECT v FROM Venue v WHERE LOWER(v.state) = LOWER(:state)")
    List<Venue> findByStateIgnoreCase(@Param("state") String state);

    @Query("SELECT v FROM Venue v WHERE LOWER(v.name) LIKE LOWER(CONCAT('%', :name, '%'))")
    List<Venue> findByNameContainingIgnoreCase(@Param("name") String name);

    @Query("""
           SELECT v FROM Venue v
           WHERE (:name IS NULL OR LOWER(v.name) LIKE LOWER(CONCAT('%', :name, '%')))
             AND (:city IS NULL OR LOWER(v.city) = LOWER(:city))
             AND (:state IS NULL OR LOWER(v.state) = LOWER(:state))
           """)
    List<Venue> search(@Param("name") String name,
                       @Param("city") String city,
                       @Param("state") String state);
}
