package com.invoice.backend.controller;

import java.util.HashMap;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.invoice.backend.model.Settings;
import com.invoice.backend.model.User;
import com.invoice.backend.repository.SettingsRepository;
import com.invoice.backend.repository.UserRepository;

@RestController
@RequestMapping("/api/settings")
public class SettingsController {

    private final SettingsRepository settingsRepository;
    private final UserRepository userRepository;

    public SettingsController(SettingsRepository settingsRepository, UserRepository userRepository) {
        this.settingsRepository = settingsRepository;
        this.userRepository = userRepository;
    }

    private User getCurrentUser() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    @GetMapping
    public ResponseEntity<Settings> getSettings() {
        User user = getCurrentUser();
        Settings settings = settingsRepository.findByUserId(user.getId())
                .orElseGet(() -> {
                    Settings newSettings = new Settings();
                    newSettings.setUser(user);
                    return settingsRepository.save(newSettings);
                });
        return ResponseEntity.ok(settings);
    }

    @PutMapping
    public ResponseEntity<Map<String, Object>> updateSettings(@RequestBody Settings updatedSettings) {
        User user = getCurrentUser();
        Settings settings = settingsRepository.findByUserId(user.getId())
                .orElseGet(() -> {
                    Settings newSettings = new Settings();
                    newSettings.setUser(user);
                    return newSettings;
                });

        // Update settings
        if (updatedSettings.getDefaultTemplate() != null) settings.setDefaultTemplate(updatedSettings.getDefaultTemplate());
        if (updatedSettings.getInvoicePrefix() != null) settings.setInvoicePrefix(updatedSettings.getInvoicePrefix());
        if (updatedSettings.getNextInvoiceNumber() != null) settings.setNextInvoiceNumber(updatedSettings.getNextInvoiceNumber());
        if (updatedSettings.getDefaultDueDays() != null) settings.setDefaultDueDays(updatedSettings.getDefaultDueDays());
        if (updatedSettings.getDefaultTaxRate() != null) settings.setDefaultTaxRate(updatedSettings.getDefaultTaxRate());
        if (updatedSettings.getDefaultCurrency() != null) settings.setDefaultCurrency(updatedSettings.getDefaultCurrency());
        if (updatedSettings.getDefaultNotes() != null) settings.setDefaultNotes(updatedSettings.getDefaultNotes());

        settingsRepository.save(settings);
        
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("message", "Settings updated successfully");
        return ResponseEntity.ok(response);
    }
}
