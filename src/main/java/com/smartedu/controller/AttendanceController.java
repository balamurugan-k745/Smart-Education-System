package com.smartedu.controller;

import com.smartedu.entity.Attendance;
import com.smartedu.entity.ClassEntity;
import com.smartedu.entity.Student;
import com.smartedu.repository.AttendanceRepository;
import com.smartedu.repository.ClassRepository;
import com.smartedu.repository.EnrollmentRepository;
import com.smartedu.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/attendance")
@CrossOrigin(origins = "http://localhost:3000")
public class AttendanceController {

    @Autowired
    private AttendanceRepository attendanceRepo;

    @Autowired
    private ClassRepository classRepo;

    @Autowired
    private StudentRepository studentRepo;

    @Autowired
    private EnrollmentRepository enrollmentRepo;

    // Get students enrolled in a class
    @GetMapping("/class/{classId}/students")
    public ResponseEntity<?> getEnrolledStudents(@PathVariable Long classId) {
        return ResponseEntity.ok(
                enrollmentRepo.findByClassEntityId(classId)
        );
    }

    // Get attendance for a class on a date
    @GetMapping("/class/{classId}/date/{date}")
    public ResponseEntity<?> getAttendance(
            @PathVariable Long classId,
            @PathVariable String date) {
        LocalDate localDate = LocalDate.parse(date);
        return ResponseEntity.ok(
                attendanceRepo.findByClassEntityIdAndDate(classId, localDate)
        );
    }

    // Save attendance
    @PostMapping("/save")
    public ResponseEntity<?> saveAttendance(
            @RequestBody List<AttendanceRequest> requests) {
        for (AttendanceRequest req : requests) {
            // Check if already exists
            boolean exists = attendanceRepo
                    .existsByStudentIdAndClassEntityIdAndDate(
                            req.getStudentId(), req.getClassId(),
                            LocalDate.parse(req.getDate()));

            if (!exists) {
                Student student = studentRepo.findById(req.getStudentId())
                        .orElse(null);
                ClassEntity classEntity = classRepo.findById(req.getClassId())
                        .orElse(null);

                if (student != null && classEntity != null) {
                    Attendance attendance = new Attendance();
                    attendance.setStudent(student);
                    attendance.setClassEntity(classEntity);
                    attendance.setDate(LocalDate.parse(req.getDate()));
                    attendance.setStatus(req.getStatus());
                    attendanceRepo.save(attendance);
                }
            }
        }
        return ResponseEntity.ok("Attendance saved successfully!");
    }

    // Inner class
    public static class AttendanceRequest {
        private Long studentId;
        private Long classId;
        private String date;
        private String status;

        public Long getStudentId() { return studentId; }
        public void setStudentId(Long studentId) { this.studentId = studentId; }
        public Long getClassId() { return classId; }
        public void setClassId(Long classId) { this.classId = classId; }
        public String getDate() { return date; }
        public void setDate(String date) { this.date = date; }
        public String getStatus() { return status; }
        public void setStatus(String status) { this.status = status; }
    }
}