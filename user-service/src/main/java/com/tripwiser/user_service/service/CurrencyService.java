package com.tripwiser.user_service.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import jakarta.annotation.PostConstruct;

import com.tripwiser.user_service.entity.ExchangeRate;
import com.tripwiser.user_service.entity.CurrencySetting;
import com.tripwiser.user_service.repository.ExchangeRateRepository;
import com.tripwiser.user_service.repository.CurrencySettingRepository;

import java.util.*;

@Service
public class CurrencyService {

    @Autowired
    private ExchangeRateRepository rateRepo;

    @Autowired
    private CurrencySettingRepository settingRepo;

    private static final String API_URL = "https://open.er-api.com/v6/latest/INR";
    private static final List<String> SUPPORTED_CURRENCIES = Arrays.asList(
            "INR", "USD", "EUR", "GBP", "AED", "JPY", "AUD", "CAD", "SGD"
    );

    @PostConstruct
    public void initRates() {
        // Fetch or seed default rates on startup
        try {
            getLatestRates();
        } catch (Exception e) {
            System.err.println("Failed to fetch initial exchange rates: " + e.getMessage());
            seedDefaultRates();
        }
    }

    public ExchangeRate getLatestRates() {
        Optional<ExchangeRate> cachedOpt = rateRepo.findByBaseCurrency("INR");
        if (cachedOpt.isPresent()) {
            ExchangeRate cached = cachedOpt.get();
            // Refresh if cache is older than 24 hours
            long ageMillis = System.currentTimeMillis() - cached.getLastUpdated().getTime();
            if (ageMillis < 24 * 60 * 60 * 1000) {
                return cached;
            }
        }
        return refreshExchangeRates();
    }

    @SuppressWarnings("unchecked")
    public ExchangeRate refreshExchangeRates() {
        try {
            RestTemplate restTemplate = new RestTemplate();
            Map<String, Object> response = restTemplate.getForObject(API_URL, Map.class);
            if (response != null && "success".equals(response.get("result"))) {
                Map<String, Object> apiRates = (Map<String, Object>) response.get("rates");
                Map<String, Double> filteredRates = new HashMap<>();

                for (String curr : SUPPORTED_CURRENCIES) {
                    if (apiRates.containsKey(curr)) {
                        Object val = apiRates.get(curr);
                        double rate = (val instanceof Integer) ? ((Integer) val).doubleValue() : (Double) val;
                        filteredRates.put(curr, rate);
                    }
                }

                // Make sure base currency INR is 1.0
                filteredRates.put("INR", 1.0);

                ExchangeRate rateObj = rateRepo.findByBaseCurrency("INR")
                        .orElse(new ExchangeRate());
                rateObj.setBaseCurrency("INR");
                rateObj.setRates(filteredRates);
                rateObj.setLastUpdated(new Date());

                return rateRepo.save(rateObj);
            }
        } catch (Exception e) {
            System.err.println("Error calling currency API: " + e.getMessage());
        }

        // Return cache or fallback if API fails
        return rateRepo.findByBaseCurrency("INR").orElseGet(this::seedDefaultRates);
    }

    private ExchangeRate seedDefaultRates() {
        Map<String, Double> fallbackRates = new HashMap<>();
        fallbackRates.put("INR", 1.0);
        fallbackRates.put("USD", 0.012);
        fallbackRates.put("EUR", 0.011);
        fallbackRates.put("GBP", 0.0093);
        fallbackRates.put("AED", 0.044);
        fallbackRates.put("JPY", 1.88);
        fallbackRates.put("AUD", 0.018);
        fallbackRates.put("CAD", 0.016);
        fallbackRates.put("SGD", 0.016);

        ExchangeRate rateObj = rateRepo.findByBaseCurrency("INR")
                .orElse(new ExchangeRate());
        rateObj.setBaseCurrency("INR");
        rateObj.setRates(fallbackRates);
        rateObj.setLastUpdated(new Date());
        return rateRepo.save(rateObj);
    }

    // User settings
    public CurrencySetting getPreferences(String userId) {
        return settingRepo.findByUserId(userId)
                .orElseGet(() -> settingRepo.save(new CurrencySetting(userId, "INR")));
    }

    public CurrencySetting savePreference(String userId, String currency) {
        if (!SUPPORTED_CURRENCIES.contains(currency)) {
            throw new IllegalArgumentException("Unsupported currency: " + currency);
        }
        CurrencySetting setting = getPreferences(userId);
        setting.setSelectedCurrency(currency);
        return settingRepo.save(setting);
    }
}
