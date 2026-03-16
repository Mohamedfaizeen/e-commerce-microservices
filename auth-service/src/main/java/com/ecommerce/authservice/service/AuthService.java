package com.ecommerce.authservice.service;

import com.ecommerce.authservice.dto.AuthResponse;
import com.ecommerce.authservice.dto.LoginRequest;
import com.ecommerce.authservice.dto.RegisterRequest;
import com.ecommerce.authservice.entity.User;
import com.ecommerce.authservice.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

@Service
// @RequiredArgsConstructor: Lombok generates a constructor for all
// 'final' fields — this is how Spring injects dependencies
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;

    // BCryptPasswordEncoder does the password hashing
    // Every time you call encode("password"), it produces a different
    // hash — but matches() can still verify them. This is by design.
    private final BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

    public AuthResponse register(RegisterRequest request) {

        // Step 1: Check if email already exists
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already registered: " + request.getEmail());
        }

        // Step 2: Build the User entity
        // Note: we hash the password before saving — NEVER save plain text
        User user = User.builder()
                .firstName(request.getFirstName())
                .lastName(request.getLastName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .build();

        // Step 3: Save to PostgreSQL
        User savedUser = userRepository.save(user);

        // Step 4: Return response (no JWT yet — we add that on Day 3)
        return AuthResponse.builder()
                .email(savedUser.getEmail())
                .firstName(savedUser.getFirstName())
                .lastName(savedUser.getLastName())
                .role(savedUser.getRole())
                .message("Registration successful")
                .build();
    }

    public AuthResponse login(LoginRequest request) {

        // Step 1: Find user by email
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found with email: "
                        + request.getEmail()));

        // Step 2: Compare submitted password against stored BCrypt hash
        // passwordEncoder.matches("rawPassword", "$2a$10$hashedValue") -> true/false
        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new RuntimeException("Invalid password");
        }

        // Step 3: Return response (JWT token added on Day 3)
        return AuthResponse.builder()
                .email(user.getEmail())
                .firstName(user.getFirstName())
                .lastName(user.getLastName())
                .role(user.getRole())
                .message("Login successful")
                .build();
    }
}