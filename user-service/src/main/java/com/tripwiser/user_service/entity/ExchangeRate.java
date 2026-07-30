package com.tripwiser.user_service.entity;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.index.Indexed;

import java.util.Date;
import java.util.Map;
import java.util.HashMap;

@Document(collection = "exchange_rates")
public class ExchangeRate {

    @Id
    private String id;

    @Indexed(unique = true)
    private String baseCurrency = "INR";

    private Map<String, Double> rates = new HashMap<>();

    private Date lastUpdated;

    public ExchangeRate() {}

    public ExchangeRate(String baseCurrency, Map<String, Double> rates, Date lastUpdated) {
        this.baseCurrency = baseCurrency;
        this.rates = rates;
        this.lastUpdated = lastUpdated;
    }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getBaseCurrency() { return baseCurrency; }
    public void setBaseCurrency(String baseCurrency) { this.baseCurrency = baseCurrency; }

    public Map<String, Double> getRates() { return rates; }
    public void setRates(Map<String, Double> rates) { this.rates = rates; }

    public Date getLastUpdated() { return lastUpdated; }
    public void setLastUpdated(Date lastUpdated) { this.lastUpdated = lastUpdated; }
}
