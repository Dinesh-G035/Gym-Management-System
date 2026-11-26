package com.gym.service;

import com.gym.dto.AssignTrainerDTO;
import com.gym.dto.MemberDTO;
import com.gym.dto.TrainerDTO;
import com.gym.entity.Member;
import com.gym.entity.Trainer;
import com.gym.exception.ResourceNotFoundException;
import com.gym.repository.MemberRepository;
import com.gym.repository.TrainerRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class TrainerService {

    private final TrainerRepository trainerRepository;
    private final MemberRepository memberRepository;

    public List<TrainerDTO> getAllTrainers() {
        return trainerRepository.findAll().stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    public TrainerDTO getTrainerById(Long id) {
        Trainer trainer = trainerRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Trainer", id));
        return toDTO(trainer);
    }

    @Transactional
    public TrainerDTO createTrainer(TrainerDTO dto) {
        if (dto.getEmail() != null && trainerRepository.existsByEmail(dto.getEmail())) {
            throw new IllegalArgumentException("Email already exists: " + dto.getEmail());
        }

        Trainer trainer = Trainer.builder()
                .name(dto.getName())
                .email(dto.getEmail())
                .phone(dto.getPhone())
                .specialization(dto.getSpecialization())
                .availability(dto.getAvailability() != null ? dto.getAvailability() : "Available")
                .memberCount(0)
                .build();

        Trainer saved = trainerRepository.save(trainer);
        return toDTO(saved);
    }

    @Transactional
    public TrainerDTO updateTrainer(Long id, TrainerDTO dto) {
        Trainer trainer = trainerRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Trainer", id));

        trainer.setName(dto.getName());
        trainer.setEmail(dto.getEmail());
        trainer.setPhone(dto.getPhone());
        trainer.setSpecialization(dto.getSpecialization());
        if (dto.getAvailability() != null) {
            trainer.setAvailability(dto.getAvailability());
        }

        Trainer updated = trainerRepository.save(trainer);
        return toDTO(updated);
    }

    @Transactional
    public void deleteTrainer(Long id) {
        Trainer trainer = trainerRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Trainer", id));

        // Unassign trainer from all members
        List<Member> members = memberRepository.findByTrainerTrainerId(id);
        for (Member m : members) {
            m.setTrainer(null);
            memberRepository.save(m);
        }

        trainerRepository.delete(trainer);
    }

    @Transactional
    public MemberDTO assignTrainerToMember(AssignTrainerDTO dto) {
        Trainer trainer = trainerRepository.findById(dto.getTrainerId())
                .orElseThrow(() -> new ResourceNotFoundException("Trainer", dto.getTrainerId()));

        Member member = memberRepository.findById(dto.getMemberId())
                .orElseThrow(() -> new ResourceNotFoundException("Member", dto.getMemberId()));

        if (member.getTrainer() != null
                && dto.getTrainerId().equals(member.getTrainer().getTrainerId())) {
            return toMemberDTO(member);
        }

        // Unassign old trainer if exists
        if (member.getTrainer() != null) {
            Trainer oldTrainer = member.getTrainer();
            oldTrainer.setMemberCount(Math.max(0, oldTrainer.getMemberCount() - 1));
            trainerRepository.save(oldTrainer);
        }

        member.setTrainer(trainer);
        trainer.setMemberCount(trainer.getMemberCount() + 1);

        trainerRepository.save(trainer);
        Member saved = memberRepository.save(member);

        return toMemberDTO(saved);
    }

    public List<MemberDTO> getTrainerMembers(Long trainerId) {
        if (!trainerRepository.existsById(trainerId)) {
            throw new ResourceNotFoundException("Trainer", trainerId);
        }
        return memberRepository.findByTrainerTrainerId(trainerId).stream()
                .map(this::toMemberDTO)
                .collect(Collectors.toList());
    }

    private TrainerDTO toDTO(Trainer trainer) {
        return TrainerDTO.builder()
                .trainerId(trainer.getTrainerId())
                .name(trainer.getName())
                .email(trainer.getEmail())
                .phone(trainer.getPhone())
                .specialization(trainer.getSpecialization())
                .availability(trainer.getAvailability())
                .memberCount(trainer.getMemberCount())
                .build();
    }

    private MemberDTO toMemberDTO(Member member) {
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
