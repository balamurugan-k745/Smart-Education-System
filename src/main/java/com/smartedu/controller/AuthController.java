package com.smartedu.controller;

import com.smartedu.entity.*;
import com.smartedu.repository.*;
import com.smartedu.security.JwtUtil;
import org.springframework.http.*;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final ParentRepository parentRepo;
    private final VolunteerRepository volunteerRepo;
    private final AdminRepository adminRepo;
    private final JwtUtil jwtUtil;
    private final PasswordEncoder encoder;

    public AuthController(ParentRepository parentRepo,
                          VolunteerRepository volunteerRepo,
                          AdminRepository adminRepo,
                          JwtUtil jwtUtil,
                          PasswordEncoder encoder) {
        this.parentRepo = parentRepo;
        this.volunteerRepo = volunteerRepo;
        this.adminRepo = adminRepo;
        this.jwtUtil = jwtUtil;
        this.encoder = encoder;
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> req) {
        String email = req.get("email");
        String password = req.get("password");
        String role = req.get("role");

        try {
            if ("ADMIN".equals(role)) {
                Admin admin = adminRepo.findByEmail(email)
                        .orElseThrow(() -> new RuntimeException("Admin not found"));
                if (!encoder.matches(password, admin.getPassword()))
                    return ResponseEntity.status(401).body(Map.of("error", "Invalid credentials"));
                String token = jwtUtil.generateToken(email, "ADMIN");
                return ResponseEntity.ok(Map.of(
                        "token", token,
                        "role", "ADMIN",
                        "name", admin.getName(),
                        "id", admin.getId()
                ));
            } else if ("VOLUNTEER".equals(role)) {
                Volunteer v = volunteerRepo.findByEmail(email)
                        .orElseThrow(() -> new RuntimeException("Volunteer not found"));
                if (!encoder.matches(password, v.getPassword()))
                    return ResponseEntity.status(401).body(Map.of("error", "Invalid credentials"));
                String token = jwtUtil.generateToken(email, "VOLUNTEER");
                return ResponseEntity.ok(Map.of(
                        "token", token,
                        "role", "VOLUNTEER",
                        "name", v.getName(),
                        "id", v.getId()
                ));
            } else if ("PARENT".equals(role)) {
                Parent p = parentRepo.findByEmail(email)
                        .orElseThrow(() -> new RuntimeException("Parent not found"));
                if (!encoder.matches(password, p.getPassword()))
                    return ResponseEntity.status(401).body(Map.of("error", "Invalid credentials"));
                String token = jwtUtil.generateToken(email, "PARENT");
                return ResponseEntity.ok(Map.of(
                        "token", token,
                        "role", "PARENT",
                        "name", p.getName(),
                        "id", p.getId()
                ));
            }
        } catch (Exception e) {
            return ResponseEntity.status(401).body(Map.of("error", e.getMessage()));
        }
        return ResponseEntity.badRequest().body(Map.of("error", "Invalid role"));
    }

    @PostMapping("/register/parent")
    public ResponseEntity<?> registerParent(@RequestBody Parent parent) {
        parent.setPassword(encoder.encode(parent.getPassword()));
        parentRepo.save(parent);
        return ResponseEntity.ok(Map.of("message", "Parent registered successfully"));
    }

    @PostMapping("/register/volunteer")
    public ResponseEntity<?> registerVolunteer(@RequestBody Volunteer volunteer) {
        volunteer.setPassword(encoder.encode(volunteer.getPassword()));
        volunteerRepo.save(volunteer);
        return ResponseEntity.ok(Map.of("message", "Volunteer registered. Awaiting admin verification."));
    }
}