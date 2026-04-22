package com.invoice.backend.controller;

import java.util.HashMap;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.invoice.backend.model.User;
import com.invoice.backend.repository.UserRepository;

@RestController
@RequestMapping("/api/user")
public class UserController {

    private final UserRepository userRepository;

    public UserController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @GetMapping("/me")
    public ResponseEntity<?> getCurrentUser(Authentication authentication) {
        String email = authentication.getName();
        User user = userRepository.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("User not found"));
        
        Map<String, Object> userInfo = new HashMap<>();
        userInfo.put("id", user.getId());
        userInfo.put("name", user.getName());
        userInfo.put("email", user.getEmail());
        userInfo.put("companyName", user.getCompanyName() != null ? user.getCompanyName() : "");
        userInfo.put("companyAddress", user.getCompanyAddress() != null ? user.getCompanyAddress() : "");
        userInfo.put("companyCity", user.getCompanyCity() != null ? user.getCompanyCity() : "");
        userInfo.put("companyState", user.getCompanyState() != null ? user.getCompanyState() : "");
        userInfo.put("companyZip", user.getCompanyZip() != null ? user.getCompanyZip() : "");
        userInfo.put("companyCountry", user.getCompanyCountry() != null ? user.getCompanyCountry() : "");
        userInfo.put("companyPhone", user.getCompanyPhone() != null ? user.getCompanyPhone() : "");
        userInfo.put("companyEmail", user.getCompanyEmail() != null ? user.getCompanyEmail() : "");
        userInfo.put("companyWebsite", user.getCompanyWebsite() != null ? user.getCompanyWebsite() : "");
        userInfo.put("companyTaxId", user.getCompanyTaxId() != null ? user.getCompanyTaxId() : "");
        
        return ResponseEntity.ok(Map.of("success", true, "data", userInfo));
    }

    @PutMapping("/profile")
    public ResponseEntity<?> updateProfile(@RequestBody Map<String, String> body, Authentication authentication) {
        String email = authentication.getName();
        User user = userRepository.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("User not found"));
        
        // Update user fields
        if (body.containsKey("name")) user.setName(body.get("name"));
        if (body.containsKey("companyName")) user.setCompanyName(body.get("companyName"));
        if (body.containsKey("companyAddress")) user.setCompanyAddress(body.get("companyAddress"));
        if (body.containsKey("companyCity")) user.setCompanyCity(body.get("companyCity"));
        if (body.containsKey("companyState")) user.setCompanyState(body.get("companyState"));
        if (body.containsKey("companyZip")) user.setCompanyZip(body.get("companyZip"));
        if (body.containsKey("companyCountry")) user.setCompanyCountry(body.get("companyCountry"));
        if (body.containsKey("companyPhone")) user.setCompanyPhone(body.get("companyPhone"));
        if (body.containsKey("companyEmail")) user.setCompanyEmail(body.get("companyEmail"));
        if (body.containsKey("companyWebsite")) user.setCompanyWebsite(body.get("companyWebsite"));
        if (body.containsKey("companyTaxId")) user.setCompanyTaxId(body.get("companyTaxId"));
        
        userRepository.save(user);
        
        return ResponseEntity.ok(Map.of("success", true, "message", "Profile updated successfully"));
    }
}
