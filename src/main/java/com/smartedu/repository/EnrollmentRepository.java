package com.smartedu.repository;

import com.smartedu.entity.Enrollment;
import com.smartedu.entity.ClassEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface EnrollmentRepository extends JpaRepository<Enrollment, Long> {
    List<Enrollment> findByStudentId(Long studentId);
    List<Enrollment> findByClassEntityId(Long classId);
    long countByClassEntity(ClassEntity classEntity);
    boolean existsByStudentIdAndClassEntityId(Long studentId, Long classId);
}