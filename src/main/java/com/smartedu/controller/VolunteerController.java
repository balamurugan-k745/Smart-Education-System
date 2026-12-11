package com.smartedu.controller;

import com.smartedu.entity.*;
import com.smartedu.repository.*;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/volunteer")
public class VolunteerController {

    private final ClassRepository classRepo;
    private final EnrollmentRepository enrollmentRepo;

    public VolunteerController(ClassRepository classRepo,
                               EnrollmentRepository enrollmentRepo) {
        this.classRepo = classRepo;
        this.enrollmentRepo = enrollmentRepo;
    }

    @GetMapping("/{volunteerId}/classes")
    public ResponseEntity<?> myClasses(@PathVariable Long volunteerId) {
        return ResponseEntity.ok(classRepo.findByVolunteerId(volunteerId));
    }

    @GetMapping("/classes/{classId}/students")
    public ResponseEntity<?> studentsInClass(@PathVariable Long classId) {
        return ResponseEntity.ok(enrollmentRepo.findByClassEntityId(classId));
    }
}