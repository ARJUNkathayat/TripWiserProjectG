package com.tripwiser.user_service.entity;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.index.Indexed;

@Document(collection = "currency_settings")
public class CurrencySetting {

    @Id
    private String id;

    @Indexed(unique = true)
    private String userId;

    private String selectedCurrency = "INR";

    public CurrencySetting() {}

    public CurrencySetting(String userId, String selectedCurrency) {
        this.userId = userId;
        this.selectedCurrency = selectedCurrency;
    }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getUserId() { return userId; }
    public void setUserId(String userId) { this.userId = userId; }

    public String getSelectedCurrency() { return selectedCurrency; }
    public void setSelectedCurrency(String selectedCurrency) { this.selectedCurrency = selectedCurrency; }
}
