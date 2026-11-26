package com.gym.dto;

import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class LoginResponse {
    private String message;
    private String token;
    private String username;
    private String role;
    private Long userId;
    private boolean success;
    
    // Explicit getter for boolean field
    public boolean isSuccess() {
        return this.success;
    }
}
