package com.invoice.backend.dto;

import java.time.LocalDate;
import java.util.List;

import com.invoice.backend.model.InvoiceItem;

import lombok.Data;

@Data
public class InvoiceRequest {
    private Long clientId;
    private String invoiceNumber;
    private LocalDate date;
    private LocalDate dueDate;
    private LocalDate paidDate;
    private String status;
    private List<InvoiceItem> items;
    private Double subtotal;
    private Double taxPercent;
    private Double tax;
    private Double discountPercent;
    private Double discount;
    private Double total;
    private String notes;
    private String template;
}
