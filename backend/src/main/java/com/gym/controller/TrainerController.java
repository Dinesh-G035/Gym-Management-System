package com.gym.controller;

import com.gym.dto.AssignTrainerDTO;
import com.gym.dto.MemberDTO;
import com.gym.dto.TrainerDTO;
import com.gym.service.TrainerService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/trainers")
@RequiredArgsConstructor
public class TrainerController {

    private final TrainerService trainerService;

    @GetMapping
    public ResponseEntity<List<TrainerDTO>> getAllTrainers() {
        return ResponseEntity.ok(trainerService.getAllTrainers());
    }

    @GetMapping("/{id}")
    public ResponseEntity<TrainerDTO> getTrainerById(@PathVariable Long id) {
        return ResponseEntity.ok(trainerService.getTrainerById(id));
    }

    @PostMapping
    public ResponseEntity<TrainerDTO> createTrainer(@Valid @RequestBody TrainerDTO dto) {
        TrainerDTO created = trainerService.createTrainer(dto);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @PutMapping("/{id}")
    public ResponseEntity<TrainerDTO> updateTrainer(@PathVariable Long id, @Valid @RequestBody TrainerDTO dto) {
        return ResponseEntity.ok(trainerService.updateTrainer(id, dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTrainer(@PathVariable Long id) {
        trainerService.deleteTrainer(id);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/assign")
    public ResponseEntity<MemberDTO> assignTrainer(@Valid @RequestBody AssignTrainerDTO dto) {
        return ResponseEntity.ok(trainerService.assignTrainerToMember(dto));
    }

    @GetMapping("/{id}/members")
    public ResponseEntity<List<MemberDTO>> getTrainerMembers(@PathVariable Long id) {
        return ResponseEntity.ok(trainerService.getTrainerMembers(id));
    }
}
