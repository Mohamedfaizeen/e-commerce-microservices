package com.ecommerce.orderservice.entity;

public enum OrderStatus {
    PENDING,      // Order placed, awaiting confirmation
    CONFIRMED,    // Order confirmed by admin
    SHIPPED,      // Order has been shipped
    DELIVERED,    // Order delivered to customer
    CANCELLED     // Order cancelled
}