package com.smartedu.repository;

import com.smartedu.entity.Attendance;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDate;
import java.util.List;

public interface AttendanceRepository extends JpaRepository<Attendance, Long> {
    List<Attendance> findByClassEntityIdAndDate(Long classId, LocalDate date);
    List<Attendance> findByStudentId(Long studentId);
    boolean existsByStudentIdAndClassEntityIdAndDate(
            Long studentId, Long classId, LocalDate date);
}