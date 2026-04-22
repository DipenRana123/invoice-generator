package com.invoice.backend.service;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.invoice.backend.model.User;
import com.invoice.backend.repository.UserRepository;
import com.invoice.backend.util.JwtUtil;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    public AuthService(UserRepository userRepository, PasswordEncoder passwordEncoder, JwtUtil jwtUtil) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtUtil = jwtUtil;
    }

    public User signup(String name, String email, String rawPassword, String companyName, 
                      String companyAddress, String companyCity, String companyState, 
                      String companyZip, String companyCountry, String companyPhone, 
                      String companyEmail, String companyWebsite, String companyTaxId) {
        if (userRepository.existsByEmail(email)) {
            throw new RuntimeException("Email already exists");
        }
        User u = new User();
        u.setName(name);
        u.setEmail(email);
        u.setPassword(passwordEncoder.encode(rawPassword));
        u.setCompanyName(companyName);
        u.setCompanyAddress(companyAddress);
        u.setCompanyCity(companyCity);
        u.setCompanyState(companyState);
        u.setCompanyZip(companyZip);
        u.setCompanyCountry(companyCountry);
        u.setCompanyPhone(companyPhone);
        u.setCompanyEmail(companyEmail);
        u.setCompanyWebsite(companyWebsite);
        u.setCompanyTaxId(companyTaxId);
        return userRepository.save(u);
    }

    public Map<String, Object> login(String email, String rawPassword) {
        Optional<User> userOpt = userRepository.findByEmail(email);
        if (userOpt.isEmpty()) throw new RuntimeException("Invalid credentials");
        User u = userOpt.get();
        if (!passwordEncoder.matches(rawPassword, u.getPassword())) throw new RuntimeException("Invalid credentials");
        
        String token = jwtUtil.generateToken(u.getEmail());
        Map<String, Object> response = new HashMap<>();
        response.put("token", token);
        
        Map<String, Object> userInfo = new HashMap<>();
        userInfo.put("id", u.getId());
        userInfo.put("name", u.getName());
        userInfo.put("email", u.getEmail());
        userInfo.put("companyName", u.getCompanyName() != null ? u.getCompanyName() : "");
        userInfo.put("companyEmail", u.getCompanyEmail() != null ? u.getCompanyEmail() : "");
        
        response.put("user", userInfo);
        return response;
    }
}
