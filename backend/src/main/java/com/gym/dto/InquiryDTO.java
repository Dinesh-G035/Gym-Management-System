package com.gym.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class InquiryDTO {
    private Long id;

    @NotBlank(message = "Name is required")
    private String name;

    private String email;

    @NotBlank(message = "Phone is required")
    private String phone;

    private String interest;
    private String message;
    private LocalDateTime dateSubmitted;

    private String status;
}
