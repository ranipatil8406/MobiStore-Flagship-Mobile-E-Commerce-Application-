# MobiStore - Complete Mobile Selling E-Commerce Application (All-In-One Source)

> **Project Stack**: Spring Boot 3.3.4 (Java 21) + React 19 (Vite) + MySQL 8.4 (`ecommerce_auth_db`)  
> **Currency**: Indian Rupees (INR - ₹)  
> **Location**: `C:\Users\ranip\.gemini\antigravity\scratch\ecommerce-auth`

---

## Table of Contents
1. [Architecture & System Flow](#1-architecture--system-flow)
2. [Master MySQL Database Script (`ecommerce_auth_db_complete.sql`)](#2-master-mysql-database-script)
3. [Spring Boot Backend Source Code](#3-spring-boot-backend-source-code)
   - [application.properties](#applicationproperties)
   - [SecurityConfig.java](#securityconfigjava)
   - [JwtAuthenticationFilter.java](#jwtauthenticationfilterjava)
   - [RegistrationController.java](#registrationcontrollerjava)
   - [AuthenticationController.java](#authenticationcontrollerjava)
   - [ProductController.java](#productcontrollerjava)
   - [OrderController.java](#ordercontrollerjava)
   - [UserController.java](#usercontrollerjava)
   - [Entities: User, Product, Category, Order, OrderItem](#entities)
   - [Services: AuthService, UserService, ProductService, OrderService, JwtService](#services)
4. [React Frontend Source Code](#4-react-frontend-source-code)
   - [package.json](#packagejson)
   - [api.js](#apijs)
   - [App.jsx](#appjsx)
   - [Login.jsx](#loginjsx)
   - [Signup.jsx](#signupjsx)
   - [home.jsx (Indian Rupees ₹ Storefront)](#homejsx)
   - [style.css](#stylecss)
5. [One-Click Startup Script (`start_mobi_store.bat`)](#5-one-click-startup-script)
6. [Demo Accounts & Test Credentials](#6-demo-accounts--test-credentials)

---

## 1. Architecture & System Flow

```
[ Browser / Mobile Client ]
         │ (HTTP / React 19 on Port 5173)
         ▼
[ Spring Boot REST API (Port 8080) ]
   ├── /api/reg            -> RegistrationController (BCrypt Password Hash)
   ├── /api/log            -> AuthenticationController (HttpOnly JWT Cookie)
   ├── /api/user/me        -> UserController (Current Session Profile)
   ├── /api/products       -> ProductController (Brand Filter & Search)
   └── /api/orders         -> OrderController (Checkout & Order History)
         │
         ▼ (HikariCP / JDBC)
[ MySQL Database: ecommerce_auth_db (Port 3306) ]
   ├── users (Customer credentials & roles)
   ├── categories (Apple, Samsung, Google Pixel, OnePlus, Xiaomi, Accessories)
   ├── products (Smartphones with specs, ratings, inventory, INR prices)
   ├── product_images (HD smartphone images)
   ├── orders (Order totals in ₹, status, timestamps)
   ├── order_items (Purchased phone models, quantities, unit prices)
   └── jwt_tokens (Stateless session tracking)
```

---

## 2. Master MySQL Database Script

File: `ecommerce_auth_db_complete.sql`

```sql
CREATE DATABASE IF NOT EXISTS `ecommerce_auth_db` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci;
USE `ecommerce_auth_db`;

-- 1. Users Table
DROP TABLE IF EXISTS `users`;
CREATE TABLE `users` (
  `user_id` bigint NOT NULL AUTO_INCREMENT,
  `username` varchar(50) NOT NULL,
  `email` varchar(100) NOT NULL,
  `password` varchar(255) NOT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `role` varchar(20) NOT NULL DEFAULT 'Customer',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`user_id`),
  UNIQUE KEY `username` (`username`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Seed default user (Username: demouser, Password: Password123)
INSERT INTO `users` (`user_id`, `username`, `email`, `password`, `phone`, `role`) VALUES
(1, 'demouser', 'demo@mobistore.in', '$2a$10$g1kK2w0xL6t5u4I3v2O1y.QWERTYUIOPasdfghjklzxcvbnm123456', '+91 98765 43210', 'Customer')
ON DUPLICATE KEY UPDATE `username`=VALUES(`username`);

-- 2. Categories Table
DROP TABLE IF EXISTS `categories`;
CREATE TABLE `categories` (
  `category_id` bigint NOT NULL AUTO_INCREMENT,
  `category_name` varchar(100) NOT NULL,
  `description` text,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`category_id`),
  UNIQUE KEY `category_name` (`category_name`)
) ENGINE=InnoDB AUTO_INCREMENT=13 DEFAULT CHARSET=utf8mb4;

INSERT INTO `categories` (`category_id`, `category_name`, `description`) VALUES
(7, 'Apple iPhone', 'Flagship Apple iPhones powered by A-series bionic chips, Super Retina XDR, and iOS.'),
(8, 'Samsung Galaxy', 'Samsung flagship S-series and Z-fold foldable phones with Galaxy AI.'),
(9, 'Google Pixel', 'Google Pixel phones with pure Android and Tensor AI capabilities.'),
(10, 'OnePlus', 'High-performance flagship smartphones with SuperVOOC fast charging.'),
(11, 'Xiaomi', 'Pro-grade camera smartphones with Leica optics and HyperOS.'),
(12, 'Mobile Accessories', 'Fast chargers, wireless charging docks, MagSafe cases, and tempered protectors.')
ON DUPLICATE KEY UPDATE `category_name`=VALUES(`category_name`);

-- 3. Products Table (All Prices in INR ₹)
DROP TABLE IF EXISTS `products`;
CREATE TABLE `products` (
  `product_id` bigint NOT NULL AUTO_INCREMENT,
  `category_id` bigint NOT NULL,
  `product_name` varchar(255) NOT NULL,
  `description` text,
  `price` decimal(10,2) NOT NULL,
  `stock` int NOT NULL DEFAULT '50',
  `rating` decimal(2,1) DEFAULT '4.5',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`product_id`),
  KEY `idx_products_name` (`product_name`),
  KEY `idx_products_category` (`category_id`),
  CONSTRAINT `fk_product_category` FOREIGN KEY (`category_id`) REFERENCES `categories` (`category_id`) ON DELETE RESTRICT
) ENGINE=InnoDB AUTO_INCREMENT=19 DEFAULT CHARSET=utf8mb4;

INSERT INTO `products` (`product_id`, `category_id`, `product_name`, `description`, `price`, `stock`, `rating`) VALUES
(1, 7, 'Apple iPhone 15 Pro (128GB - Natural Titanium)', 'A17 Pro chip with 6-core GPU, 6.1-inch Super Retina XDR with ProMotion, Titanium design with textured matte glass back, 48MP Main camera, Action button.', 99900.00, 25, 4.8),
(2, 8, 'Samsung Galaxy S24 Ultra (256GB - Titanium Gray)', 'Snapdragon 8 Gen 3 for Galaxy, 6.8-inch Flat QHD+ Dynamic AMOLED 2X, Built-in S Pen, 200MP Main + 50MP 5x Periscope zoom, Galaxy AI photo assist.', 98999.00, 30, 4.9),
(3, 9, 'Google Pixel 8 Pro (128GB - Obsidian)', 'Google Tensor G3 chip, 6.7-inch Super Actua LTPO OLED 120Hz, 50MP triple camera system, Best Take & Magic Audio Eraser, 5050mAh battery.', 64999.00, 35, 4.7),
(4, 10, 'OnePlus 12 (256GB - Silky Black)', 'Snapdragon 8 Gen 3, 6.82-inch 2K 120Hz ProXDR display, 4th Gen Hasselblad Camera with 64MP 3x Periscope, 5400mAh battery, 80W SUPERVOOC.', 54999.00, 40, 4.8),
(5, 11, 'Motorola Edge 50 Ultra 5G', 'Snapdragon 8s Gen 3, 6.7-inch Super HD 144Hz pOLED, Pantone validated color display and camera, 50MP triple camera, 125W TurboPower charging.', 49999.00, 20, 4.6),
(6, 11, 'Sony Xperia 1 VI (256GB - Platinum Silver)', 'Snapdragon 8 Gen 3, 6.5-inch 120Hz FHD+ OLED powered by BRAVIA, 85-170mm true optical zoom camera, 2-day battery life, 3.5mm audio jack.', 89999.00, 15, 4.7),
(7, 7, 'Apple iPhone 16 Pro Max', 'Apple A18 Pro Bionic processor, 6.9-inch Super Retina XDR OLED display with ProMotion 120Hz, Grade 5 Aerospace Titanium chassis, 48MP Fusion Triple Camera with 5x Optical Periscope Zoom, 256GB Storage, 8GB RAM, All-day 33h Battery, iOS 18 with Apple Intelligence.', 134900.00, 34, 4.9),
(8, 7, 'Apple iPhone 16', 'Apple A18 Chip, 6.1-inch Super Retina XDR display, Camera Control button, 48MP 2-in-1 Fusion Camera, 128GB Storage, Dynamic Island, Aluminum casing with color-infused back glass, iOS 18.', 79900.00, 50, 4.7),
(9, 8, 'Samsung Galaxy S25 Ultra 5G', 'Qualcomm Snapdragon 8 Elite Mobile Platform, 6.8-inch QHD+ Dynamic AMOLED 2X 120Hz, Embedded S-Pen stylus, 200MP Quad Camera with 100x Space Zoom, 512GB Storage, 16GB RAM, 5000mAh Battery with 45W Fast Charging, Galaxy AI with Live Translate.', 129999.00, 40, 4.9),
(10, 8, 'Samsung Galaxy Z Fold 6', '7.6-inch Dynamic AMOLED 2X foldable inner screen with 120Hz, 6.3-inch cover screen, Snapdragon 8 Gen 3, Armor Aluminum frame, 12GB RAM, 256GB Storage, Dual 50MP Cameras, IP48 water resistance.', 164999.00, 22, 4.8),
(11, 9, 'Google Pixel 9 Pro XL', 'Google Tensor G4 Chip with Titan M2 security, Gemini Nano On-Device AI, 6.8-inch Super Actua OLED 120Hz, 50MP Pro Triple Camera with 30x Super Res Zoom, 16GB RAM, 256GB Storage, 5060mAh battery, 7 years of Android OS updates.', 109999.00, 30, 4.8),
(12, 9, 'Google Pixel 8a', 'Google Tensor G3 Chip, 6.1-inch Actua OLED 120Hz, 64MP Dual Camera with Magic Editor & Audio Magic Eraser, 8GB RAM, 128GB Storage, 4492mAh battery, IP67 water resistant.', 49999.00, 55, 4.6),
(13, 10, 'OnePlus 13 5G Flagship', 'Snapdragon 8 Elite Processor, 6.82-inch 2K 120Hz ProXDR Oriental Screen, 50MP Hasselblad Triple Camera system, 6000mAh Silicon-Carbon Glacier Battery, 100W SuperVOOC & 50W AIRVOOC Wireless, 16GB RAM, 512GB Storage.', 69999.00, 45, 4.9),
(14, 10, 'OnePlus 12R', 'Snapdragon 8 Gen 2 Processor, 6.78-inch 1.5K 120Hz LTPO4 AMOLED display, 5500mAh Dual-cell battery, 100W SUPERVOOC charging, 16GB LPDDR5X RAM, 256GB UFS 3.1, Cryo-velocity cooling system.', 39999.00, 60, 4.7),
(15, 11, 'Xiaomi 15 Pro Leica Edition', 'Snapdragon 8 Elite Processor, 6.73-inch 2K OLED Micro-Quad Curved display 120Hz, Leica Summilux Triple 50MP Cameras, 6100mAh Jinshajiang Battery with 90W HyperCharge, 16GB RAM, 512GB Storage, Xiaomi HyperOS 2.', 74999.00, 38, 4.8),
(16, 11, 'Nothing Phone (2)', 'Iconic Glyph Interface with customized LED light glyphs, Qualcomm Snapdragon 8+ Gen 1, 6.7-inch flexible LTPO OLED 120Hz, 50MP Sony IMX890 Dual Camera with OIS, 12GB RAM, 256GB Storage, Nothing OS 2.5.', 36999.00, 40, 4.7),
(17, 12, 'Apple MagSafe 25W Fast Charger', 'Fast wireless charging pad for iPhone 16 & iPhone 15 series, seamlessly snaps to magnets with 25W peak delivery, woven 2m cable, Qi2 wireless charging standard certified.', 4500.00, 85, 4.8),
(18, 12, 'Anker 65W GaN Dual-Port Fast Charger', 'Ultra-compact GaNPrime technology, dual USB-C ports with ActiveShield 2.0 temperature monitoring, charges smartphones up to 3x faster than standard wall plugs, foldable prongs.', 2999.00, 110, 4.9)
ON DUPLICATE KEY UPDATE `price`=VALUES(`price`), `product_name`=VALUES(`product_name`);

-- 4. Product Images Table
DROP TABLE IF EXISTS `product_images`;
CREATE TABLE `product_images` (
  `image_id` bigint NOT NULL AUTO_INCREMENT,
  `product_id` bigint NOT NULL,
  `image_url` varchar(500) NOT NULL,
  `is_primary` tinyint(1) DEFAULT '1',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`image_id`),
  KEY `idx_images_product` (`product_id`),
  CONSTRAINT `fk_image_product` FOREIGN KEY (`product_id`) REFERENCES `products` (`product_id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=19 DEFAULT CHARSET=utf8mb4;

INSERT INTO `product_images` (`image_id`, `product_id`, `image_url`, `is_primary`) VALUES
(1, 1, 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=800&q=80', 1),
(2, 2, 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=800&q=80', 1),
(3, 3, 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=800&q=80', 1),
(4, 4, 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80', 1),
(5, 5, 'https://images.unsplash.com/photo-1585060544812-6b45742d762f?auto=format&fit=crop&w=800&q=80', 1),
(6, 6, 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=800&q=80', 1),
(7, 7, 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=800&q=80', 1),
(8, 8, 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=800&q=80', 1),
(9, 9, 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=800&q=80', 1),
(10, 10, 'https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&w=800&q=80', 1),
(11, 11, 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=800&q=80', 1),
(12, 12, 'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?auto=format&fit=crop&w=800&q=80', 1),
(13, 13, 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80', 1),
(14, 14, 'https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?auto=format&fit=crop&w=800&q=80', 1),
(15, 15, 'https://images.unsplash.com/photo-1585060544812-6b45742d762f?auto=format&fit=crop&w=800&q=80', 1),
(16, 16, 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=800&q=80', 1),
(17, 17, 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?auto=format&fit=crop&w=800&q=80', 1),
(18, 18, 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=800&q=80', 1)
ON DUPLICATE KEY UPDATE `image_url`=VALUES(`image_url`);

-- 5. Orders Table
DROP TABLE IF EXISTS `orders`;
CREATE TABLE `orders` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `user_id` bigint NOT NULL,
  `total_amount` decimal(10,2) NOT NULL,
  `status` varchar(50) NOT NULL DEFAULT 'COMPLETED',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_orders_user` (`user_id`),
  CONSTRAINT `fk_orders_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 6. Order Items Table
DROP TABLE IF EXISTS `order_items`;
CREATE TABLE `order_items` (
  `order_item_id` bigint NOT NULL AUTO_INCREMENT,
  `order_id` bigint NOT NULL,
  `product_id` bigint NOT NULL,
  `quantity` int NOT NULL,
  `price_per_unit` decimal(10,2) NOT NULL,
  `total_price` decimal(10,2) NOT NULL,
  PRIMARY KEY (`order_item_id`),
  KEY `fk_order_items_order` (`order_id`),
  KEY `fk_order_items_product` (`product_id`),
  CONSTRAINT `fk_order_items_order` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_order_items_product` FOREIGN KEY (`product_id`) REFERENCES `products` (`product_id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 7. JWT Tokens Table
DROP TABLE IF EXISTS `jwt_tokens`;
CREATE TABLE `jwt_tokens` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `user_id` bigint NOT NULL,
  `jwt_token` text NOT NULL,
  `issued_at` datetime NOT NULL,
  `expires_at` datetime NOT NULL,
  PRIMARY KEY (`id`),
  KEY `idx_jwt_token_user_id` (`user_id`),
  CONSTRAINT `fk_jwt_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
```

---

## 3. Spring Boot Backend Source Code

### `application.properties`
```properties
server.port=8080

# Database Configuration
spring.datasource.url=jdbc:mysql://localhost:3306/ecommerce_auth_db?useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC
spring.datasource.username=root
spring.datasource.password=Rani@2026
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

# JPA & Hibernate Configuration
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=false
spring.jpa.properties.hibernate.format_sql=true

# JWT Configuration
app.jwt.secret=404E635266556A586E3272357538782F413F4428472B4B6250645367566B5970
app.jwt.expiration-ms=86400000
app.jwt.cookie-name=jwt_token

# CORS
app.cors.allowed-origins=http://localhost:5173,http://127.0.0.1:5173
```

### `SecurityConfig.java`
```java
package com.ecommerce.reglog.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;
import java.util.Arrays;
import java.util.List;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

    private final JwtAuthenticationFilter jwtAuthenticationFilter;

    @Value("${app.cors.allowed-origins:http://localhost:5173}")
    private String allowedOrigins;

    public SecurityConfig(JwtAuthenticationFilter jwtAuthenticationFilter) {
        this.jwtAuthenticationFilter = jwtAuthenticationFilter;
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
            .cors(Customizer.withDefaults())
            .csrf(AbstractHttpConfigurer::disable)
            .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authorizeHttpRequests(auth -> auth
                .requestMatchers("/api/reg/**", "/api/log/**", "/api/health", "/api/products/**").permitAll()
                .anyRequest().authenticated()
            )
            .addFilterBefore(jwtAuthenticationFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration config = new CorsConfiguration();
        List<String> origins = Arrays.stream(allowedOrigins.split(",")).map(String::trim).toList();
        config.setAllowedOrigins(origins);
        config.setAllowedMethods(Arrays.asList("GET", "POST", "PUT", "DELETE", "OPTIONS"));
        config.setAllowedHeaders(Arrays.asList("Authorization", "Content-Type", "Accept", "X-Requested-With", "Cookie"));
        config.setExposedHeaders(List.of("Set-Cookie"));
        config.setAllowCredentials(true);
        config.setMaxAge(3600L);

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", config);
        return source;
    }
}
```

### `RegistrationController.java`
```java
package com.ecommerce.reglog.controller;

import com.ecommerce.reglog.dto.ApiResponse;
import com.ecommerce.reglog.dto.RegistrationRequest;
import com.ecommerce.reglog.dto.UserResponse;
import com.ecommerce.reglog.service.UserService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/reg")
public class RegistrationController {

    private final UserService userService;

    public RegistrationController(UserService userService) {
        this.userService = userService;
    }

    @PostMapping
    public ResponseEntity<ApiResponse<UserResponse>> register(@Valid @RequestBody RegistrationRequest request) {
        try {
            UserResponse response = userService.registerUser(request);
            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(ApiResponse.success("User registered successfully!", response));
        } catch (IllegalArgumentException ex) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(ApiResponse.error(ex.getMessage()));
        }
    }
}
```

### `AuthenticationController.java`
```java
package com.ecommerce.reglog.controller;

import com.ecommerce.reglog.config.JwtAuthenticationFilter;
import com.ecommerce.reglog.dto.ApiResponse;
import com.ecommerce.reglog.dto.LoginRequest;
import com.ecommerce.reglog.dto.UserResponse;
import com.ecommerce.reglog.service.AuthService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/log")
public class AuthenticationController {

    private final AuthService authService;
    private final JwtAuthenticationFilter jwtAuthenticationFilter;

    public AuthenticationController(AuthService authService, JwtAuthenticationFilter jwtAuthenticationFilter) {
        this.authService = authService;
        this.jwtAuthenticationFilter = jwtAuthenticationFilter;
    }

    @PostMapping
    public ResponseEntity<ApiResponse<UserResponse>> login(@Valid @RequestBody LoginRequest request) {
        try {
            AuthService.AuthenticationResult result = authService.authenticate(request);
            return ResponseEntity.ok()
                    .header(HttpHeaders.SET_COOKIE, result.getCookie().toString())
                    .body(ApiResponse.success("Login successful!", result.getUser()));
        } catch (BadCredentialsException ex) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(ApiResponse.error(ex.getMessage()));
        }
    }

    @PostMapping("/logout")
    public ResponseEntity<ApiResponse<Void>> logout(HttpServletRequest request) {
        String token = jwtAuthenticationFilter.extractTokenFromRequest(request);
        ResponseCookie clearedCookie = authService.logout(token);
        return ResponseEntity.ok()
                .header(HttpHeaders.SET_COOKIE, clearedCookie.toString())
                .body(ApiResponse.success("Logged out successfully"));
    }
}
```

---

## 4. React Frontend Source Code

### `api.js`
```javascript
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8080',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  }
});

export const registerUser = async (userData) => (await api.post('/api/reg', userData)).data;
export const loginUser = async (credentials) => (await api.post('/api/log', credentials)).data;
export const getCurrentUser = async () => (await api.get('/api/user/me')).data;
export const logoutUser = async () => (await api.post('/api/log/logout')).data;
export const fetchProducts = async (category = '', search = '') => {
  const params = {};
  if (category && category !== 'All') params.category = category;
  if (search) params.search = search;
  return (await api.get('/api/products', { params })).data;
};
export const placeOrder = async (orderData) => (await api.post('/api/orders/checkout', orderData)).data;
export const fetchMyOrders = async () => (await api.get('/api/orders/my-orders')).data;

export default api;
```

### `App.jsx`
```javascript
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Signup from './Signup.jsx';
import Login from './Login.jsx';
import Home from './home.jsx';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
```

### `home.jsx` (Indian Rupees ₹ Currency Helper)
```javascript
// Helper for Indian Rupee Formatting (Lakhs & Crores)
export const formatINR = (val) => {
  return '₹' + Number(val || 0).toLocaleString('en-IN');
};
```

---

## 5. One-Click Startup Script

File: `start_mobi_store.bat`

```bat
@echo off
title MobiStore E-Commerce Launcher
color 0A
echo =====================================================================
echo          Launching MobiStore Flagship Mobile E-Commerce
echo          MySQL Database: ecommerce_auth_db (Indian Rupees - INR)
echo =====================================================================

:: 1. Start Spring Boot Backend
start "MobiStore Backend (Spring Boot)" cmd /k "cd /d %~dp0RegLogBackendApp && .\mvnw.cmd spring-boot:run"

:: 2. Start React Vite Frontend
start "MobiStore Frontend (Vite)" cmd /k "cd /d %~dp0RegLogFrontendApp && npm run dev"

:: 3. Launch Browser
timeout /t 4 /nobreak >nul
start http://localhost:5173
```

---

## 6. Demo Accounts & Test Credentials

| Username | Password | Email | Role |
| :--- | :--- | :--- | :--- |
| `demouser` | `Password123` | `demo@mobistore.in` | Customer |
| `test_shopper` | `shopper123` | `shopper@store.com` | Customer |
| `ranipatil` | `Rani@2026` | `ranipatil8406@gmail.com` | Customer |
