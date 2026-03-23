package com.ecommerce.orderservice.service;

import com.ecommerce.orderservice.client.ProductClient;
import com.ecommerce.orderservice.dto.CreateOrderRequest;
import com.ecommerce.orderservice.dto.OrderItemResponse;
import com.ecommerce.orderservice.dto.OrderResponse;
import com.ecommerce.orderservice.entity.Order;
import com.ecommerce.orderservice.entity.OrderItem;
import com.ecommerce.orderservice.entity.OrderStatus;
import com.ecommerce.orderservice.repository.OrderRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.stream.Collectors;

@Slf4j
@Service
@RequiredArgsConstructor
public class OrderService {

    private final OrderRepository orderRepository;
    private final ProductClient productClient;

    @Transactional
    public OrderResponse createOrder(String userEmail, CreateOrderRequest request) {

        // Step 1: Verify each product with Product Service
        // This fetches REAL prices — client-provided prices are ignored
        List<OrderItem> orderItems = request.getItems().stream()
                .map(itemRequest -> {

                    // Call Product Service to verify product exists
                    // and get the REAL current price
                    ProductClient.ProductInfo product =
                            productClient.getProductById(itemRequest.getProductId());

                    log.info("Verified product: {} at price: {}",
                            product.name(), product.price());

                    // Use product.price() from Product Service
                    // NOT itemRequest.getPrice() from the client
                    BigDecimal subtotal = product.price()
                            .multiply(BigDecimal.valueOf(itemRequest.getQuantity()));

                    return OrderItem.builder()
                            .productId(product.id())
                            .productName(product.name())
                            .quantity(itemRequest.getQuantity())
                            .priceAtPurchase(product.price()) // Real price
                            .subtotal(subtotal)
                            .build();
                })
                .collect(Collectors.toList());

        // Step 2: Calculate total
        BigDecimal totalAmount = orderItems.stream()
                .map(OrderItem::getSubtotal)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        // Step 3: Build and save order
        Order order = Order.builder()
                .userEmail(userEmail)
                .totalAmount(totalAmount)
                .shippingAddress(request.getShippingAddress())
                .items(orderItems)
                .build();

        orderItems.forEach(item -> item.setOrder(order));

        Order savedOrder = orderRepository.save(order);

        log.info("Order created: {} for user: {} total: {}",
                savedOrder.getId(), userEmail, totalAmount);

        return mapToResponse(savedOrder);
    }

    public List<OrderResponse> getUserOrders(String userEmail) {
        return orderRepository.findByUserEmailOrderByCreatedAtDesc(userEmail)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    public OrderResponse getOrderById(String userEmail, Long orderId) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException(
                        "Order not found with id: " + orderId));

        if (!order.getUserEmail().equals(userEmail)) {
            throw new RuntimeException(
                    "Access denied — this order belongs to another user");
        }

        return mapToResponse(order);
    }

    @Transactional
    public OrderResponse cancelOrder(String userEmail, Long orderId) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException(
                        "Order not found with id: " + orderId));

        if (!order.getUserEmail().equals(userEmail)) {
            throw new RuntimeException(
                    "Access denied — this order belongs to another user");
        }

        if (order.getStatus() == OrderStatus.SHIPPED ||
                order.getStatus() == OrderStatus.DELIVERED) {
            throw new RuntimeException(
                    "Cannot cancel order — it has already been " +
                    order.getStatus().toString().toLowerCase());
        }

        order.setStatus(OrderStatus.CANCELLED);
        Order saved = orderRepository.save(order);
        return mapToResponse(saved);
    }

    private OrderResponse mapToResponse(Order order) {
        List<OrderItemResponse> itemResponses = order.getItems()
                .stream()
                .map(item -> OrderItemResponse.builder()
                        .id(item.getId())
                        .productId(item.getProductId())
                        .productName(item.getProductName())
                        .quantity(item.getQuantity())
                        .priceAtPurchase(item.getPriceAtPurchase())
                        .subtotal(item.getSubtotal())
                        .build())
                .collect(Collectors.toList());

        return OrderResponse.builder()
                .id(order.getId())
                .userEmail(order.getUserEmail())
                .totalAmount(order.getTotalAmount())
                .status(order.getStatus())
                .shippingAddress(order.getShippingAddress())
                .items(itemResponses)
                .createdAt(order.getCreatedAt())
                .updatedAt(order.getUpdatedAt())
                .build();
    }
}