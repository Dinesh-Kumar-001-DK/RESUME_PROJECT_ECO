package com.example.ecommerce.config;

import com.example.ecommerce.entity.Product;
import com.example.ecommerce.repository.ProductRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;

@Component
public class DataSeeder implements CommandLineRunner {

    private final ProductRepository productRepository;

    public DataSeeder(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    // Adds sample products once, only when the products table is empty.
    @Override
    public void run(String... args) {
        if (productRepository.count() > 0) {
            return;
        }

        seedElectronics();
        seedFashion();
        seedHomeAndStudyItems();
    }

    // Adds the three electronics sample products.
    private void seedElectronics() {
        productRepository.save(createProduct("Wireless Headphones",
                "Comfortable over-ear headphones with clear sound and 20-hour battery.",
                "2499.00", 18, "Electronics"));
        productRepository.save(createProduct("Bluetooth Speaker",
                "Portable speaker with deep bass and a splash-proof body.",
                "1499.00", 25, "Electronics"));
        productRepository.save(createProduct("Smart Watch",
                "Fitness tracking, heart-rate monitoring, and message alerts.",
                "3499.00", 12, "Electronics"));
    }

    // Adds the three fashion sample products.
    private void seedFashion() {
        productRepository.save(createProduct("Laptop Backpack",
                "Water-resistant backpack with a padded laptop sleeve.",
                "1299.00", 30, "Fashion"));
        productRepository.save(createProduct("Running Shoes",
                "Lightweight everyday running shoes with a soft sole.",
                "2199.00", 20, "Fashion"));
        productRepository.save(createProduct("Cotton T-Shirt",
                "Simple, regular-fit cotton t-shirt for daily wear.",
                "599.00", 50, "Fashion"));
    }

    // Adds the home, book, and fitness sample products.
    private void seedHomeAndStudyItems() {
        productRepository.save(createProduct("Coffee Maker",
                "Compact drip coffee maker for two cups at a time.",
                "2799.00", 8, "Home"));
        productRepository.save(createProduct("Table Lamp",
                "Warm study lamp with an adjustable metal neck.",
                "899.00", 16, "Home"));
        productRepository.save(createProduct("Java Programming Book",
                "Beginner-friendly Java book with examples and exercises.",
                "649.00", 40, "Books"));
        productRepository.save(createProduct("Spring Boot Book",
                "A practical guide to building REST APIs with Spring Boot.",
                "799.00", 35, "Books"));
        productRepository.save(createProduct("Yoga Mat",
                "Non-slip exercise mat for yoga and home workouts.",
                "499.00", 22, "Fitness"));
        productRepository.save(createProduct("Dumbbell Set",
                "Pair of adjustable dumbbells for simple strength training.",
                "1599.00", 10, "Fitness"));
    }

    // Builds one product object from simple sample values.
    private Product createProduct(String name, String description, String price,
                                  int stockQuantity, String category) {
        Product product = new Product();
        product.setName(name);
        product.setDescription(description);
        product.setPrice(new BigDecimal(price));
        product.setStockQuantity(stockQuantity);
        product.setCategory(category);
        return product;
    }
}
