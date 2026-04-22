package com.invoice.backend.controller;

import java.time.LocalDate;
import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.invoice.backend.model.Client;
import com.invoice.backend.model.Invoice;
import com.invoice.backend.model.User;
import com.invoice.backend.repository.ClientRepository;
import com.invoice.backend.repository.InvoiceRepository;
import com.invoice.backend.repository.UserRepository;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

    private final InvoiceRepository invoiceRepository;
    private final ClientRepository clientRepository;
    private final UserRepository userRepository;

    public DashboardController(InvoiceRepository invoiceRepository, ClientRepository clientRepository, UserRepository userRepository) {
        this.invoiceRepository = invoiceRepository;
        this.clientRepository = clientRepository;
        this.userRepository = userRepository;
    }

    private User getCurrentUser() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    @GetMapping("/stats")
    public ResponseEntity<?> stats() {
        User user = getCurrentUser();
        System.out.println("Dashboard Stats - User ID: " + user.getId() + ", Email: " + user.getEmail());
        
        // Get all invoices for current user
        List<Invoice> allInvoices = invoiceRepository.findAll();
        System.out.println("Total invoices in DB: " + allInvoices.size());
        
        List<Invoice> userInvoices = allInvoices.stream()
                .filter(i -> {
                    boolean matches = i.getUser().getId().equals(user.getId());
                    if (!matches) {
                        System.out.println("Invoice " + i.getId() + " belongs to user " + i.getUser().getId() + ", not " + user.getId());
                    }
                    return matches;
                })
                .toList();
        System.out.println("User invoices: " + userInvoices.size());
        
        // Get all clients for current user
        long totalClientsInDB = clientRepository.count();
        System.out.println("Total clients in DB: " + totalClientsInDB);
        
        long totalClients = clientRepository.findAll().stream()
                .filter(c -> c.getUser().getId().equals(user.getId()))
                .count();
        System.out.println("User clients: " + totalClients);
        
        // Calculate invoice stats
        long totalInvoices = userInvoices.size();
        long paid = userInvoices.stream().filter(i -> "paid".equalsIgnoreCase(i.getStatus())).count();
        long pending = userInvoices.stream().filter(i -> "pending".equalsIgnoreCase(i.getStatus())).count();
        long overdue = userInvoices.stream()
                .filter(i -> "pending".equalsIgnoreCase(i.getStatus()) && 
                            i.getDueDate() != null && 
                            i.getDueDate().isBefore(LocalDate.now()))
                .count();
        
        // Calculate revenue stats
        double totalRevenue = userInvoices.stream()
                .filter(i -> "paid".equalsIgnoreCase(i.getStatus()))
                .mapToDouble(i -> i.getTotal() != null ? i.getTotal() : 0.0)
                .sum();
        
        double pendingAmount = userInvoices.stream()
                .filter(i -> "pending".equalsIgnoreCase(i.getStatus()) || "sent".equalsIgnoreCase(i.getStatus()))
                .mapToDouble(i -> i.getTotal() != null ? i.getTotal() : 0.0)
                .sum();
        
        double overdueAmount = userInvoices.stream()
                .filter(i -> "pending".equalsIgnoreCase(i.getStatus()) && 
                            i.getDueDate() != null && 
                            i.getDueDate().isBefore(LocalDate.now()))
                .mapToDouble(i -> i.getTotal() != null ? i.getTotal() : 0.0)
                .sum();

        // Get recent invoices (last 5)
        List<Map<String, Object>> recentInvoices = userInvoices.stream()
                .sorted(Comparator.comparing(Invoice::getDate).reversed())
                .limit(5)
                .map(invoice -> {
                    Map<String, Object> invoiceMap = new HashMap<>();
                    invoiceMap.put("id", invoice.getId());
                    invoiceMap.put("invoiceNumber", invoice.getInvoiceNumber());
                    invoiceMap.put("clientName", invoice.getClient() != null ? invoice.getClient().getName() : "N/A");
                    invoiceMap.put("total", invoice.getTotal() != null ? invoice.getTotal() : 0.0);
                    invoiceMap.put("status", invoice.getStatus());
                    invoiceMap.put("date", invoice.getDate() != null ? invoice.getDate().toString() : "");
                    return invoiceMap;
                })
                .collect(Collectors.toList());

        // Get top clients by revenue (top 5)
        Map<Client, Double> clientRevenue = new HashMap<>();
        Map<Client, Long> clientInvoiceCount = new HashMap<>();
        
        for (Invoice invoice : userInvoices) {
            if (invoice.getClient() != null && "paid".equalsIgnoreCase(invoice.getStatus())) {
                Client client = invoice.getClient();
                double amount = invoice.getTotal() != null ? invoice.getTotal() : 0.0;
                clientRevenue.merge(client, amount, Double::sum);
                clientInvoiceCount.merge(client, 1L, Long::sum);
            }
        }
        
        List<Map<String, Object>> topClients = clientRevenue.entrySet().stream()
                .sorted(Map.Entry.<Client, Double>comparingByValue().reversed())
                .limit(5)
                .map(entry -> {
                    Map<String, Object> clientMap = new HashMap<>();
                    clientMap.put("name", entry.getKey().getName());
                    clientMap.put("amount", entry.getValue());
                    clientMap.put("invoices", clientInvoiceCount.getOrDefault(entry.getKey(), 0L));
                    return clientMap;
                })
                .collect(Collectors.toList());

        // Calculate monthly revenue for last 6 months
        LocalDate now = LocalDate.now();
        List<Map<String, Object>> monthlyRevenue = new java.util.ArrayList<>();
        
        for (int i = 5; i >= 0; i--) {
            LocalDate monthStart = now.minusMonths(i).withDayOfMonth(1);
            LocalDate monthEnd = monthStart.plusMonths(1).minusDays(1);
            
            double revenue = userInvoices.stream()
                    .filter(inv -> "paid".equalsIgnoreCase(inv.getStatus()))
                    .filter(inv -> inv.getDate() != null)
                    .filter(inv -> !inv.getDate().isBefore(monthStart) && !inv.getDate().isAfter(monthEnd))
                    .mapToDouble(inv -> inv.getTotal() != null ? inv.getTotal() : 0.0)
                    .sum();
            
            Map<String, Object> monthData = new HashMap<>();
            monthData.put("month", monthStart.getMonth().toString().substring(0, 3));
            monthData.put("revenue", revenue);
            monthlyRevenue.add(monthData);
        }

        Map<String, Object> data = Map.of(
                "invoices", Map.of(
                    "total", totalInvoices, 
                    "paid", paid, 
                    "pending", pending,
                    "overdue", overdue
                ),
                "clients", Map.of("total", totalClients),
                "revenue", Map.of(
                    "total", totalRevenue,
                    "pending", pendingAmount,
                    "overdue", overdueAmount
                ),
                "recentInvoices", recentInvoices,
                "topClients", topClients,
                "monthlyRevenue", monthlyRevenue
        );
        return ResponseEntity.ok(Map.of("success", true, "data", data));
    }
}
