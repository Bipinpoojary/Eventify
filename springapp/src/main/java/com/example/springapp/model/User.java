package com.example.springapp.model;

import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@Entity
@NamedQueries({
    @NamedQuery(
        name = "User.namedFindByEmail",
        query = "SELECT u FROM User u WHERE LOWER(u.email) = LOWER(:email)"
    ),
    @NamedQuery(
        name = "User.namedSearch",
        query = """
                SELECT u FROM User u
                WHERE (:name IS NULL OR LOWER(u.name) LIKE LOWER(CONCAT('%', :name, '%')))
                  AND (:email IS NULL OR LOWER(u.email) = LOWER(:email))
                  AND (:phone IS NULL OR u.phone = :phone)
                """
    )
})
@Table(name = "users", indexes = {
        @Index(name = "idx_user_email", columnList = "email", unique = true),
        @Index(name = "idx_user_phone", columnList = "phone")
})
public class User {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false) 
    private String name;

    @Column(nullable = false, unique = true, length = 191) 
    private String email;

    @Column(length = 20)
    private String phone;

    private String passwordHash;

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    @PrePersist
    void onCreate() {
        this.createdAt = LocalDateTime.now();
        this.updatedAt = this.createdAt;
    }

    @PreUpdate
    void onUpdate() {
        this.updatedAt = LocalDateTime.now();
    }
}
