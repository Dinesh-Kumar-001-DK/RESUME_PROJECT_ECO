package com.example.ecommerce.controller;

import com.example.ecommerce.dto.OrderRequest;
import com.example.ecommerce.entity.Order;
import com.example.ecommerce.service.OrderService;
import jakarta.servlet.http.HttpSession;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
public class OrderController {

    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    // Places a new order from the current session cart.
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Order placeOrder(@Valid @RequestBody OrderRequest request, HttpSession session) {
        return orderService.placeOrder(session, request);
    }

    // Returns the logged-in user's order history.
    @GetMapping
    public List<Order> getOrders(HttpSession session) {
        return orderService.getOrdersForCurrentUser(session);
    }

    // Returns one order only if it belongs to the logged-in user.
    @GetMapping("/{orderId}")
    public Order getOrderById(@PathVariable Long orderId, HttpSession session) {
        return orderService.getOrderById(session, orderId);
    }
}
