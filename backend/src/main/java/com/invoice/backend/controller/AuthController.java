package com.invoice.backend.controller;

import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.invoice.backend.model.User;
import com.invoice.backend.service.AuthService;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/signup")
    public ResponseEntity<?> signup(@RequestBody Map<String, String> body) {
        String name = body.get("name");
        String email = body.get("email");
        String password = body.get("password");
        String companyName = body.get("companyName");
        String companyAddress = body.get("companyAddress");
        String companyCity = body.get("companyCity");
        String companyState = body.get("companyState");
        String companyZip = body.get("companyZip");
        String companyCountry = body.get("companyCountry");
        String companyPhone = body.get("companyPhone");
        String companyEmail = body.get("companyEmail");
        String companyWebsite = body.get("companyWebsite");
        String companyTaxId = body.get("companyTaxId");
        
        User user = authService.signup(name, email, password, companyName, companyAddress, 
                                       companyCity, companyState, companyZip, companyCountry,
                                       companyPhone, companyEmail, companyWebsite, companyTaxId);
        return ResponseEntity.ok(Map.of("success", true, "user", Map.of(
            "id", user.getId(), 
            "name", user.getName(), 
            "email", user.getEmail(),
            "companyName", user.getCompanyName() != null ? user.getCompanyName() : ""
        )));
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> body) {
        String email = body.get("email");
        String password = body.get("password");
        Map<String, Object> loginResponse = authService.login(email, password);
        return ResponseEntity.ok(Map.of("success", true, "token", loginResponse.get("token"), "user", loginResponse.get("user")));
    }

    @PostMapping("/forgot-password")
    public ResponseEntity<?> forgot(@RequestBody Map<String, String> body) {
        // stub - send reset email workflow implementation here
        return ResponseEntity.ok(Map.of("success", true, "message", "Password reset email sent"));
    }

    @PostMapping("/reset-password")
    public ResponseEntity<?> reset(@RequestBody Map<String, String> body) {
        // stub - verify token and reset password
        return ResponseEntity.ok(Map.of("success", true, "message", "Password reset successfully"));
    }
}
