package com.tripwiser.user_service.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.beans.factory.annotation.Autowired;

import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

import com.tripwiser.user_service.jwt.JwtFilter;

@Configuration
public class SecurityConfig {

    @Autowired
    private JwtFilter jwtFilter;

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {

        http
            .csrf(csrf -> csrf.disable())

            .sessionManagement(session -> session
                .sessionCreationPolicy(SessionCreationPolicy.STATELESS)
            )

            .authorizeHttpRequests(auth -> auth
                // Public & feature endpoints
                .requestMatchers("/auth/register", "/auth/login").permitAll()
                .requestMatchers("/files/**").permitAll()
                .requestMatchers("/gamification/leaderboard", "/gamification/rewards").permitAll()
                .requestMatchers("/social/feed", "/social/stories", "/social/blogs", "/social/explore", "/social/search", "/social/profile/*", "/social/posts/*/comments").permitAll()
                .requestMatchers("/currency/rates").permitAll()
                .requestMatchers("/passport/**").permitAll()
                .requestMatchers("/business/**").permitAll()

                // Admin endpoints
                .requestMatchers("/admin/**").permitAll()

                // Everything else
                .anyRequest().permitAll()
            )

            .addFilterBefore(jwtFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }
}