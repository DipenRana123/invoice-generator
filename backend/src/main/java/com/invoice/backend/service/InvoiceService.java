package com.invoice.backend.service;

import java.util.List;

import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.invoice.backend.dto.InvoiceRequest;
import com.invoice.backend.model.Client;
import com.invoice.backend.model.Invoice;
import com.invoice.backend.model.InvoiceItem;
import com.invoice.backend.model.Product;
import com.invoice.backend.model.Settings;
import com.invoice.backend.model.User;
import com.invoice.backend.repository.ClientRepository;
import com.invoice.backend.repository.InvoiceRepository;
import com.invoice.backend.repository.ProductRepository;
import com.invoice.backend.repository.SettingsRepository;
import com.invoice.backend.repository.UserRepository;

@Service
public class InvoiceService {

    private final InvoiceRepository invoiceRepository;
    private final UserRepository userRepository;
    private final SettingsRepository settingsRepository;
    private final ClientRepository clientRepository;
    private final ProductRepository productRepository;
    private final EmailService emailService;

    public InvoiceService(InvoiceRepository invoiceRepository, UserRepository userRepository, 
                         SettingsRepository settingsRepository, ClientRepository clientRepository,
                         ProductRepository productRepository, EmailService emailService) {
        this.invoiceRepository = invoiceRepository;
        this.userRepository = userRepository;
        this.settingsRepository = settingsRepository;
        this.clientRepository = clientRepository;
        this.productRepository = productRepository;
        this.emailService = emailService;
    }

    private User getCurrentUser() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    public List<Invoice> findAll() {
        User user = getCurrentUser();
        return invoiceRepository.findAll().stream()
                .filter(i -> i.getUser().getId().equals(user.getId()))
                .toList();
    }

    public Invoice findById(Long id) {
        User user = getCurrentUser();
        return invoiceRepository.findById(id)
                .filter(i -> i.getUser().getId().equals(user.getId()))
                .orElseThrow(() -> new RuntimeException("Invoice not found or access denied"));
    }

    @Transactional
    public Invoice create(Invoice invoice) {
        User user = getCurrentUser();
        invoice.setUser(user);
        
        // Set the client if clientId is provided
        if (invoice.getClient() != null && invoice.getClient().getId() != null) {
            Client client = clientRepository.findById(invoice.getClient().getId())
                    .filter(c -> c.getUser().getId().equals(user.getId()))
                    .orElseThrow(() -> new RuntimeException("Client not found or access denied"));
            invoice.setClient(client);
        }
        
        // Auto-generate invoice number if not provided
        if (invoice.getInvoiceNumber() == null || invoice.getInvoiceNumber().isEmpty()) {
            Settings settings = settingsRepository.findByUserId(user.getId())
                    .orElseGet(() -> {
                        Settings defaultSettings = new Settings();
                        defaultSettings.setUser(user);
                        defaultSettings.setInvoicePrefix("INV-");
                        defaultSettings.setNextInvoiceNumber(1);
                        return settingsRepository.save(defaultSettings);
                    });
            
            String invoiceNumber = settings.getInvoicePrefix() + String.format("%04d", settings.getNextInvoiceNumber());
            invoice.setInvoiceNumber(invoiceNumber);
            
            // Increment the next invoice number
            settings.setNextInvoiceNumber(settings.getNextInvoiceNumber() + 1);
            settingsRepository.save(settings);
        }
        
        // compute totals
        double subtotal = invoice.getItems().stream().mapToDouble(i -> i.getPrice() * i.getQuantity()).sum();
        invoice.setSubtotal(subtotal);
        double tax = subtotal * (invoice.getTaxPercent() / 100.0);
        invoice.setTax(tax);
        double discount = subtotal * (invoice.getDiscountPercent() / 100.0);
        invoice.setDiscount(discount);
        invoice.setTotal(subtotal + tax - discount);
        return invoiceRepository.save(invoice);
    }

