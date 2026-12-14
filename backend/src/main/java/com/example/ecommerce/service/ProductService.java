package com.example.ecommerce.service;

import com.example.ecommerce.entity.Product;
import com.example.ecommerce.exception.ResourceNotFoundException;
import com.example.ecommerce.repository.ProductRepository;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

@Service
public class ProductService {

    private final ProductRepository productRepository;

    public ProductService(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    // Returns every product, or only products matching a keyword and category.
    public List<Product> getProducts(String keyword, String category) {
        List<Product> allProducts = productRepository.findAllByOrderByIdAsc();
        List<Product> matchingProducts = new ArrayList<>();

        for (Product product : allProducts) {
            boolean keywordMatches = isBlank(keyword)
                    || containsIgnoreCase(product.getName(), keyword)
                    || containsIgnoreCase(product.getDescription(), keyword);
            boolean categoryMatches = isBlank(category)
                    || product.getCategory().equalsIgnoreCase(category.trim());

            if (keywordMatches && categoryMatches) {
                matchingProducts.add(product);
            }
        }
        return matchingProducts;
    }

    // Returns one product or throws a clear not-found error.
    public Product getProductById(Long productId) {
        return productRepository.findById(productId)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found"));
    }

    // Builds a sorted list of unique category names.
    public List<String> getCategories() {
        List<String> categories = new ArrayList<>();

        for (Product product : productRepository.findAllByOrderByIdAsc()) {
            if (!categories.contains(product.getCategory())) {
                categories.add(product.getCategory());
            }
        }
        Collections.sort(categories, String.CASE_INSENSITIVE_ORDER);
        return categories;
    }

    // Checks whether a text value is empty or only spaces.
    private boolean isBlank(String text) {
        return text == null || text.trim().isEmpty();
    }

    // Checks whether a text contains a keyword, ignoring upper/lower case.
    private boolean containsIgnoreCase(String text, String keyword) {
        if (text == null) {
            return false;
        }
        return text.toLowerCase().contains(keyword.trim().toLowerCase());
    }
}
