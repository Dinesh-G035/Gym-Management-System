package com.gym.controller;

import com.gym.dto.InquiryDTO;
import com.gym.service.InquiryService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/inquiries")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class InquiryController {

    private final InquiryService inquiryService;

    @GetMapping
    public ResponseEntity<List<InquiryDTO>> getAllInquiries() {
        return ResponseEntity.ok(inquiryService.getAllInquiries());
    }

    @PostMapping
    public ResponseEntity<InquiryDTO> createInquiry(@Valid @RequestBody InquiryDTO dto) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(inquiryService.createInquiry(dto));
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<InquiryDTO> updateInquiryStatus(
            @PathVariable Long id,
            @Valid @RequestBody InquiryDTO dto) {
        return ResponseEntity.ok(inquiryService.updateInquiryStatus(id, dto.getStatus()));
    }
}