    @Transactional
    public Invoice createFromRequest(InvoiceRequest request) {
        User user = getCurrentUser();
        
        Invoice invoice = new Invoice();
        invoice.setUser(user);
        
        // Set the client if clientId is provided
        if (request.getClientId() != null) {
            Client client = clientRepository.findById(request.getClientId())
                    .filter(c -> c.getUser().getId().equals(user.getId()))
                    .orElseThrow(() -> new RuntimeException("Client not found or access denied"));
            invoice.setClient(client);
        }
        
        // Set invoice data
        invoice.setInvoiceNumber(request.getInvoiceNumber());
        invoice.setDate(request.getDate());
        invoice.setDueDate(request.getDueDate());
        invoice.setPaidDate(request.getPaidDate());
        invoice.setStatus(request.getStatus() != null ? request.getStatus() : "draft");
        invoice.setItems(request.getItems());
        invoice.setTaxPercent(request.getTaxPercent() != null ? request.getTaxPercent() : 0.0);
        invoice.setDiscountPercent(request.getDiscountPercent() != null ? request.getDiscountPercent() : 0.0);
        invoice.setNotes(request.getNotes());
        invoice.setTemplate(request.getTemplate() != null ? request.getTemplate() : "modern");
        
        // Auto-generate invoice number if not provided
        if (invoice.getInvoiceNumber() == null || invoice.getInvoiceNumber().isEmpty()) {
            Settings settings = settingsRepository.findByUserId(user.getId())
                    .orElseGet(() -> {
                        Settings defaultSettings = new Settings();
                        defaultSettings.setUser(user);
                        defaultSettings.setInvoicePrefix("INV-");
                        defaultSettings.setNextInvoiceNumber(1);
                        return settingsRepository.save(defaultSettings);
                    });
            
            String invoiceNumber = settings.getInvoicePrefix() + String.format("%04d", settings.getNextInvoiceNumber());
            invoice.setInvoiceNumber(invoiceNumber);
            
            // Increment the next invoice number
            settings.setNextInvoiceNumber(settings.getNextInvoiceNumber() + 1);
            settingsRepository.save(settings);
        }
        
        // compute totals
        double subtotal = invoice.getItems().stream().mapToDouble(i -> i.getPrice() * i.getQuantity()).sum();
        invoice.setSubtotal(subtotal);
        double tax = subtotal * (invoice.getTaxPercent() / 100.0);
        invoice.setTax(tax);
        double discount = subtotal * (invoice.getDiscountPercent() / 100.0);
        invoice.setDiscount(discount);
        invoice.setTotal(subtotal + tax - discount);
        
        // Deduct stock when invoice is created and not draft
        if (!"draft".equalsIgnoreCase(invoice.getStatus())) {
            deductStockForInvoice(invoice);
        }
        
        return invoiceRepository.save(invoice);
    }

    private void deductStockForInvoice(Invoice invoice) {
        User user = getCurrentUser();
        
        for (InvoiceItem item : invoice.getItems()) {
            if (item.getProductId() != null) {
                Product product = productRepository.findById(item.getProductId())
                        .filter(p -> p.getUser().getId().equals(user.getId()))
                        .orElse(null);
                
                if (product != null && !product.getIsService()) {
                    int newStock = product.getStock() - item.getQuantity();
                    if (newStock < 0) {
                        throw new RuntimeException("Insufficient stock for product: " + product.getName() + 
                                                  " (Available: " + product.getStock() + ", Requested: " + item.getQuantity() + ")");
                    }
                    product.setStock(newStock);
                    productRepository.save(product);
                }
            }
        }
    }

    public void sendInvoice(Long id) {
        User user = getCurrentUser();
        Invoice invoice = invoiceRepository.findById(id)
                .filter(i -> i.getUser().getId().equals(user.getId()))
                .orElseThrow(() -> new RuntimeException("Invoice not found or access denied"));
        
        // Update status to pending if it's draft
        if ("draft".equalsIgnoreCase(invoice.getStatus())) {
            invoice.setStatus("pending");
            // Deduct stock when sending the invoice
            deductStockForInvoice(invoice);
        }
        invoiceRepository.save(invoice);
        
        // Send email
        try {
            emailService.sendInvoiceEmail(invoice);
        } catch (Exception e) {
            throw new RuntimeException("Failed to send invoice email: " + e.getMessage());
        }
    }

    public Invoice update(Long id, Invoice updated) {
        User user = getCurrentUser();
        Invoice invoice = invoiceRepository.findById(id)
                .filter(i -> i.getUser().getId().equals(user.getId()))
                .orElseThrow(() -> new RuntimeException("Invoice not found or access denied"));
        
        invoice.setStatus(updated.getStatus());
        invoice.setItems(updated.getItems());
        invoice.setNotes(updated.getNotes());
        
        // recompute totals
        double subtotal = invoice.getItems().stream().mapToDouble(i -> i.getPrice() * i.getQuantity()).sum();
        invoice.setSubtotal(subtotal);
        double tax = subtotal * (invoice.getTaxPercent() / 100.0);
        invoice.setTax(tax);
        double discount = subtotal * (invoice.getDiscountPercent() / 100.0);
        invoice.setDiscount(discount);
        invoice.setTotal(subtotal + tax - discount);
        
        return invoiceRepository.save(invoice);
    }

    public void delete(Long id) {
        User user = getCurrentUser();
        invoiceRepository.findById(id)
                .filter(i -> i.getUser().getId().equals(user.getId()))
                .ifPresentOrElse(
                        invoiceRepository::delete,
                        () -> { throw new RuntimeException("Invoice not found or access denied"); }
                );
    }
}
