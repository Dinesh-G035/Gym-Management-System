package com.gym.service;

import com.gym.dto.RenewalDTO;
import com.gym.entity.Member;
import com.gym.entity.Plan;
import com.gym.entity.Renewal;
import com.gym.exception.ResourceNotFoundException;
import com.gym.repository.MemberRepository;
import com.gym.repository.PlanRepository;
import com.gym.repository.TrainerRepository;
import com.gym.repository.RenewalRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class RenewalService {

    private final RenewalRepository renewalRepository;
    private final MemberRepository memberRepository;
    private final PlanRepository planRepository;
    private final TrainerRepository trainerRepository;

    public List<RenewalDTO> getAllRenewals() {
        return renewalRepository.findAllByOrderByRenewalDateDesc().stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    public List<RenewalDTO> getRenewalsByMember(Long memberId) {
        if (!memberRepository.existsById(memberId)) {
            throw new ResourceNotFoundException("Member", memberId);
        }
        return renewalRepository.findByMemberMemberIdOrderByRenewalDateDesc(memberId).stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    @Transactional
    public RenewalDTO renewMembership(RenewalDTO dto) {
        Member member = memberRepository.findById(dto.getMemberId())
                .orElseThrow(() -> new ResourceNotFoundException("Member", dto.getMemberId()));

        Plan plan = planRepository.findById(dto.getPlanId())
                .orElseThrow(() -> new ResourceNotFoundException("Plan", dto.getPlanId()));
        if (!Boolean.TRUE.equals(plan.getIsActive())) {
            throw new IllegalArgumentException("Selected plan is not active");
        }

        LocalDate renewalDate = LocalDate.now();
        // If the member hasn't expired yet, extend from expiry date; otherwise from today
        LocalDate baseDate = member.getExpiryDate() != null && member.getExpiryDate().isAfter(renewalDate)
                ? member.getExpiryDate() : renewalDate;
        LocalDate newExpiryDate = baseDate.plusMonths(plan.getDurationMonths());

        Renewal renewal = Renewal.builder()
                .member(member)
                .plan(plan)
                .renewalDate(renewalDate)
                .expiryDate(newExpiryDate)
                .amountPaid(dto.getAmountPaid() != null ? dto.getAmountPaid() : plan.getPrice())
                .build();

        Renewal saved = renewalRepository.save(renewal);

        // Update member's plan and expiry
        boolean wasInactive = !"ACTIVE".equals(member.getStatus());
        member.setPlan(plan);
        member.setExpiryDate(newExpiryDate);
        member.setStatus("ACTIVE");
        if (wasInactive && member.getTrainer() != null) {
            var trainer = member.getTrainer();
            trainer.setMemberCount(trainer.getMemberCount() != null
                    ? trainer.getMemberCount() + 1 : 1);
            trainerRepository.save(trainer);
        }
        memberRepository.save(member);

        return toDTO(saved);
    }

    private RenewalDTO toDTO(Renewal renewal) {
        return RenewalDTO.builder()
                .renewalId(renewal.getRenewalId())
                .memberId(renewal.getMember().getMemberId())
                .memberName(renewal.getMember().getName())
                .planId(renewal.getPlan().getPlanId())
                .planName(renewal.getPlan().getPlanName())
                .renewalDate(renewal.getRenewalDate())
                .expiryDate(renewal.getExpiryDate())
                .amountPaid(renewal.getAmountPaid())
                .build();
    }
}
