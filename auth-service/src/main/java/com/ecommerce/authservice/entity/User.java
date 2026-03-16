package com.ecommerce.authservice.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

// @Entity tells Hibernate: "this Java class = a database table"
// @Table specifies the exact table name in PostgreSQL
@Entity
@Table(name = "users")
@Data                   // Lombok: auto-generates getters, setters, toString
@Builder                // Lombok: lets us do User.builder().email("x").build()
@NoArgsConstructor      // Lombok: generates empty constructor
@AllArgsConstructor     // Lombok: generates constructor with all fields
public class User {

    // @Id = primary key, @GeneratedValue = auto-increment
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // @Column(unique=true) means no two users can have same email
    @Column(unique = true, nullable = false)
    @Email
    @NotBlank
    private String email;

    @Column(nullable = false)
    @NotBlank
    private String password;   // This will store the BCrypt hashed password

    @Column(nullable = false)
    @NotBlank
    private String firstName;

    @Column(nullable = false)
    @NotBlank
    private String lastName;

    // Role will be "ROLE_USER" or "ROLE_ADMIN"
    @Column(nullable = false)
    private String role;

    // These two fields auto-populate with timestamps
    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @Column(nullable = false)
    private LocalDateTime updatedAt;

    // @PrePersist runs automatically BEFORE a new record is saved
    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
        if (role == null) {
            role = "ROLE_USER";  // Default role for every new user
        }
    }

    // @PreUpdate runs automatically BEFORE an existing record is updated
    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }
}