package com.ecommerce.reglog.service;

import com.ecommerce.reglog.dto.CheckoutRequest;
import com.ecommerce.reglog.entity.Order;
import com.ecommerce.reglog.entity.OrderItem;
import com.ecommerce.reglog.entity.User;
import com.ecommerce.reglog.repository.CartItemRepository;
import com.ecommerce.reglog.repository.OrderRepository;
import com.ecommerce.reglog.repository.ProductRepository;
import com.ecommerce.reglog.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

@Service
public class OrderService {

    private final OrderRepository orderRepository;
    private final UserRepository userRepository;
    private final ProductRepository productRepository;
    private final CartItemRepository cartItemRepository;

    public OrderService(OrderRepository orderRepository, UserRepository userRepository, ProductRepository productRepository, CartItemRepository cartItemRepository) {
        this.orderRepository = orderRepository;
        this.userRepository = userRepository;
        this.productRepository = productRepository;
        this.cartItemRepository = cartItemRepository;
    }

    @Transactional
    public Order createOrder(String username, CheckoutRequest request) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new IllegalArgumentException("User not found: " + username));

        if (request.getItems() == null || request.getItems().isEmpty()) {
            throw new IllegalArgumentException("Checkout cart is empty.");
        }

        BigDecimal total = BigDecimal.ZERO;
        Order order = new Order();
        order.setUserId(user.getId());
        order.setStatus("COMPLETED");

        for (CheckoutRequest.CartItemDto itemDto : request.getItems()) {
            BigDecimal itemTotal = itemDto.getPrice().multiply(BigDecimal.valueOf(itemDto.getQuantity()));
            total = total.add(itemTotal);

            OrderItem orderItem = new OrderItem(
                    itemDto.getProductId(),
                    itemDto.getProductName(),
                    itemDto.getQuantity(),
                    itemDto.getPrice()
            );
            order.addItem(orderItem);

            // Deduct stock in products table
            productRepository.findById(itemDto.getProductId()).ifPresent(prod -> {
                if (prod.getStockQuantity() != null && prod.getStockQuantity() >= itemDto.getQuantity()) {
                    prod.setStockQuantity(prod.getStockQuantity() - itemDto.getQuantity());
                    productRepository.save(prod);
                }
            });
        }

        order.setTotalAmount(total);
        Order savedOrder = orderRepository.save(order);

        // Clear user's persistent cart upon successful order
        cartItemRepository.deleteByUserId(user.getId());

        return savedOrder;
    }

    public List<Order> getUserOrders(String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new IllegalArgumentException("User not found: " + username));

        List<Order> orders = orderRepository.findByUserIdOrderByCreatedAtDesc(user.getId());
        for (Order o : orders) {
            if (o.getItems() != null) {
                for (OrderItem it : o.getItems()) {
                    productRepository.findById(it.getProductId()).ifPresent(p -> it.setProductName(p.getName()));
                }
            }
        }
        return orders;
    }
}
