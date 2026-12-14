package com.example.ecommerce.controller;

import com.example.ecommerce.dto.MessageResponse;
import com.example.ecommerce.dto.RegisterRequest;
import com.example.ecommerce.dto.LoginRequest;
import com.example.ecommerce.entity.User;
import com.example.ecommerce.service.UserService;
import jakarta.servlet.http.HttpSession;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final UserService userService;

    public AuthController(UserService userService) {
        this.userService = userService;
    }

    // Creates a new user account.
    @PostMapping("/register")
    public MessageResponse register(@Valid @RequestBody RegisterRequest request) {
        userService.registerUser(request);
        return new MessageResponse("Account created successfully. Please log in.");
    }

    // Checks the password and saves the user id in the HTTP session.
    @PostMapping("/login")
    public User login(@Valid @RequestBody LoginRequest request, HttpSession session) {
        User user = userService.loginUser(request);
        session.setAttribute(UserService.LOGGED_IN_USER_ID, user.getId());
        return user;
    }

    // Ends the session, which logs the user out and clears the session cart.
    @PostMapping("/logout")
    public MessageResponse logout(HttpSession session) {
        session.invalidate();
        return new MessageResponse("Logged out successfully");
    }

    // Tells the React app which user is currently logged in.
    @GetMapping("/me")
    public User getCurrentUser(HttpSession session) {
        return userService.getCurrentUser(session);
    }
}
