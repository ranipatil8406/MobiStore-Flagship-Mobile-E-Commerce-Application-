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
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(ApiResponse.error(ex.getMessage()));
        } catch (Exception ex) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(ApiResponse.error("Authentication failed: " + ex.getMessage()));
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
