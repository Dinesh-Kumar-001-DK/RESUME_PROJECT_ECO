package com.example.ecommerce.repository;

import com.example.ecommerce.entity.Order;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface OrderRepository extends JpaRepository<Order, Long> {

    // Returns all orders of one user, newest first.
    List<Order> findByUserIdOrderByOrderDateDesc(Long userId);

    // Finds an order only when it belongs to the given user.
    Optional<Order> findByIdAndUserId(Long id, Long userId);
}
