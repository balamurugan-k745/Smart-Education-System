package com.smartedu.repository;

import com.smartedu.entity.ClassEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ClassRepository extends JpaRepository<ClassEntity, Long> {
    List<ClassEntity> findByStatus(String status);
    List<ClassEntity> findByCategoryAndStatus(String category, String status);
    List<ClassEntity> findByVolunteerId(Long volunteerId);
    long countByStatus(String status);
}