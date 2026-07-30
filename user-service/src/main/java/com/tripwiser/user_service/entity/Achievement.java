package com.tripwiser.user_service.entity;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.index.Indexed;

@Document(collection = "achievements")
public class Achievement {

    @Id
    private String id;

    @Indexed(unique = true)
    private String code;

    private String title;
    private String description;
    private String icon; // Lucide icon name or emoji
    private String category; // EXPLORATION, SOCIAL, REVIEWS, BOOKINGS, SPECIAL
    private int requiredValue;
    private int xpReward;
    private int coinReward;

    public Achievement() {}

    public Achievement(String code, String title, String description, String icon, String category, int requiredValue, int xpReward, int coinReward) {
        this.code = code;
        this.title = title;
        this.description = description;
        this.icon = icon;
        this.category = category;
        this.requiredValue = requiredValue;
        this.xpReward = xpReward;
        this.coinReward = coinReward;
    }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getCode() { return code; }
    public void setCode(String code) { this.code = code; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getIcon() { return icon; }
    public void setIcon(String icon) { this.icon = icon; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public int getRequiredValue() { return requiredValue; }
    public void setRequiredValue(int requiredValue) { this.requiredValue = requiredValue; }

    public int getXpReward() { return xpReward; }
    public void setXpReward(int xpReward) { this.xpReward = xpReward; }

    public int getCoinReward() { return coinReward; }
    public void setCoinReward(int coinReward) { this.coinReward = coinReward; }
}
