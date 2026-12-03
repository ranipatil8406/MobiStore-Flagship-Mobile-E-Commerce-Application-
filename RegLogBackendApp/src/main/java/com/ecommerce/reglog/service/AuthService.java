package com.ecommerce.reglog.service;

import com.ecommerce.reglog.dto.LoginRequest;
import com.ecommerce.reglog.dto.UserResponse;
import com.ecommerce.reglog.entity.JwtToken;
import com.ecommerce.reglog.entity.User;
import com.ecommerce.reglog.repository.JwtTokenRepository;
import com.ecommerce.reglog.repository.UserRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseCookie;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Duration;
import java.time.LocalDateTime;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final JwtTokenRepository jwtTokenRepository;
    private final JwtService jwtService;
    private final PasswordEncoder passwordEncoder;

    @Value("${app.jwt.cookie-name:jwt_token}")
    private String cookieName;

    public AuthService(UserRepository userRepository,
                       JwtTokenRepository jwtTokenRepository,
                       JwtService jwtService,
                       PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.jwtTokenRepository = jwtTokenRepository;
        this.jwtService = jwtService;
        this.passwordEncoder = passwordEncoder;
    }

    @Transactional
    public AuthenticationResult authenticate(LoginRequest request) {
        User user = userRepository.findByUsername(request.getUsername())
                .orElseThrow(() -> new BadCredentialsException("Invalid username or password."));

        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new BadCredentialsException("Invalid username or password.");
        }

        // Generate JWT token
        String token = jwtService.generateToken(user.getUsername());

        // Save token to jwt_token table
        LocalDateTime now = LocalDateTime.now();
        LocalDateTime expiresAt = now.plusSeconds(jwtService.getExpirationMs() / 1000);

        JwtToken jwtTokenEntity = new JwtToken(user.getId(), token, now, expiresAt);
        jwtTokenRepository.save(jwtTokenEntity);

        // Generate HttpOnly Cookie
        ResponseCookie cookie = ResponseCookie.from(cookieName, token)
                .httpOnly(true)
                .secure(false) // Set to false for localhost HTTP
                .path("/")
                .maxAge(Duration.ofMillis(jwtService.getExpirationMs()))
                .sameSite("Lax")
                .build();

        UserResponse userResponse = new UserResponse(
                user.getId(),
                user.getUsername(),
                user.getEmail(),
                user.getPhone()
        );

        return new AuthenticationResult(userResponse, token, cookie);
    }

    @Transactional
    public ResponseCookie logout(String token) {
        if (token != null && !token.isBlank()) {
            try {
                jwtTokenRepository.deleteByToken(token);
            } catch (Exception ignored) {
            }
        }

        // Return empty cookie with 0 maxAge to clear browser cookie
        return ResponseCookie.from(cookieName, "")
                .httpOnly(true)
                .secure(false)
                .path("/")
                .maxAge(0)
                .sameSite("Lax")
                .build();
    }

    public static class AuthenticationResult {
        private final UserResponse user;
        private final String token;
        private final ResponseCookie cookie;

        public AuthenticationResult(UserResponse user, String token, ResponseCookie cookie) {
            this.user = user;
            this.token = token;
            this.cookie = cookie;
        }

        public UserResponse getUser() {
            return user;
        }

        public String getToken() {
            return token;
        }

        public ResponseCookie getCookie() {
            return cookie;
        }
    }
}
