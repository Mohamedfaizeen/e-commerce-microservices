package com.ecommerce.orderservice.client;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;

import java.math.BigDecimal;
import java.util.Map;

// @Slf4j gives us a 'log' variable for logging
@Slf4j
@Component
@RequiredArgsConstructor
public class ProductClient {

    private final RestTemplate restTemplate;

    // Direct URL to product service
    // In Week 2 we will move this to application.yml
    @Value("${services.product-service.url:http://localhost:8083}/api/products")
private String productServiceUrl;

    public ProductInfo getProductById(Long productId) {
        try {
            // Call Product Service REST API
            Map response = restTemplate.getForObject(
                    productServiceUrl + "/" + productId,
                    Map.class
            );

            if (response == null) {
                throw new RuntimeException("Product not found: " + productId);
            }

            // Extract fields from the response map
            String name = (String) response.get("name");
            Object priceObj = response.get("price");
            BigDecimal price = new BigDecimal(priceObj.toString());
            Integer stock = (Integer) response.get("stockQuantity");
            Boolean active = (Boolean) response.get("active");

            if (!active) {
                throw new RuntimeException("Product is no longer available: " + productId);
            }

            if (stock <= 0) {
                throw new RuntimeException("Product is out of stock: " + productId);
            }

            return new ProductInfo(productId, name, price, stock);

        } catch (Exception e) {
            log.error("Failed to fetch product {}: {}", productId, e.getMessage());
            throw new RuntimeException("Could not verify product: " + e.getMessage());
        }
    }

    // Simple data holder for product info from Product Service
    public record ProductInfo(
            Long id,
            String name,
            BigDecimal price,
            Integer stockQuantity
    ) {}
}