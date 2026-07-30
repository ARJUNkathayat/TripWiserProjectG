package com.tripwiser.user_service.entity;

import org.springframework.data.annotation.Id;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.index.Indexed;

import java.util.Date;
import java.util.List;
import java.util.ArrayList;

@Document(collection = "user_gamification")
public class UserGamification {

    @Id
    private String id;

    @Indexed(unique = true)
    private String userId;

    private String userName;
    private String userEmail;

    private int xp = 0;
    private int level = 1;
    private int coins = 50; // Starter bonus

    private int currentStreak = 0;
    private int longestStreak = 0;
    private Date lastLoginDate;
    private Date lastStreakClaimDate;

    private List<String> unlockedAchievementIds = new ArrayList<>();

    // Detailed stats for achievement calculation & profile overview
    private int tripsCount = 0;
    private int reviewsCount = 0;
    private int photosCount = 0;
    private int hotelsBooked = 0;
    private int restaurantsBooked = 0;

    @CreatedDate
    private Date createdAt;

    @LastModifiedDate
    private Date updatedAt;

    public UserGamification() {}

    public UserGamification(String userId, String userName, String userEmail) {
        this.userId = userId;
        this.userName = userName;
        this.userEmail = userEmail;
    }

    // Getters and Setters
    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getUserId() { return userId; }
    public void setUserId(String userId) { this.userId = userId; }

    public String getUserName() { return userName; }
    public void setUserName(String userName) { this.userName = userName; }

    public String getUserEmail() { return userEmail; }
    public void setUserEmail(String userEmail) { this.userEmail = userEmail; }

    public int getXp() { return xp; }
    public void setXp(int xp) { this.xp = xp; }

    public int getLevel() { return level; }
    public void setLevel(int level) { this.level = level; }

    public int getCoins() { return coins; }
    public void setCoins(int coins) { this.coins = coins; }

    public int getCurrentStreak() { return currentStreak; }
    public void setCurrentStreak(int currentStreak) { this.currentStreak = currentStreak; }

    public int getLongestStreak() { return longestStreak; }
    public void setLongestStreak(int longestStreak) { this.longestStreak = longestStreak; }

    public Date getLastLoginDate() { return lastLoginDate; }
    public void setLastLoginDate(Date lastLoginDate) { this.lastLoginDate = lastLoginDate; }

    public Date getLastStreakClaimDate() { return lastStreakClaimDate; }
    public void setLastStreakClaimDate(Date lastStreakClaimDate) { this.lastStreakClaimDate = lastStreakClaimDate; }

    public List<String> getUnlockedAchievementIds() { return unlockedAchievementIds; }
    public void setUnlockedAchievementIds(List<String> unlockedAchievementIds) { this.unlockedAchievementIds = unlockedAchievementIds; }

    public int getTripsCount() { return tripsCount; }
    public void setTripsCount(int tripsCount) { this.tripsCount = tripsCount; }

    public int getReviewsCount() { return reviewsCount; }
    public void setReviewsCount(int reviewsCount) { this.reviewsCount = reviewsCount; }

    public int getPhotosCount() { return photosCount; }
    public void setPhotosCount(int photosCount) { this.photosCount = photosCount; }

    public int getHotelsBooked() { return hotelsBooked; }
    public void setHotelsBooked(int hotelsBooked) { this.hotelsBooked = hotelsBooked; }

    public int getRestaurantsBooked() { return restaurantsBooked; }
    public void setRestaurantsBooked(int restaurantsBooked) { this.restaurantsBooked = restaurantsBooked; }

    public Date getCreatedAt() { return createdAt; }
    public void setCreatedAt(Date createdAt) { this.createdAt = createdAt; }

    public Date getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(Date updatedAt) { this.updatedAt = updatedAt; }
}
