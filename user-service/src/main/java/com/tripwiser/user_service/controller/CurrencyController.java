package com.tripwiser.user_service.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import com.tripwiser.user_service.entity.ExchangeRate;
import com.tripwiser.user_service.entity.CurrencySetting;
import com.tripwiser.user_service.entity.User;
import com.tripwiser.user_service.service.CurrencyService;
import com.tripwiser.user_service.service.AuthService;

import java.util.Map;

@RestController
@RequestMapping("/currency")
public class CurrencyController {

    @Autowired
    private CurrencyService currencyService;

    @Autowired
    private AuthService authService;

    @GetMapping("/rates")
    public ExchangeRate getRates() {
        return currencyService.getLatestRates();
    }

    @GetMapping("/user-preference")
    public CurrencySetting getPreference() {
        String userId = getCurrentUserId();
        return currencyService.getPreferences(userId);
    }

    @PostMapping("/user-preference")
    public CurrencySetting savePreference(@RequestBody Map<String, String> body) {
        String userId = getCurrentUserId();
        String selectedCurrency = body.getOrDefault("currency", "INR");
        return currencyService.savePreference(userId, selectedCurrency);
    }

    private String getCurrentUserId() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth == null || auth.getPrincipal() == null) {
            throw new RuntimeException("User not authenticated");
        }
        String email = auth.getPrincipal().toString();
        User user = authService.findByEmail(email);
        if (user == null) {
            throw new RuntimeException("User profile not found");
        }
        return user.getId();
    }
}
