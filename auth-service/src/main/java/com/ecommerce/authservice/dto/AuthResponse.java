package com.ecommerce.authservice.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

// This is what we send BACK to the client after register or login
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AuthResponse {

    private String token;       // JWT token — client stores this and sends it with every request
    private String email;
    private String firstName;
    private String lastName;
    private String role;
    private String message;     // "Registration successful" or "Login successful"
}