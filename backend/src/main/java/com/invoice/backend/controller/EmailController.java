package com.invoice.backend.controller;

import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.invoice.backend.dto.EmailRequest;
import com.invoice.backend.service.EmailService;

@RestController
@RequestMapping("/api/email")
public class EmailController {

    private final EmailService emailService;

    public EmailController(EmailService emailService) {
        this.emailService = emailService;
    }

    @PostMapping("/send")
    public ResponseEntity<?> sendEmail(@RequestBody EmailRequest request) {
        try {
            System.out.println("Email send request received");
            System.out.println("To: " + request.getTo());
            System.out.println("Subject: " + request.getSubject());
            System.out.println("HTML Body length: " + (request.getHtmlBody() != null ? request.getHtmlBody().length() : 0));
            
            emailService.sendHtmlEmail(request.getTo(), request.getSubject(), request.getHtmlBody());
            System.out.println("Email sent successfully");
            return ResponseEntity.ok(Map.of("success", true, "message", "Email sent successfully"));
        } catch (Exception e) {
            System.err.println("Error sending email: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.badRequest().body(Map.of("success", false, "message", "Failed to send email: " + e.getMessage()));
        }
    }
}
