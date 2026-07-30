package com.tripwiser.user_service.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.tripwiser.user_service.entity.User;
import com.tripwiser.user_service.service.AuthService;

import java.util.Map;

@RestController
@RequestMapping("/auth")
public class AuthController {

    @Autowired
    private AuthService service;

    // ✅ Register — now accepts role field
    @PostMapping("/register")
    public User register(@RequestBody User user) {
        return service.register(user);
    }

    // ✅ Login — enriched response with role + verification status
    @PostMapping("/login")
    public Map<String, Object> login(@RequestBody User user) {
        return service.loginWithDetails(user.getEmail(), user.getPassword());
    }
}