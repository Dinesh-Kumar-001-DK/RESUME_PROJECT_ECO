package com.example.ecommerce.controller;

import com.example.ecommerce.dto.AddToCartRequest;
import com.example.ecommerce.dto.CartItemResponse;
import com.example.ecommerce.dto.MessageResponse;
import com.example.ecommerce.dto.UpdateCartRequest;
import com.example.ecommerce.service.CartService;
import jakarta.servlet.http.HttpSession;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/cart")
public class CartController {

    private final CartService cartService;

    public CartController(CartService cartService) {
        this.cartService = cartService;
    }

    // Returns the current session cart.
    @GetMapping
    public List<CartItemResponse> getCart(HttpSession session) {
        return cartService.getCartItems(session);
    }

    // Adds one product to the current session cart.
    @PostMapping("/items")
    public List<CartItemResponse> addToCart(@Valid @RequestBody AddToCartRequest request,
                                            HttpSession session) {
        return cartService.addProduct(session, request);
    }

    // Changes the quantity of one product in the cart.
    @PutMapping("/items/{productId}")
    public List<CartItemResponse> updateCartItem(@PathVariable Long productId,
                                                 @Valid @RequestBody UpdateCartRequest request,
                                                 HttpSession session) {
        return cartService.updateQuantity(session, productId, request.getQuantity());
    }

    // Removes one product from the cart.
    @DeleteMapping("/items/{productId}")
    public List<CartItemResponse> removeCartItem(@PathVariable Long productId,
                                                 HttpSession session) {
        return cartService.removeProduct(session, productId);
    }

    // Removes every product from the cart.
    @DeleteMapping
    public MessageResponse clearCart(HttpSession session) {
        cartService.clearCart(session);
        return new MessageResponse("Cart cleared");
    }
}
