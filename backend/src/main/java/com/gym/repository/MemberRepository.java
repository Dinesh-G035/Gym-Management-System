package com.gym.repository;

import com.gym.entity.Member;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface MemberRepository extends JpaRepository<Member, Long> {

    List<Member> findByStatus(String status);

    List<Member> findByTrainerTrainerId(Long trainerId);

    List<Member> findByPlanPlanId(Long planId);

    @Query("SELECT m FROM Member m WHERE m.expiryDate BETWEEN :start AND :end AND m.status = 'ACTIVE'")
    List<Member> findMembersExpiringBetween(@Param("start") LocalDate start, @Param("end") LocalDate end);

    @Query("SELECT m FROM Member m WHERE LOWER(m.name) LIKE LOWER(CONCAT('%', :query, '%')) " +
           "OR LOWER(m.email) LIKE LOWER(CONCAT('%', :query, '%')) " +
           "OR m.phone LIKE CONCAT('%', :query, '%')")
    List<Member> searchMembers(@Param("query") String query);

    boolean existsByEmail(String email);

    long countByStatus(String status);
}
