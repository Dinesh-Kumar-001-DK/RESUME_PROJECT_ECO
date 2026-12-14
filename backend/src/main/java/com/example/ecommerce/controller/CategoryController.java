package com.example.ecommerce.controller;

import com.example.ecommerce.service.ProductService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/categories")
public class CategoryController {

    private final ProductService productService;

    public CategoryController(ProductService productService) {
        this.productService = productService;
    }

    // Returns the list of product categories used by the filter buttons.
    @GetMapping
    public List<String> getCategories() {
        return productService.getCategories();
    }
}
