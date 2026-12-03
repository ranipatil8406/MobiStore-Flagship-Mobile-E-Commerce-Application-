package com.ecommerce.reglog.config;

import com.ecommerce.reglog.repository.JwtTokenRepository;
import com.ecommerce.reglog.service.JwtService;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.Collections;

@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter {

    private final JwtService jwtService;
    private final JwtTokenRepository jwtTokenRepository;

    @Value("${app.jwt.cookie-name:jwt_token}")
    private String cookieName;

    public JwtAuthenticationFilter(JwtService jwtService, JwtTokenRepository jwtTokenRepository) {
        this.jwtService = jwtService;
        this.jwtTokenRepository = jwtTokenRepository;
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request,
                                    HttpServletResponse response,
                                    FilterChain filterChain) throws ServletException, IOException {
        String token = extractTokenFromRequest(request);

        if (token != null) {
            try {
                String username = jwtService.extractUsername(token);

                if (username != null && SecurityContextHolder.getContext().getAuthentication() == null) {
                    boolean isTokenInDb = jwtTokenRepository.findByToken(token).isPresent();
                    boolean isValid = jwtService.validateToken(token, username);

                    if (isTokenInDb && isValid) {
                        UsernamePasswordAuthenticationToken authToken = new UsernamePasswordAuthenticationToken(
                                username,
                                null,
                                java.util.List.of(new org.springframework.security.core.authority.SimpleGrantedAuthority("ROLE_USER"))
                        );
                        authToken.setDetails(new WebAuthenticationDetailsSource().buildDetails(request));
                        SecurityContextHolder.getContext().setAuthentication(authToken);
                    } else {
                        System.err.println("Token check failed: inDb=" + isTokenInDb + ", valid=" + isValid);
                    }
                }
            } catch (Exception ex) {
                System.err.println("JwtAuthenticationFilter exception: " + ex.getMessage());
            }
        }

        filterChain.doFilter(request, response);
    }


    public String extractTokenFromRequest(HttpServletRequest request) {
        // 1. Try to find in Cookies
        if (request.getCookies() != null) {
            for (Cookie cookie : request.getCookies()) {
                if (cookieName.equals(cookie.getName())) {
                    return cookie.getValue() != null ? cookie.getValue().trim() : null;
                }
            }
        }

        // 2. Fallback to Authorization header
        String authHeader = request.getHeader("Authorization");
        if (authHeader != null && authHeader.startsWith("Bearer ")) {
            return authHeader.substring(7).trim();
        }

        return null;
    }
}
