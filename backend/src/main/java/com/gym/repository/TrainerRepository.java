package com.gym.repository;

import com.gym.entity.Trainer;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TrainerRepository extends JpaRepository<Trainer, Long> {

    List<Trainer> findByAvailability(String availability);

    List<Trainer> findBySpecializationContainingIgnoreCase(String specialization);

    boolean existsByEmail(String email);
}
