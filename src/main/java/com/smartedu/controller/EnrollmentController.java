package com.smartedu.controller;

import com.smartedu.entity.ClassEntity;
import com.smartedu.entity.Enrollment;
import com.smartedu.entity.Student;
import com.smartedu.repository.ClassRepository;
import com.smartedu.repository.EnrollmentRepository;
import com.smartedu.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/enrollment")
@CrossOrigin(origins = "http://localhost:3000")
public class EnrollmentController {

    @Autowired
    private EnrollmentRepository enrollmentRepo;

    @Autowired
    private StudentRepository studentRepo;

    @Autowired
    private ClassRepository classRepo;

    // Get all available classes for enrollment
    @GetMapping("/available-classes")
    public ResponseEntity<?> getAvailableClasses() {
        List<ClassEntity> classes = classRepo.findAll();
        return ResponseEntity.ok(classes);
    }

    // Enroll a student in a class
    @PostMapping("/enroll")
    public ResponseEntity<?> enroll(@RequestBody EnrollRequest request) {
        Optional<Student> studentOpt = studentRepo.findById(request.getStudentId());
        Optional<ClassEntity> classOpt = classRepo.findById(request.getClassId());

        if (studentOpt.isEmpty() || classOpt.isEmpty()) {
            return ResponseEntity.badRequest().body("Student or Class not found!");
        }

        // Check if already enrolled
        boolean alreadyEnrolled = enrollmentRepo.existsByStudentIdAndClassEntityId(
                request.getStudentId(), request.getClassId());
        if (alreadyEnrolled) {
            return ResponseEntity.badRequest().body("Already enrolled in this class!");
        }

        Enrollment enrollment = new Enrollment();
        enrollment.setStudent(studentOpt.get());
        enrollment.setClassEntity(classOpt.get());
        enrollment.setEnrolledDate(LocalDateTime.now());
        enrollment.setStatus("ACTIVE");

        enrollmentRepo.save(enrollment);
        return ResponseEntity.ok("Enrolled successfully!");
    }

    // Get enrollments for a student
    @GetMapping("/student/{studentId}")
    public ResponseEntity<?> getStudentEnrollments(@PathVariable Long studentId) {
        return ResponseEntity.ok(enrollmentRepo.findByStudentId(studentId));
    }

    // Unenroll
    @DeleteMapping("/{enrollmentId}")
    public ResponseEntity<?> unenroll(@PathVariable Long enrollmentId) {
        enrollmentRepo.deleteById(enrollmentId);
        return ResponseEntity.ok("Unenrolled successfully!");
    }

    // Inner class for request body
    public static class EnrollRequest {
        private Long studentId;
        private Long classId;

        public Long getStudentId() { return studentId; }
        public void setStudentId(Long studentId) { this.studentId = studentId; }
        public Long getClassId() { return classId; }
        public void setClassId(Long classId) { this.classId = classId; }
    }
}