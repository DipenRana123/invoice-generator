package com.invoice.backend.service;

import java.util.List;
import java.util.Optional;

import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import com.invoice.backend.model.Client;
import com.invoice.backend.model.Invoice;
import com.invoice.backend.model.User;
import com.invoice.backend.repository.ClientRepository;
import com.invoice.backend.repository.InvoiceRepository;
import com.invoice.backend.repository.UserRepository;

@Service
public class ClientService {

    private final ClientRepository clientRepository;
    private final UserRepository userRepository;
    private final InvoiceRepository invoiceRepository;

    public ClientService(ClientRepository clientRepository, UserRepository userRepository, InvoiceRepository invoiceRepository) {
        this.clientRepository = clientRepository;
        this.userRepository = userRepository;
        this.invoiceRepository = invoiceRepository;
    }

    private User getCurrentUser() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    public List<Client> findAll() {
        User user = getCurrentUser();
        List<Client> clients = clientRepository.findAll().stream()
                .filter(c -> c.getUser().getId().equals(user.getId()))
                .toList();
        
        // Get all invoices for the user
        List<Invoice> allInvoices = invoiceRepository.findAll().stream()
                .filter(i -> i.getUser().getId().equals(user.getId()))
                .toList();
        
        // Calculate statistics for each client
        clients.forEach(client -> {
            List<Invoice> clientInvoices = allInvoices.stream()
                    .filter(inv -> inv.getClient() != null && inv.getClient().getId().equals(client.getId()))
                    .toList();
            
            client.setTotalInvoices(clientInvoices.size());
            client.setTotalAmount(clientInvoices.stream()
                    .mapToDouble(inv -> inv.getTotal() != null ? inv.getTotal() : 0.0)
                    .sum());
        });
        
        return clients;
    }

    public Optional<Client> findById(Long id) {
        User user = getCurrentUser();
        return clientRepository.findById(id)
                .filter(c -> c.getUser().getId().equals(user.getId()));
    }

    public Client create(Client client) {
        User user = getCurrentUser();
        client.setUser(user);
        return clientRepository.save(client);
    }

    public Client update(Long id, Client updated) {
        User user = getCurrentUser();
        return clientRepository.findById(id)
                .filter(c -> c.getUser().getId().equals(user.getId()))
                .map(c -> {
                    c.setName(updated.getName());
                    c.setEmail(updated.getEmail());
                    c.setPhone(updated.getPhone());
                    c.setAddress(updated.getAddress());
                    c.setStatus(updated.getStatus());
                    return clientRepository.save(c);
                }).orElseThrow(() -> new RuntimeException("Client not found or access denied"));
    }

    public void delete(Long id) {
        User user = getCurrentUser();
        clientRepository.findById(id)
                .filter(c -> c.getUser().getId().equals(user.getId()))
                .ifPresentOrElse(
                        clientRepository::delete,
                        () -> { throw new RuntimeException("Client not found or access denied"); }
                );
    }
}
