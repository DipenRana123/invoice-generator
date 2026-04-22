package com.invoice.backend.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/templates")
public class TemplateController {

    @GetMapping
    public ResponseEntity<?> list() {
        List<Object> templates = List.of(
                java.util.Map.of("id", "modern", "name", "Modern", "description", "Clean blue professional design"),
                java.util.Map.of("id", "classic", "name", "Classic", "description", "Traditional black & white")
        );
        return ResponseEntity.ok(java.util.Map.of("success", true, "data", templates));
    }
}
