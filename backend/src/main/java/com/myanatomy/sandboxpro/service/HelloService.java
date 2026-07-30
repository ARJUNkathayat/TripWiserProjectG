package com.myanatomy.sandboxpro.service;

import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

@Service
public class HelloService {

    public Map<String, String> getHelloMessage() {
        Map<String, String> response = new HashMap<>();
        response.put("status", "UP");
        response.put("message", "Welcome to TripWiser Sandbox Pro Backend!");
        response.put("timestamp", String.valueOf(System.currentTimeMillis()));
        return response;
    }
}
