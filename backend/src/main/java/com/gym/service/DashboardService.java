package com.gym.service;

import com.gym.dto.DashboardDTO;
import com.gym.dto.MemberDTO;
import com.gym.repository.MemberRepository;
import com.gym.repository.PlanRepository;
import com.gym.repository.TrainerRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class DashboardService {

    private final MemberRepository memberRepository;
    private final PlanRepository planRepository;
    private final TrainerRepository trainerRepository;
    private final MemberService memberService;

    public DashboardDTO getDashboardStats() {
        List<MemberDTO> expiringMembers = memberService.getExpiringMembers(30);
        List<MemberDTO> recentMembers = memberService.getAllMembers().stream()
                .sorted((a, b) -> {
                    if (a.getJoinDate() == null) return 1;
                    if (b.getJoinDate() == null) return -1;
                    return b.getJoinDate().compareTo(a.getJoinDate());
                })
                .limit(5)
                .toList();

        return DashboardDTO.builder()
                .totalMembers(memberRepository.count())
                .activeMembers(memberRepository.countByStatus("ACTIVE"))
                .inactiveMembers(memberRepository.countByStatus("INACTIVE"))
                .totalPlans(planRepository.count())
                .activePlans(planRepository.findByIsActiveTrue().size())
                .totalTrainers(trainerRepository.count())
                .expiringThisMonth(expiringMembers.size())
                .recentMembers(recentMembers)
                .expiringMembers(expiringMembers)
                .build();
    }
}
