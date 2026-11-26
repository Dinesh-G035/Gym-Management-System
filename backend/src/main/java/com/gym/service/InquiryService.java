package com.gym.service;

import com.gym.dto.InquiryDTO;
import com.gym.entity.Inquiry;
import com.gym.exception.ResourceNotFoundException;
import com.gym.repository.InquiryRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class InquiryService {

    private final InquiryRepository inquiryRepository;

    public List<InquiryDTO> getAllInquiries() {
        return inquiryRepository.findAll().stream()
                .map(this::toDTO)
                .toList();
    }

    @Transactional
    public InquiryDTO createInquiry(InquiryDTO dto) {
        Inquiry inquiry = Inquiry.builder()
                .name(dto.getName())
                .email(dto.getEmail())
                .phone(dto.getPhone())
                .interest(dto.getInterest())
                .message(dto.getMessage())
                .status(dto.getStatus() == null || dto.getStatus().isBlank() ? "NEW" : dto.getStatus())
                .build();

        return toDTO(inquiryRepository.save(inquiry));
    }

    @Transactional
    public InquiryDTO updateInquiryStatus(Long id, String status) {
        if (status == null || status.isBlank()) {
            throw new IllegalArgumentException("Status is required");
        }
        if (!List.of("NEW", "CONTACTED", "RESOLVED").contains(status)) {
            throw new IllegalArgumentException("Invalid inquiry status");
        }
        Inquiry inquiry = inquiryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Inquiry", id));
        inquiry.setStatus(status);
        return toDTO(inquiryRepository.save(inquiry));
    }

    private InquiryDTO toDTO(Inquiry inquiry) {
        return InquiryDTO.builder()
                .id(inquiry.getId())
                .name(inquiry.getName())
                .email(inquiry.getEmail())
                .phone(inquiry.getPhone())
                .interest(inquiry.getInterest())
                .message(inquiry.getMessage())
                .dateSubmitted(inquiry.getDateSubmitted())
                .status(inquiry.getStatus())
                .build();
    }
}
