package com.ecommerce.authservice.repository;

import com.ecommerce.authservice.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

// JpaRepository gives us save(), findById(), findAll(), delete() for FREE
// We just add our custom query methods here
@Repository
public interface UserRepository extends JpaRepository<User, Long> {

    // Spring Data JPA reads this method name and automatically generates:
    // SELECT * FROM users WHERE email = ?
    // You don't write the SQL — Spring figures it out from the method name
    Optional<User> findByEmail(String email);

    // Generates: SELECT COUNT(*) > 0 FROM users WHERE email = ?
    boolean existsByEmail(String email);
}