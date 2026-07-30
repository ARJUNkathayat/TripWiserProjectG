package com.tripwiser.user_service.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.tripwiser.user_service.entity.ExchangeRate;
import com.tripwiser.user_service.service.CurrencyService;

import java.util.*;

@RestController
@RequestMapping("/admin/currency")
public class AdminCurrencyController {

    @Autowired
    private CurrencyService currencyService;

    @PostMapping("/rates/refresh")
    public ExchangeRate refreshRates() {
        return currencyService.refreshExchangeRates();
    }

    @GetMapping("/settings")
    public Map<String, Object> getSettings() {
        Map<String, Object> settings = new HashMap<>();
        settings.put("defaultCurrency", "INR");
        settings.put("supportedCurrencies", Arrays.asList("INR", "USD", "EUR", "GBP", "AED", "JPY", "AUD", "CAD", "SGD"));
        return settings;
    }
}
