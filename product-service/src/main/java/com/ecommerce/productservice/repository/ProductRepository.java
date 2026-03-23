package com.ecommerce.productservice.repository;

import com.ecommerce.productservice.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {

    // Get all products in a specific category
    List<Product> findByCategoryIgnoreCase(String category);

    // Get only active (visible) products
    List<Product> findByActiveTrue();

    // Search products by name containing a keyword (case insensitive)
    List<Product> findByNameContainingIgnoreCase(String keyword);
}