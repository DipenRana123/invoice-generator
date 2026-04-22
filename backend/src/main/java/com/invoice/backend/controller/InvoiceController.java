package com.invoice.backend.controller;

import java.net.URI;
import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.invoice.backend.dto.InvoiceRequest;
import com.invoice.backend.model.Invoice;
import com.invoice.backend.service.InvoiceService;

@RestController
@RequestMapping("/api/invoices")
public class InvoiceController {

    private final InvoiceService invoiceService;

    public InvoiceController(InvoiceService invoiceService) {
        this.invoiceService = invoiceService;
    }

    @GetMapping
    public ResponseEntity<List<Invoice>> list() {
        return ResponseEntity.ok(invoiceService.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Invoice> get(@PathVariable Long id) {
        return ResponseEntity.ok(invoiceService.findById(id));
    }

    @PostMapping
    public ResponseEntity<Invoice> create(@RequestBody InvoiceRequest request) {
        Invoice created = invoiceService.createFromRequest(request);
        return ResponseEntity.created(URI.create("/api/invoices/" + created.getId())).body(created);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Invoice> update(@PathVariable Long id, @RequestBody Invoice invoice) {
        return ResponseEntity.ok(invoiceService.update(id, invoice));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        invoiceService.delete(id);
        return ResponseEntity.ok(java.util.Map.of("success", true, "message", "Invoice deleted successfully"));
    }

    @PostMapping("/{id}/duplicate")
    public ResponseEntity<?> duplicate(@PathVariable Long id) {
        Invoice src = invoiceService.findById(id);
        src.setId(null);
        src.setInvoiceNumber(null); // Let auto-increment handle it
        Invoice duplicated = invoiceService.create(src);
        return ResponseEntity.created(URI.create("/api/invoices/" + duplicated.getId())).body(duplicated);
    }

    @PostMapping("/{id}/send")
    public ResponseEntity<?> send(@PathVariable Long id) {
        try {
            invoiceService.sendInvoice(id);
            return ResponseEntity.ok(java.util.Map.of("success", true, "message", "Invoice sent successfully"));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(java.util.Map.of("success", false, "message", e.getMessage()));
        }
    }
}
