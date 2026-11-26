package com.gym.dto;

import jakarta.validation.constraints.*;
import lombok.*;

import java.time.LocalDate;

@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
@Builder
public class MemberDTO {

    private Long memberId;

    @NotBlank(message = "Name is required")
    private String name;

    @NotBlank(message = "Email is required")
    @Email(message = "Invalid email format")
    private String email;

    @NotBlank(message = "Phone is required")
    private String phone;

    @Min(value = 10, message = "Age must be at least 10")
    @Max(value = 100, message = "Age must be at most 100")
    private Integer age;

    private String gender;

    private String address;

    private String photoUrl;

    private Long planId;
    private String planName;

    private Long trainerId;
    private String trainerName;

    private LocalDate joinDate;
    private LocalDate expiryDate;

    private String status;
}
