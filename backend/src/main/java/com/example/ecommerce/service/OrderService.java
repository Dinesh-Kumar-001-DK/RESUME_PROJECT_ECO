package com.example.ecommerce.service;

import com.example.ecommerce.dto.CartItemResponse;
import com.example.ecommerce.dto.OrderRequest;
import com.example.ecommerce.entity.Order;
import com.example.ecommerce.entity.OrderItem;
import com.example.ecommerce.entity.Product;
import com.example.ecommerce.entity.User;
import com.example.ecommerce.exception.BadRequestException;
import com.example.ecommerce.exception.ResourceNotFoundException;
import com.example.ecommerce.exception.UnauthorizedException;
import com.example.ecommerce.repository.OrderRepository;
import com.example.ecommerce.repository.ProductRepository;
import jakarta.servlet.http.HttpSession;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

@Service
public class OrderService {

    private final OrderRepository orderRepository;
    private final ProductRepository productRepository;
    private final CartService cartService;
    private final UserService userService;

    public OrderService(OrderRepository orderRepository, ProductRepository productRepository,
                        CartService cartService, UserService userService) {
        this.orderRepository = orderRepository;
        this.productRepository = productRepository;
        this.cartService = cartService;
        this.userService = userService;
    }

    // Turns the session cart into an order, reduces stock, and clears the cart.
    @Transactional
    public Order placeOrder(HttpSession session, OrderRequest request) {
        User user = getRequiredUser(session);
        List<CartItemResponse> cartItems = cartService.getCartItems(session);
        if (cartItems.isEmpty()) {
            throw new BadRequestException("Your cart is empty");
        }

        Order order = createNewOrder(user, request);
        order.setTotalAmount(addCartItemsToOrder(order, cartItems));
        Order savedOrder = orderRepository.save(order);
        cartService.clearCart(session);
        return savedOrder;
    }

    // Returns the logged-in user's orders, newest first.
    public List<Order> getOrdersForCurrentUser(HttpSession session) {
        User user = getRequiredUser(session);
        return orderRepository.findByUserIdOrderByOrderDateDesc(user.getId());
    }

    // Returns one order only when it belongs to the logged-in user.
    public Order getOrderById(HttpSession session, Long orderId) {
        User user = getRequiredUser(session);
        return orderRepository.findByIdAndUserId(orderId, user.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Order not found"));
    }

    // Reads the logged-in user or stops the request with a 401 error.
    private User getRequiredUser(HttpSession session) {
        User user = userService.getCurrentUser(session);
        if (user == null) {
            throw new UnauthorizedException("Please log in before placing or viewing orders");
        }
        return user;
    }

    // Creates the empty order header before the items are added.
    private Order createNewOrder(User user, OrderRequest request) {
        Order order = new Order();
        order.setUser(user);
        order.setShippingAddress(request.getShippingAddress().trim());
        order.setPhone(request.getPhone().trim());
        order.setTotalAmount(BigDecimal.ZERO);
        return order;
    }

    // Adds every cart item to the order and returns the final total.
    private BigDecimal addCartItemsToOrder(Order order, List<CartItemResponse> cartItems) {
        BigDecimal total = BigDecimal.ZERO;

        for (CartItemResponse cartItem : cartItems) {
            OrderItem orderItem = createOrderItemAndReduceStock(cartItem);
            order.addItem(orderItem);
            total = total.add(orderItem.getSubtotal());
        }
        return total;
    }

    // Checks stock, reduces it, and creates one saved order line.
    private OrderItem createOrderItemAndReduceStock(CartItemResponse cartItem) {
        Product product = productRepository.findById(cartItem.getProductId())
                .orElseThrow(() -> new ResourceNotFoundException("Product not found"));

        if (cartItem.getQuantity() > product.getStockQuantity()) {
            throw new BadRequestException("Not enough stock for " + product.getName());
        }

        product.setStockQuantity(product.getStockQuantity() - cartItem.getQuantity());
        productRepository.save(product);

        OrderItem orderItem = new OrderItem();
        orderItem.setProduct(product);
        orderItem.setQuantity(cartItem.getQuantity());
        orderItem.setUnitPrice(product.getPrice());
        orderItem.setSubtotal(product.getPrice().multiply(BigDecimal.valueOf(cartItem.getQuantity())));
        return orderItem;
    }
}
