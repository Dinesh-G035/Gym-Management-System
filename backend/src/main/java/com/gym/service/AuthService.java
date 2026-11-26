package com.gym.service;

import com.gym.dto.LoginRequest;
import com.gym.dto.LoginResponse;
import com.gym.dto.RegisterRequest;
import com.gym.entity.User;
import com.gym.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Base64;
import java.util.Optional;

@Service
@RequiredArgsConstructor
@Slf4j
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public LoginResponse login(LoginRequest loginRequest) {
        Optional<User> user = userRepository.findByUsername(loginRequest.getUsername());

        if (user.isEmpty()) {
            return LoginResponse.builder()
                    .success(false)
                    .message("Invalid username or password")
                    .build();
        }

        User foundUser = user.get();

        boolean passwordMatches = passwordEncoder.matches(loginRequest.getPassword(), foundUser.getPassword());
        if (!passwordMatches && loginRequest.getPassword().equals(foundUser.getPassword())) {
            foundUser.setPassword(passwordEncoder.encode(loginRequest.getPassword()));
            userRepository.save(foundUser);
            passwordMatches = true;
        }

        if (!passwordMatches) {
            return LoginResponse.builder()
                    .success(false)
                    .message("Invalid username or password")
                    .build();
        }

        // Generate simple JWT-like token
        String token = generateToken(foundUser);

        log.info("User logged in: {}", foundUser.getUsername());

        return LoginResponse.builder()
                .success(true)
                .message("Login successful")
                .token(token)
                .username(foundUser.getUsername())
                .role(foundUser.getRole())
                .userId(foundUser.getId())
                .build();
    }

    public LoginResponse register(RegisterRequest registerRequest) {
        // Check if username already exists
        if (userRepository.existsByUsername(registerRequest.getUsername())) {
            return LoginResponse.builder()
                    .success(false)
                    .message("Username already registered")
                    .build();
        }

        // Verify passwords match
        if (!registerRequest.getPassword().equals(registerRequest.getConfirmPassword())) {
            return LoginResponse.builder()
                    .success(false)
                    .message("Passwords do not match")
                    .build();
        }

        // Create a password-hashed user account
        User newUser = User.builder()
                .username(registerRequest.getUsername())
                .password(passwordEncoder.encode(registerRequest.getPassword()))
                .role("MEMBER")
                .build();

        User savedUser = userRepository.save(newUser);

        // Generate token
        String token = generateToken(savedUser);

        log.info("New user registered: {}", savedUser.getUsername());

        return LoginResponse.builder()
                .success(true)
                .message("Registration successful")
                .token(token)
                .username(savedUser.getUsername())
                .role(savedUser.getRole())
                .userId(savedUser.getId())
                .build();
    }

    private String generateToken(User user) {
        // Simple token format: userId:role:username in Base64
        String tokenData = user.getId() + ":" + user.getRole() + ":" + user.getUsername();
        return Base64.getEncoder().encodeToString(tokenData.getBytes());
    }
}
