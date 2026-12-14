package com.example.ecommerce.exception;

public class UnauthorizedException extends RuntimeException {

    // Creates an error for users who need to log in first.
    public UnauthorizedException(String message) {
        super(message);
    }
}
