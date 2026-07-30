package com.tripwiser.user_service.entity;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.index.Indexed;

@Document(collection = "xp_reward_rules")
public class XpRewardRule {

    @Id
    private String id;

    @Indexed(unique = true)
    private String actionType; // SIGNUP, PROFILE_COMPLETE, BOOKING_HOTEL, BOOKING_RESTAURANT, COMPLETED_TRIP, REVIEW, PHOTO_UPLOAD, DAILY_LOGIN, REFERRAL

    private String description;
    private int xpReward;
    private int coinReward;

    public XpRewardRule() {}

    public XpRewardRule(String actionType, String description, int xpReward, int coinReward) {
        this.actionType = actionType;
        this.description = description;
        this.xpReward = xpReward;
        this.coinReward = coinReward;
    }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getActionType() { return actionType; }
    public void setActionType(String actionType) { this.actionType = actionType; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public int getXpReward() { return xpReward; }
    public void setXpReward(int xpReward) { this.xpReward = xpReward; }

    public int getCoinReward() { return coinReward; }
    public void setCoinReward(int coinReward) { this.coinReward = coinReward; }
}
