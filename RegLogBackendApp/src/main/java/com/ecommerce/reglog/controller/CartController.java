package com.ecommerce.reglog.controller;

import com.ecommerce.reglog.dto.ApiResponse;
import com.ecommerce.reglog.entity.CartItem;
import com.ecommerce.reglog.service.CartService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/cart")
public class CartController {

    private final CartService cartService;

    public CartController(CartService cartService) {
        this.cartService = cartService;
    }

    private String getAuthenticatedUsername() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth == null || !auth.isAuthenticated() || "anonymousUser".equals(auth.getName())) {
            return null;
        }
        return auth.getName();
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<CartItem>>> getCart() {
        String username = getAuthenticatedUsername();
        if (username == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(ApiResponse.error("Authentication required"));
        }

        List<CartItem> cart = cartService.getUserCart(username);
        return ResponseEntity.ok(ApiResponse.success("Cart retrieved", cart));
    }

    @PostMapping("/add")
    public ResponseEntity<ApiResponse<CartItem>> addToCart(@RequestBody Map<String, Object> payload) {
        String username = getAuthenticatedUsername();
        if (username == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(ApiResponse.error("Authentication required"));
        }

        Long productId = Long.valueOf(payload.get("productId").toString());
        int quantity = payload.containsKey("quantity") ? Integer.parseInt(payload.get("quantity").toString()) : 1;

        CartItem item = cartService.addToCart(username, productId, quantity);
        return ResponseEntity.ok(ApiResponse.success("Added to cart", item));
    }

    @PutMapping("/{cartItemId}")
    public ResponseEntity<ApiResponse<CartItem>> updateQuantity(@PathVariable Long cartItemId, @RequestBody Map<String, Object> payload) {
        String username = getAuthenticatedUsername();
        if (username == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(ApiResponse.error("Authentication required"));
        }

        int quantity = Integer.parseInt(payload.get("quantity").toString());
        CartItem updated = cartService.updateCartQuantity(username, cartItemId, quantity);
        return ResponseEntity.ok(ApiResponse.success("Cart updated", updated));
    }

    @DeleteMapping("/{cartItemId}")
    public ResponseEntity<ApiResponse<Void>> removeItem(@PathVariable Long cartItemId) {
        String username = getAuthenticatedUsername();
        if (username == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(ApiResponse.error("Authentication required"));
        }

        cartService.removeFromCart(username, cartItemId);
        return ResponseEntity.ok(ApiResponse.success("Item removed from cart"));
    }

    @DeleteMapping
    public ResponseEntity<ApiResponse<Void>> clearCart() {
        String username = getAuthenticatedUsername();
        if (username == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(ApiResponse.error("Authentication required"));
        }

        cartService.clearCart(username);
        return ResponseEntity.ok(ApiResponse.success("Cart cleared"));
    }
}
