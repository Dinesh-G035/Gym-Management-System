package com.gym.service;

import com.gym.dto.PlanDTO;
import com.gym.entity.Plan;
import com.gym.exception.ResourceNotFoundException;
import com.gym.repository.PlanRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class PlanService {

    private final PlanRepository planRepository;

    public List<PlanDTO> getAllPlans() {
        return planRepository.findAll().stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    public List<PlanDTO> getActivePlans() {
        return planRepository.findByIsActiveTrue().stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    public PlanDTO getPlanById(Long id) {
        Plan plan = planRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Plan", id));
        return toDTO(plan);
    }

    @Transactional
    public PlanDTO createPlan(PlanDTO dto) {
        Plan plan = Plan.builder()
                .planName(dto.getPlanName())
                .durationMonths(dto.getDurationMonths())
                .price(dto.getPrice())
                .benefits(dto.getBenefits())
                .isActive(true)
                .build();
        Plan saved = planRepository.save(plan);
        return toDTO(saved);
    }

    @Transactional
    public PlanDTO updatePlan(Long id, PlanDTO dto) {
        Plan plan = planRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Plan", id));

        plan.setPlanName(dto.getPlanName());
        plan.setDurationMonths(dto.getDurationMonths());
        plan.setPrice(dto.getPrice());
        plan.setBenefits(dto.getBenefits());
        if (dto.getIsActive() != null) {
            plan.setIsActive(dto.getIsActive());
        }

        Plan updated = planRepository.save(plan);
        return toDTO(updated);
    }

    @Transactional
    public void deletePlan(Long id) {
        Plan plan = planRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Plan", id));
        plan.setIsActive(false);
        planRepository.save(plan);
    }

    private PlanDTO toDTO(Plan plan) {
        return PlanDTO.builder()
                .planId(plan.getPlanId())
                .planName(plan.getPlanName())
                .durationMonths(plan.getDurationMonths())
                .price(plan.getPrice())
                .benefits(plan.getBenefits())
                .isActive(plan.getIsActive())
                .memberCount(plan.getMembers() != null ? plan.getMembers().size() : 0)
                .build();
    }
}
