package com.gym.controller;

import com.gym.dto.MemberDTO;
import com.gym.dto.RenewalDTO;
import com.gym.service.MemberService;
import com.gym.service.RenewalService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/renewals")
@RequiredArgsConstructor
public class RenewalController {

    private final RenewalService renewalService;
    private final MemberService memberService;

    @GetMapping
    public ResponseEntity<List<RenewalDTO>> getAllRenewals() {
        return ResponseEntity.ok(renewalService.getAllRenewals());
    }

    @GetMapping("/expiring")
    public ResponseEntity<List<MemberDTO>> getExpiringMembers(
            @RequestParam(defaultValue = "30") int days) {
        return ResponseEntity.ok(memberService.getExpiringMembers(days));
    }

    @PostMapping
    public ResponseEntity<RenewalDTO> renewMembership(@Valid @RequestBody RenewalDTO dto) {
        RenewalDTO renewed = renewalService.renewMembership(dto);
        return ResponseEntity.status(HttpStatus.CREATED).body(renewed);
    }

    @GetMapping("/{memberId}")
    public ResponseEntity<List<RenewalDTO>> getRenewalHistory(@PathVariable Long memberId) {
        return ResponseEntity.ok(renewalService.getRenewalsByMember(memberId));
    }
}
