package com.gym.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.*;

@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
@Builder
public class TrainerDTO {

    private Long trainerId;

    @NotBlank(message = "Trainer name is required")
    private String name;

    @Email(message = "Invalid email format")
    private String email;

    private String phone;

    @NotBlank(message = "Specialization is required")
    private String specialization;

    private String availability;

    private Integer memberCount;
}
