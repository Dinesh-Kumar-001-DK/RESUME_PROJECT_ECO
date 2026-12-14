package com.example.ecommerce.repository;

import com.example.ecommerce.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {

    // Finds a user by email. Used during login.
    Optional<User> findByEmail(String email);

    // Checks whether an email is already registered.
    boolean existsByEmail(String email);
}
