package com.invoice.backend.service;

import java.util.List;

import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import com.invoice.backend.model.Product;
import com.invoice.backend.model.User;
import com.invoice.backend.repository.ProductRepository;
import com.invoice.backend.repository.UserRepository;

@Service
public class ProductService {

    private final ProductRepository productRepository;
    private final UserRepository userRepository;

    public ProductService(ProductRepository productRepository, UserRepository userRepository) {
        this.productRepository = productRepository;
        this.userRepository = userRepository;
    }

    private User getCurrentUser() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    public List<Product> findAll() {
        User user = getCurrentUser();
        return productRepository.findAll().stream()
                .filter(p -> p.getUser().getId().equals(user.getId()))
                .toList();
    }

    public Product create(Product p) {
        User user = getCurrentUser();
        p.setUser(user);
        return productRepository.save(p);
    }

    public Product update(Long id, Product updated) {
        User user = getCurrentUser();
        return productRepository.findById(id)
                .filter(p -> p.getUser().getId().equals(user.getId()))
                .map(p -> {
                    p.setName(updated.getName());
                    p.setDescription(updated.getDescription());
                    p.setPrice(updated.getPrice());
                    p.setStock(updated.getStock());
                    p.setSku(updated.getSku());
                    p.setCategory(updated.getCategory());
                    p.setCost(updated.getCost());
                    p.setUnit(updated.getUnit());
                    p.setReorderLevel(updated.getReorderLevel());
                    p.setSupplier(updated.getSupplier());
                    p.setStatus(updated.getStatus());
                    p.setTaxable(updated.getTaxable());
                    p.setIsService(updated.getIsService());
                    return productRepository.save(p);
                }).orElseThrow(() -> new RuntimeException("Product not found or access denied"));
    }

    public void delete(Long id) {
        User user = getCurrentUser();
        productRepository.findById(id)
                .filter(p -> p.getUser().getId().equals(user.getId()))
                .ifPresentOrElse(
                        productRepository::delete,
                        () -> { throw new RuntimeException("Product not found or access denied"); }
                );
    }
}
