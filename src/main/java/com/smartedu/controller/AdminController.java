package com.smartedu.controller;

import com.smartedu.entity.*;
import com.smartedu.repository.*;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private final StudentRepository studentRepo;
    private final VolunteerRepository volunteerRepo;
    private final ClassRepository classRepo;
    private final EnrollmentRepository enrollmentRepo;

    public AdminController(StudentRepository studentRepo,
                           VolunteerRepository volunteerRepo,
                           ClassRepository classRepo,
                           EnrollmentRepository enrollmentRepo) {
        this.studentRepo = studentRepo;
        this.volunteerRepo = volunteerRepo;
        this.classRepo = classRepo;
        this.enrollmentRepo = enrollmentRepo;
    }

    @GetMapping("/dashboard")
    public ResponseEntity<?> dashboard() {
        Map<String, Object> stats = new HashMap<>();
        stats.put("totalStudents", studentRepo.count());
        stats.put("approvedStudents", studentRepo.countByStatus("APPROVED"));
        stats.put("pendingStudents", studentRepo.countByStatus("PENDING"));
        stats.put("totalVolunteers", volunteerRepo.count());
        stats.put("verifiedVolunteers", volunteerRepo.countByVerified(true));
        stats.put("totalClasses", classRepo.count());
        stats.put("upcomingClasses", classRepo.countByStatus("UPCOMING"));
        stats.put("totalEnrollments", enrollmentRepo.count());
        return ResponseEntity.ok(stats);
    }

    @GetMapping("/students")
    public ResponseEntity<?> getAllStudents() {
        return ResponseEntity.ok(studentRepo.findAll());
    }

    @PutMapping("/students/{id}/approve")
    public ResponseEntity<?> approveStudent(@PathVariable Long id) {
        Student s = studentRepo.findById(id).orElseThrow();
        s.setStatus("APPROVED");
        studentRepo.save(s);
        return ResponseEntity.ok(Map.of("message", "Student approved"));
    }

    @PutMapping("/students/{id}/reject")
    public ResponseEntity<?> rejectStudent(@PathVariable Long id) {
        Student s = studentRepo.findById(id).orElseThrow();
        s.setStatus("REJECTED");
        studentRepo.save(s);
        return ResponseEntity.ok(Map.of("message", "Student rejected"));
    }

    @GetMapping("/volunteers")
    public ResponseEntity<?> getAllVolunteers() {
        return ResponseEntity.ok(volunteerRepo.findAll());
    }

    @PutMapping("/volunteers/{id}/verify")
    public ResponseEntity<?> verifyVolunteer(@PathVariable Long id) {
        Volunteer v = volunteerRepo.findById(id).orElseThrow();
        v.setVerified(true);
        volunteerRepo.save(v);
        return ResponseEntity.ok(Map.of("message", "Volunteer verified"));
    }

    @GetMapping("/classes")
    public ResponseEntity<?> getAllClasses() {
        return ResponseEntity.ok(classRepo.findAll());
    }

    @PostMapping("/classes")
    public ResponseEntity<?> createClass(@RequestBody Map<String, Object> body) {
        ClassEntity classEntity = new ClassEntity();
        classEntity.setTitle((String) body.get("className"));
        classEntity.setCategory((String) body.get("skill"));
        classEntity.setVenue((String) body.get("location"));
        classEntity.setDescription((String) body.get("schedule"));
        classEntity.setCapacity(Integer.parseInt(body.get("capacity").toString()));
        classEntity.setStatus("UPCOMING");

        Object volunteerIdObj = body.get("volunteerId");
        if (volunteerIdObj != null && !volunteerIdObj.toString().isEmpty()) {
            Long volunteerId = Long.parseLong(volunteerIdObj.toString());
            volunteerRepo.findById(volunteerId).ifPresent(classEntity::setVolunteer);
        }

        classRepo.save(classEntity);
        return ResponseEntity.ok(Map.of("message", "Class created successfully"));
    }

    @DeleteMapping("/classes/{id}")
    public ResponseEntity<?> deleteClass(@PathVariable Long id) {
        classRepo.deleteById(id);
        return ResponseEntity.ok(Map.of("message", "Class deleted"));
    }
}