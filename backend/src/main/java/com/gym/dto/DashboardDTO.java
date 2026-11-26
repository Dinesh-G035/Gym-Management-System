package com.gym.dto;

import lombok.*;
import java.util.List;

@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
@Builder
public class DashboardDTO {
    private long totalMembers;
    private long activeMembers;
    private long inactiveMembers;
    private long totalPlans;
    private long activePlans;
    private long totalTrainers;
    private long expiringThisMonth;
    private List<MemberDTO> recentMembers;
    private List<MemberDTO> expiringMembers;
}
