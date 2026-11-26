package com.gym.repository;

import com.gym.entity.Plan;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PlanRepository extends JpaRepository<Plan, Long> {

    List<Plan> findByIsActiveTrue();

    List<Plan> findByIsActiveFalse();

    boolean existsByPlanName(String planName);
}
