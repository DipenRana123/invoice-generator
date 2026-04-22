package com.invoice.backend.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;

import com.invoice.backend.model.Invoice;
import com.invoice.backend.util.InvoiceTemplateRenderer;

import jakarta.mail.internet.MimeMessage;

@Service
public class EmailService {

    private final JavaMailSender mailSender;

    @Value("${spring.mail.username}")
    private String fromEmail;

    public EmailService(JavaMailSender mailSender) {
        this.mailSender = mailSender;
    }

    public void sendInvoiceEmail(Invoice invoice) throws Exception {
        if (invoice.getClient() == null || invoice.getClient().getEmail() == null) {
            throw new RuntimeException("Client email not found");
        }

        MimeMessage message = mailSender.createMimeMessage();
        MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");

        String companyName = invoice.getUser().getCompanyName() != null ? invoice.getUser().getCompanyName() : "Your Company";
        
        helper.setFrom(fromEmail);
        helper.setTo(invoice.getClient().getEmail());
        helper.setSubject("Invoice " + invoice.getInvoiceNumber() + " from " + companyName);

        // Use the template renderer to generate HTML matching the selected template
        String templateName = invoice.getTemplate() != null ? invoice.getTemplate() : "modern";
        String htmlContent = InvoiceTemplateRenderer.renderTemplate(invoice, templateName);
        helper.setText(htmlContent, true);

        mailSender.send(message);
    }

    public void sendHtmlEmail(String to, String subject, String htmlBody) throws Exception {
        try {
            MimeMessage message = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");

            helper.setFrom(fromEmail);
            helper.setTo(to);
            helper.setSubject(subject);
            helper.setText(htmlBody, true);

            mailSender.send(message);
            System.out.println("✓ Email sent successfully to: " + to);
        } catch (Exception e) {
            // Log email instead of failing if SMTP is not configured
            System.err.println("⚠ Failed to send email via SMTP. Email would have been sent to: " + to);
            System.err.println("Subject: " + subject);
            System.err.println("Error: " + e.getMessage());
            System.err.println("\n=== EMAIL CONTENT (would have been sent) ===");
            System.err.println(htmlBody.substring(0, Math.min(500, htmlBody.length())) + "...");
            System.err.println("===========================================\n");
            
            // Still throw exception so frontend knows there was an issue
            throw new Exception("Email service not configured properly. Check SMTP settings in application.properties");
        }
    }
}
