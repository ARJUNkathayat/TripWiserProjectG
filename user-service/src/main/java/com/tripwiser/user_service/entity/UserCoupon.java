package com.tripwiser.user_service.entity;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.index.Indexed;

import java.util.Date;

@Document(collection = "user_coupons")
public class UserCoupon {

    @Id
    private String id;

    @Indexed
    private String userId;

    private String couponId;
    private String couponCode;
    private String title;
    private String description;
    private int discountAmount;
    private String discountType;
    private String category;

    private Date redeemedAt = new Date();
    private boolean used = false;

    public UserCoupon() {}

    public UserCoupon(String userId, String couponId, String couponCode, String title, String description, int discountAmount, String discountType, String category) {
        this.userId = userId;
        this.couponId = couponId;
        this.couponCode = couponCode;
        this.title = title;
        this.description = description;
        this.discountAmount = discountAmount;
        this.discountType = discountType;
        this.category = category;
        this.redeemedAt = new Date();
        this.used = false;
    }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getUserId() { return userId; }
    public void setUserId(String userId) { this.userId = userId; }

    public String getCouponId() { return couponId; }
    public void setCouponId(String couponId) { this.couponId = couponId; }

    public String getCouponCode() { return couponCode; }
    public void setCouponCode(String couponCode) { this.couponCode = couponCode; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public int getDiscountAmount() { return discountAmount; }
    public void setDiscountAmount(int discountAmount) { this.discountAmount = discountAmount; }

    public String getDiscountType() { return discountType; }
    public void setDiscountType(String discountType) { this.discountType = discountType; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public Date getRedeemedAt() { return redeemedAt; }
    public void setRedeemedAt(Date redeemedAt) { this.redeemedAt = redeemedAt; }

    public boolean isUsed() { return used; }
    public void setUsed(boolean used) { this.used = used; }
}
