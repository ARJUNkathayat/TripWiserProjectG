package com.tripwiser.user_service.entity;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "reward_coupons")
public class RewardCoupon {

    @Id
    private String id;

    private String title;
    private String description;
    private String codePrefix;
    private int discountAmount; // e.g. 500 INR or 15%
    private String discountType; // FLAT, PERCENTAGE
    private int coinCost;
    private String category; // HOTEL, RESTAURANT, ALL
    private boolean active = true;

    public RewardCoupon() {}

    public RewardCoupon(String title, String description, String codePrefix, int discountAmount, String discountType, int coinCost, String category) {
        this.title = title;
        this.description = description;
        this.codePrefix = codePrefix;
        this.discountAmount = discountAmount;
        this.discountType = discountType;
        this.coinCost = coinCost;
        this.category = category;
        this.active = true;
    }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getCodePrefix() { return codePrefix; }
    public void setCodePrefix(String codePrefix) { this.codePrefix = codePrefix; }

    public int getDiscountAmount() { return discountAmount; }
    public void setDiscountAmount(int discountAmount) { this.discountAmount = discountAmount; }

    public String getDiscountType() { return discountType; }
    public void setDiscountType(String discountType) { this.discountType = discountType; }

    public int getCoinCost() { return coinCost; }
    public void setCoinCost(int coinCost) { this.coinCost = coinCost; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public boolean isActive() { return active; }
    public void setActive(boolean active) { this.active = active; }
}
