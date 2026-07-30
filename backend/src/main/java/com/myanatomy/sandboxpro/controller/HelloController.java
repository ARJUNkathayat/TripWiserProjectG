package com.myanatomy.sandboxpro.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class HelloController {

    @GetMapping("/hello")
    public Map<String, String> hello() {
        Map<String, String> response = new HashMap<>();
        response.put("status", "UP");
        response.put("message", "Welcome to TripWiser Sandbox Pro Backend!");
        response.put("timestamp", String.valueOf(System.currentTimeMillis()));
        return response;
    }
}
