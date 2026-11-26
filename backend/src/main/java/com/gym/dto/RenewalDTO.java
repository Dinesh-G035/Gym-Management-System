package com.gym.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.DecimalMin;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDate;

@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
@Builder
public class RenewalDTO {

    private Long renewalId;

    @NotNull(message = "Member ID is required")
    private Long memberId;
    private String memberName;

    @NotNull(message = "Plan ID is required")
    private Long planId;
    private String planName;

    private LocalDate renewalDate;
    private LocalDate expiryDate;

    @DecimalMin(value = "0.0", inclusive = true, message = "Amount paid cannot be negative")
    private BigDecimal amountPaid;
}
