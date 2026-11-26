package com.gym.service;

import com.gym.dto.MemberDTO;
import com.gym.entity.Member;
import com.gym.entity.Plan;
import com.gym.entity.Trainer;
import com.gym.exception.ResourceNotFoundException;
import com.gym.repository.MemberRepository;
import com.gym.repository.PlanRepository;
import com.gym.repository.TrainerRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class MemberService {

    private final MemberRepository memberRepository;
    private final PlanRepository planRepository;
    private final TrainerRepository trainerRepository;

    public List<MemberDTO> getAllMembers() {
        return memberRepository.findAll().stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    public List<MemberDTO> getActiveMembers() {
        return memberRepository.findByStatus("ACTIVE").stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    public MemberDTO getMemberById(Long id) {
        Member member = memberRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Member", id));
        return toDTO(member);
    }

    public List<MemberDTO> searchMembers(String query) {
        return memberRepository.searchMembers(query).stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    @Transactional
    public MemberDTO createMember(MemberDTO dto) {
        if (memberRepository.existsByEmail(dto.getEmail())) {
            throw new IllegalArgumentException("Email already registered: " + dto.getEmail());
        }

        Member member = Member.builder()
                .name(dto.getName())
                .email(dto.getEmail())
                .phone(dto.getPhone())
                .age(dto.getAge())
                .gender(dto.getGender())
                .address(dto.getAddress())
                .photoUrl(dto.getPhotoUrl())
                .joinDate(LocalDate.now())
                .status("ACTIVE")
                .build();

        // Assign plan
        if (dto.getPlanId() != null) {
            Plan plan = planRepository.findById(dto.getPlanId())
                    .orElseThrow(() -> new ResourceNotFoundException("Plan", dto.getPlanId()));
            if (!Boolean.TRUE.equals(plan.getIsActive())) {
                throw new IllegalArgumentException("Selected plan is not active");
            }
            member.setPlan(plan);
        } else {
            member.setPlan(null);
            member.setExpiryDate(null);
            member.setExpiryDate(LocalDate.now().plusMonths(plan.getDurationMonths()));
        }

        // Assign trainer
        if (dto.getTrainerId() != null) {
            Trainer trainer = trainerRepository.findById(dto.getTrainerId())
                    .orElseThrow(() -> new ResourceNotFoundException("Trainer", dto.getTrainerId()));
            member.setTrainer(trainer);
            trainer.setMemberCount(trainer.getMemberCount() + 1);
            trainerRepository.save(trainer);
        }

        Member saved = memberRepository.save(member);
        return toDTO(saved);
    }

    @Transactional
    public MemberDTO updateMember(Long id, MemberDTO dto) {
        Member member = memberRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Member", id));

        if (!member.getEmail().equalsIgnoreCase(dto.getEmail())
                && memberRepository.existsByEmail(dto.getEmail())) {
            throw new IllegalArgumentException("Email already registered: " + dto.getEmail());
        }

        member.setName(dto.getName());
        member.setEmail(dto.getEmail());
        member.setPhone(dto.getPhone());
        member.setAge(dto.getAge());
        member.setGender(dto.getGender());
        member.setAddress(dto.getAddress());
        if (dto.getPhotoUrl() != null) {
            member.setPhotoUrl(dto.getPhotoUrl());
        }

        // Update plan if changed
        if (dto.getPlanId() != null) {
            Plan plan = planRepository.findById(dto.getPlanId())
                    .orElseThrow(() -> new ResourceNotFoundException("Plan", dto.getPlanId()));
            if (!Boolean.TRUE.equals(plan.getIsActive())) {
                throw new IllegalArgumentException("Selected plan is not active");
            }
            member.setPlan(plan);
        }

        // Update trainer if changed
        if (!java.util.Objects.equals(dto.getTrainerId(), member.getTrainer() != null ? member.getTrainer().getTrainerId() : null)) {
            if (member.getTrainer() != null) {
                Trainer oldTrainer = member.getTrainer();
                oldTrainer.setMemberCount(Math.max(0,
                        oldTrainer.getMemberCount() != null ? oldTrainer.getMemberCount() - 1 : 0));
                trainerRepository.save(oldTrainer);
            }

            if (dto.getTrainerId() != null) {
                Trainer newTrainer = trainerRepository.findById(dto.getTrainerId())
                        .orElseThrow(() -> new ResourceNotFoundException("Trainer", dto.getTrainerId()));
                member.setTrainer(newTrainer);
                newTrainer.setMemberCount(
                        newTrainer.getMemberCount() != null ? newTrainer.getMemberCount() + 1 : 1);
                trainerRepository.save(newTrainer);
            } else {
                member.setTrainer(null);
            }
        }

        Member updated = memberRepository.save(member);
        return toDTO(updated);
    }

    @Transactional
    public void deactivateMember(Long id) {
        Member member = memberRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Member", id));
        if ("INACTIVE".equals(member.getStatus())) {
            return;
        }
        member.setStatus("INACTIVE");

        // Decrement trainer count
        if (member.getTrainer() != null) {
            Trainer trainer = member.getTrainer();
            trainer.setMemberCount(Math.max(0, trainer.getMemberCount() - 1));
            trainerRepository.save(trainer);
        }

        memberRepository.save(member);
    }

    public List<MemberDTO> getExpiringMembers(int days) {
        LocalDate start = LocalDate.now();
        LocalDate end = start.plusDays(days);
        return memberRepository.findMembersExpiringBetween(start, end).stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    @Transactional
    public MemberDTO activateMember(Long id) {
        Member member = memberRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Member", id));
        if ("ACTIVE".equals(member.getStatus())) {
            return toDTO(member);
        }
        member.setStatus("ACTIVE");

        // Increment trainer count
        if (member.getTrainer() != null) {
            Trainer trainer = member.getTrainer();
            trainer.setMemberCount(trainer.getMemberCount() + 1);
            trainerRepository.save(trainer);
        }

        Member updated = memberRepository.save(member);
        return toDTO(updated);
    }


    // Scheduled task to automatically deactivate expired members
    // Runs every hour
    @Scheduled(fixedDelay = 3600000, initialDelay = 60000)
    @Transactional
    public void updateExpiredMembers() {
        LocalDate today = LocalDate.now();
        List<Member> expiredMembers = memberRepository.findAll().stream()
                .filter(m -> m.getExpiryDate() != null 
                        && m.getExpiryDate().isBefore(today) 
                        && "ACTIVE".equals(m.getStatus()))
                .collect(Collectors.toList());

        for (Member member : expiredMembers) {
            member.setStatus("INACTIVE");
            if (member.getTrainer() != null) {
                Trainer trainer = member.getTrainer();
                trainer.setMemberCount(Math.max(0,
                        trainer.getMemberCount() != null ? trainer.getMemberCount() - 1 : 0));
                trainerRepository.save(trainer);
            }
            memberRepository.save(member);
        }

        if (!expiredMembers.isEmpty()) {
            System.out.println("Updated " + expiredMembers.size() + " expired members to INACTIVE status");
        }
    }

    private MemberDTO toDTO(Member member) {
        return MemberDTO.builder()
                .memberId(member.getMemberId())
                .name(member.getName())
                .email(member.getEmail())
                .phone(member.getPhone())
                .age(member.getAge())
                .gender(member.getGender())
                .address(member.getAddress())
                .photoUrl(member.getPhotoUrl())
                .planId(member.getPlan() != null ? member.getPlan().getPlanId() : null)
                .planName(member.getPlan() != null ? member.getPlan().getPlanName() : null)
                .trainerId(member.getTrainer() != null ? member.getTrainer().getTrainerId() : null)
                .trainerName(member.getTrainer() != null ? member.getTrainer().getName() : null)
                .joinDate(member.getJoinDate())
                .expiryDate(member.getExpiryDate())
                .status(member.getStatus())
                .build();
    }
}
