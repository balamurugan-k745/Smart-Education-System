package com.smartedu.controller;

import com.smartedu.entity.*;
import com.smartedu.repository.*;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/parent")
public class ParentController {

    private final StudentRepository studentRepo;
    private final EnrollmentRepository enrollmentRepo;

    public ParentController(StudentRepository studentRepo,
                            EnrollmentRepository enrollmentRepo) {
        this.studentRepo = studentRepo;
        this.enrollmentRepo = enrollmentRepo;
    }

    @GetMapping("/{parentId}/children")
    public ResponseEntity<?> myChildren(@PathVariable Long parentId) {
        return ResponseEntity.ok(studentRepo.findByParentId(parentId));
    }

    @GetMapping("/student/{studentId}/classes")
    public ResponseEntity<?> childClasses(@PathVariable Long studentId) {
        return ResponseEntity.ok(enrollmentRepo.findByStudentId(studentId));
    }
}