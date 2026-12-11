package com.smartedu.controller;

import com.smartedu.entity.*;
import com.smartedu.repository.*;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/student")
public class StudentController {

    private final StudentRepository studentRepo;
    private final ClassRepository classRepo;
    private final EnrollmentRepository enrollmentRepo;
    private final ParentRepository parentRepo;

    public StudentController(StudentRepository studentRepo,
                             ClassRepository classRepo,
                             EnrollmentRepository enrollmentRepo,
                             ParentRepository parentRepo) {
        this.studentRepo = studentRepo;
        this.classRepo = classRepo;
        this.enrollmentRepo = enrollmentRepo;
        this.parentRepo = parentRepo;
    }
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody Map<String, Object> body) {
        Student student = new Student();
        student.setName((String) body.get("name"));
        student.setAge(Integer.parseInt(body.get("age").toString()));
        student.setStandard((String) body.get("standard"));
        student.setSchoolName((String) body.get("schoolName"));
        student.setStatus("PENDING");

        Object parentIdObj = body.get("parentId");
        if (parentIdObj != null) {
            Long parentId = Long.parseLong(parentIdObj.toString());
            parentRepo.findById(parentId).ifPresent(student::setParent);
        }

        studentRepo.save(student);
        return ResponseEntity.ok(Map.of("message", "Student registered. Awaiting approval."));
    }

    @GetMapping("/classes")
    public ResponseEntity<?> browseClasses(
            @RequestParam(required = false) String category) {
        if (category != null) {
            return ResponseEntity.ok(
                    classRepo.findByCategoryAndStatus(category, "UPCOMING"));
        }
        return ResponseEntity.ok(classRepo.findByStatus("UPCOMING"));
    }

    @PostMapping("/enroll")
    public ResponseEntity<?> enroll(@RequestBody Map<String, Long> req) {
        Long studentId = req.get("studentId");
        Long classId = req.get("classId");

        Student s = studentRepo.findById(studentId).orElseThrow();
        ClassEntity c = classRepo.findById(classId).orElseThrow();

        if (!"APPROVED".equals(s.getStatus()))
            return ResponseEntity.badRequest()
                    .body(Map.of("error", "Student not approved yet"));

        long enrolled = enrollmentRepo.countByClassEntity(c);
        if (enrolled >= c.getCapacity())
            return ResponseEntity.badRequest()
                    .body(Map.of("error", "Class is full"));

        Enrollment enrollment = new Enrollment();
        enrollment.setStudent(s);
        enrollment.setClassEntity(c);
        enrollment.setStatus("ENROLLED");
        enrollmentRepo.save(enrollment);

        return ResponseEntity.ok(Map.of("message", "Enrolled successfully!"));
    }

    @GetMapping("/{studentId}/my-classes")
    public ResponseEntity<?> myClasses(@PathVariable Long studentId) {
        return ResponseEntity.ok(enrollmentRepo.findByStudentId(studentId));
    }
}