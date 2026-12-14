package com.example.ecommerce.service;

import com.example.ecommerce.dto.AddToCartRequest;
import com.example.ecommerce.dto.CartItemResponse;
import com.example.ecommerce.entity.Product;
import com.example.ecommerce.exception.BadRequestException;
import com.example.ecommerce.exception.ResourceNotFoundException;
import com.example.ecommerce.repository.ProductRepository;
import jakarta.servlet.http.HttpSession;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class CartService {

    private static final String CART_SESSION_KEY = "cart";

    private final ProductRepository productRepository;

    public CartService(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    // Reads the session cart and turns it into product details for the screen.
    public List<CartItemResponse> getCartItems(HttpSession session) {
        Map<Long, Integer> cart = getCartFromSession(session);
        List<CartItemResponse> cartItems = new ArrayList<>();

        for (Map.Entry<Long, Integer> entry : cart.entrySet()) {
            Product product = productRepository.findById(entry.getKey()).orElse(null);
            if (product != null) {
                cartItems.add(buildCartItemResponse(product, entry.getValue()));
            }
        }
        return cartItems;
    }

    // Adds a product to the session cart after checking its stock.
    public List<CartItemResponse> addProduct(HttpSession session, AddToCartRequest request) {
        Product product = getProductOrThrow(request.getProductId());
        Map<Long, Integer> cart = getCartFromSession(session);

        int currentQuantity = cart.getOrDefault(product.getId(), 0);
        int newQuantity = currentQuantity + request.getQuantity();
        checkStock(product, newQuantity);

        cart.put(product.getId(), newQuantity);
        session.setAttribute(CART_SESSION_KEY, cart);
        return getCartItems(session);
    }

    // Changes the quantity of a product that is already in the cart.
    public List<CartItemResponse> updateQuantity(HttpSession session, Long productId, int quantity) {
        Product product = getProductOrThrow(productId);
        Map<Long, Integer> cart = getCartFromSession(session);

        if (!cart.containsKey(productId)) {
            throw new BadRequestException("This product is not in your cart");
        }
        checkStock(product, quantity);

        cart.put(productId, quantity);
        session.setAttribute(CART_SESSION_KEY, cart);
        return getCartItems(session);
    }

    // Removes one product from the session cart.
    public List<CartItemResponse> removeProduct(HttpSession session, Long productId) {
        Map<Long, Integer> cart = getCartFromSession(session);
        cart.remove(productId);
        session.setAttribute(CART_SESSION_KEY, cart);
        return getCartItems(session);
    }

    // Removes every product from the session cart.
    public void clearCart(HttpSession session) {
        session.removeAttribute(CART_SESSION_KEY);
    }

    // Gets the cart map from the session, creating an empty one if needed.
    @SuppressWarnings("unchecked")
    private Map<Long, Integer> getCartFromSession(HttpSession session) {
        Object savedCart = session.getAttribute(CART_SESSION_KEY);
        if (savedCart == null) {
            Map<Long, Integer> newCart = new HashMap<>();
            session.setAttribute(CART_SESSION_KEY, newCart);
            return newCart;
        }
        return (Map<Long, Integer>) savedCart;
    }

    // Finds a product or throws a clear not-found error.
    private Product getProductOrThrow(Long productId) {
        return productRepository.findById(productId)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found"));
    }

    // Stops the user from adding more items than the shop has in stock.
    private void checkStock(Product product, int quantity) {
        if (quantity > product.getStockQuantity()) {
            throw new BadRequestException("Only " + product.getStockQuantity()
                    + " item(s) available for " + product.getName());
        }
    }

    // Creates the small object that the React cart screen displays.
    private CartItemResponse buildCartItemResponse(Product product, int quantity) {
        BigDecimal subtotal = product.getPrice().multiply(BigDecimal.valueOf(quantity));
        return new CartItemResponse(
                product.getId(),
                product.getName(),
                product.getPrice(),
                quantity,
                subtotal,
                product.getStockQuantity()
        );
    }
}
