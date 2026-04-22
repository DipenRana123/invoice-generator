package com.invoice.backend.util;

import java.io.IOException;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import com.invoice.backend.model.User;
import com.invoice.backend.repository.UserRepository;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter {

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private UserRepository userRepository;

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain) throws ServletException, IOException {
        String header = request.getHeader("Authorization");
        System.out.println("=== JWT Filter Debug ===");
        System.out.println("Request URI: " + request.getRequestURI());
        System.out.println("Authorization Header: " + (header != null ? "Present (length: " + header.length() + ")" : "Missing"));
        
        if (header != null && header.startsWith("Bearer ")) {
            String token = header.substring(7);
            System.out.println("Token extracted: " + token.substring(0, Math.min(20, token.length())) + "...");
            
            try {
                if (jwtUtil.validate(token)) {
                    String subject = jwtUtil.getSubject(token);
                    System.out.println("Token valid, subject (email): " + subject);
                    
                    // subject is user email
                    User user = userRepository.findByEmail(subject).orElse(null);
                    if (user != null) {
                        System.out.println("User found: " + user.getEmail());
                        UsernamePasswordAuthenticationToken auth = new UsernamePasswordAuthenticationToken(
                            subject, // Use email as principal instead of User object
                            null, 
                            user.getAuthorities()
                        );
                        SecurityContextHolder.getContext().setAuthentication(auth);
                        System.out.println("Authentication set successfully");
                    } else {
                        System.out.println("ERROR: User not found for email: " + subject);
                    }
                } else {
                    System.out.println("ERROR: Token validation failed");
                }
            } catch (Exception e) {
                System.out.println("ERROR: Exception during token validation: " + e.getMessage());
                e.printStackTrace();
            }
        } else {
            System.out.println("No Bearer token found");
        }
        System.out.println("========================");
        
        filterChain.doFilter(request, response);
    }
}
