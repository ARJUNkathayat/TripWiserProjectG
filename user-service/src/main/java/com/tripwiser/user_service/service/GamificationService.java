package com.tripwiser.user_service.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import jakarta.annotation.PostConstruct;

import com.tripwiser.user_service.entity.*;
import com.tripwiser.user_service.repository.*;

import java.util.*;
import java.util.concurrent.TimeUnit;

@Service
public class GamificationService {

    @Autowired
    private UserGamificationRepository gamificationRepo;

    @Autowired
    private AchievementRepository achievementRepo;

    @Autowired
    private RewardCouponRepository couponRepo;

    @Autowired
    private UserCouponRepository userCouponRepo;

    @Autowired
    private XpRewardRuleRepository ruleRepo;

    @Autowired
    private UserRepository userRepo;

    @PostConstruct
    public void initDefaultData() {
        seedXpRules();
        seedAchievements();
        seedCoupons();
    }

    // ==========================================
    // SEEDING DEFAULT RULES & ACHIEVEMENTS
    // ==========================================

    private void seedXpRules() {
        createRuleIfAbsent("SIGNUP", "Account Registration Bonus", 100, 50);
        createRuleIfAbsent("PROFILE_COMPLETE", "Completing Profile Details", 50, 25);
        createRuleIfAbsent("BOOKING_HOTEL", "Booking a Hotel", 150, 100);
        createRuleIfAbsent("BOOKING_RESTAURANT", "Booking a Restaurant", 75, 50);
        createRuleIfAbsent("COMPLETED_TRIP", "Completing a Travel Trip", 200, 150);
        createRuleIfAbsent("REVIEW", "Writing a Destination or Dining Review", 40, 20);
        createRuleIfAbsent("PHOTO_UPLOAD", "Uploading Travel Photos", 30, 15);
        createRuleIfAbsent("DAILY_LOGIN", "Daily Login Check-in", 20, 10);
        createRuleIfAbsent("REFERRAL", "Referring a Friend to Tripwiser", 150, 100);
    }

    private void createRuleIfAbsent(String action, String desc, int xp, int coins) {
        if (!ruleRepo.existsByActionType(action)) {
            ruleRepo.save(new XpRewardRule(action, desc, xp, coins));
        }
    }

    private void seedAchievements() {
        createAchievementIfAbsent("FIRST_TRIP", "First Trip", "Completed your very first trip with Tripwiser!", "Plane", "EXPLORATION", 1, 100, 50);
        createAchievementIfAbsent("WEEKEND_EXPLORER", "Weekend Explorer", "Completed a quick weekend getaway trip", "Compass", "EXPLORATION", 1, 120, 60);
        createAchievementIfAbsent("MOUNTAIN_LOVER", "Mountain Lover", "Visited 3 scenic mountain destinations", "Mountain", "EXPLORATION", 3, 150, 75);
        createAchievementIfAbsent("BEACH_EXPLORER", "Beach Explorer", "Visited 3 sunny beach locations", "Sun", "EXPLORATION", 3, 150, 75);
        createAchievementIfAbsent("FOODIE", "Foodie", "Wrote 5 restaurant & culinary reviews", "Utensils", "REVIEWS", 5, 150, 80);
        createAchievementIfAbsent("LUXURY_TRAVELER", "Luxury Traveler", "Booked a premium 5-star hotel or luxury resort", "Crown", "BOOKINGS", 1, 200, 100);
        createAchievementIfAbsent("BUDGET_TRAVELER", "Budget Traveler", "Smart traveler! Completed a budget-friendly trip", "PiggyBank", "BOOKINGS", 1, 100, 50);
        createAchievementIfAbsent("SOLO_TRAVELER", "Solo Traveler", "Embraced independence on a solo trip", "User", "EXPLORATION", 1, 120, 60);
        createAchievementIfAbsent("FAMILY_TRAVELER", "Family Traveler", "Planned and completed a family travel trip", "Users", "EXPLORATION", 1, 150, 75);
        createAchievementIfAbsent("WORLD_EXPLORER", "World Explorer", "Explored destinations across 5 different cities", "Globe", "EXPLORATION", 5, 300, 150);
        createAchievementIfAbsent("TEN_TRIPS", "10 Trips Completed", "Master traveler! Successfully completed 10 trips", "Award", "EXPLORATION", 10, 500, 250);
        createAchievementIfAbsent("FIFTY_REVIEWS", "50 Reviews", "Community Legend! Published 50 helpful reviews", "Star", "REVIEWS", 50, 750, 400);
        createAchievementIfAbsent("EARLY_BIRD", "Early Bird", "Booked a getaway 30+ days in advance", "Calendar", "SPECIAL", 1, 100, 50);
        createAchievementIfAbsent("NIGHT_OWL", "Night Owl", "Planned trips past midnight", "Moon", "SPECIAL", 1, 80, 40);
    }

    private void createAchievementIfAbsent(String code, String title, String desc, String icon, String cat, int reqVal, int xp, int coins) {
        if (!achievementRepo.existsByCode(code)) {
            achievementRepo.save(new Achievement(code, title, desc, icon, cat, reqVal, xp, coins));
        }
    }

    private void seedCoupons() {
        if (couponRepo.count() == 0) {
            couponRepo.save(new RewardCoupon("₹500 Hotel Voucher", "Get ₹500 off on any hotel booking", "HOTEL500", 500, "FLAT", 300, "HOTEL"));
            couponRepo.save(new RewardCoupon("15% Dining Discount", "15% off on fine dining partner restaurants", "DINE15", 15, "PERCENTAGE", 200, "RESTAURANT"));
            couponRepo.save(new RewardCoupon("₹1,000 Trip Saver", "Save ₹1,000 on luxury hotel packages", "TRIP1000", 1000, "FLAT", 500, "ALL"));
        }
    }

    // ==========================================
    // CORE GAMIFICATION LOGIC
    // ==========================================

    public UserGamification getOrCreateUserGamification(String userId) {
        return gamificationRepo.findByUserId(userId).orElseGet(() -> {
            User user = userRepo.findById(userId).orElse(null);
            String name = (user != null) ? user.getName() : "Traveler";
            String email = (user != null) ? user.getEmail() : "";
            UserGamification newGamification = new UserGamification(userId, name, email);
            
            // Apply signup bonus rule
            ruleRepo.findByActionType("SIGNUP").ifPresent(rule -> {
                newGamification.setXp(rule.getXpReward());
                newGamification.setCoins(newGamification.getCoins() + rule.getCoinReward());
            });

            newGamification.setLevel(calculateLevel(newGamification.getXp()));
            return gamificationRepo.save(newGamification);
        });
    }

    public int calculateLevel(int xp) {
        if (xp <= 0) return 1;
        // Level formula: Level = Math.floor((xp / 100)^(1 / 1.5)) + 1
        double calcLevel = Math.pow((double) xp / 100.0, 1.0 / 1.5) + 1.0;
        return (int) Math.max(1, Math.floor(calcLevel));
    }

    public int getXpForNextLevel(int currentLevel) {
        // Required XP for Level L = 100 * (L - 1)^1.5
        return (int) Math.round(100.0 * Math.pow(currentLevel, 1.5));
    }

    public Map<String, Object> recordAction(String userId, String actionType) {
        UserGamification userGam = getOrCreateUserGamification(userId);
        XpRewardRule rule = ruleRepo.findByActionType(actionType).orElse(null);

        int xpGained = (rule != null) ? rule.getXpReward() : 20;
        int coinsGained = (rule != null) ? rule.getCoinReward() : 10;

        userGam.setXp(userGam.getXp() + xpGained);
        userGam.setCoins(userGam.getCoins() + coinsGained);

        // Update stats counters based on action
        if ("COMPLETED_TRIP".equals(actionType)) {
            userGam.setTripsCount(userGam.getTripsCount() + 1);
        } else if ("REVIEW".equals(actionType)) {
            userGam.setReviewsCount(userGam.getReviewsCount() + 1);
        } else if ("PHOTO_UPLOAD".equals(actionType)) {
            userGam.setPhotosCount(userGam.getPhotosCount() + 1);
        } else if ("BOOKING_HOTEL".equals(actionType)) {
            userGam.setHotelsBooked(userGam.getHotelsBooked() + 1);
        } else if ("BOOKING_RESTAURANT".equals(actionType)) {
            userGam.setRestaurantsBooked(userGam.getRestaurantsBooked() + 1);
        }

        int oldLevel = userGam.getLevel();
        int newLevel = calculateLevel(userGam.getXp());
        boolean leveledUp = newLevel > oldLevel;
        userGam.setLevel(newLevel);

        List<Achievement> newlyUnlocked = checkAndAwardAchievements(userGam);
        gamificationRepo.save(userGam);

        Map<String, Object> response = new HashMap<>();
        response.put("xpGained", xpGained);
        response.put("coinsGained", coinsGained);
        response.put("leveledUp", leveledUp);
        response.put("newLevel", newLevel);
        response.put("newlyUnlockedBadges", newlyUnlocked);
        response.put("totalXp", userGam.getXp());
        response.put("totalCoins", userGam.getCoins());
        return response;
    }

    // Daily streak handler
    public Map<String, Object> claimDailyStreak(String userId) {
        UserGamification userGam = getOrCreateUserGamification(userId);
        Date now = new Date();
        Date lastClaim = userGam.getLastStreakClaimDate();

        boolean canClaim = false;
        if (lastClaim == null) {
            canClaim = true;
        } else {
            long diffInMillis = Math.abs(now.getTime() - lastClaim.getTime());
            long diffInHours = TimeUnit.MILLISECONDS.toHours(diffInMillis);
            if (diffInHours >= 20) {
                canClaim = true;
            }
        }

        if (!canClaim) {
            Map<String, Object> res = new HashMap<>();
            res.put("claimed", false);
            res.put("message", "Daily streak already claimed today. Come back tomorrow!");
            res.put("currentStreak", userGam.getCurrentStreak());
            return res;
        }

        // Streak continuity check
        if (lastClaim != null) {
            long diffInMillis = Math.abs(now.getTime() - lastClaim.getTime());
            long diffInHours = TimeUnit.MILLISECONDS.toHours(diffInMillis);
            if (diffInHours > 48) {
                userGam.setCurrentStreak(1); // Reset streak if missed more than 48 hours
            } else {
                userGam.setCurrentStreak(userGam.getCurrentStreak() + 1);
            }
        } else {
            userGam.setCurrentStreak(1);
        }

        if (userGam.getCurrentStreak() > userGam.getLongestStreak()) {
            userGam.setLongestStreak(userGam.getCurrentStreak());
        }

        userGam.setLastStreakClaimDate(now);
        userGam.setLastLoginDate(now);

        // Calculate milestone streak rewards
        int streak = userGam.getCurrentStreak();
        int baseCoins = 10;
        int baseXp = 20;

        if (streak == 3) { baseCoins += 30; baseXp += 50; }
        else if (streak == 7) { baseCoins += 70; baseXp += 100; }
        else if (streak == 15) { baseCoins += 150; baseXp += 250; }
        else if (streak == 30) { baseCoins += 350; baseXp += 500; }

        userGam.setXp(userGam.getXp() + baseXp);
        userGam.setCoins(userGam.getCoins() + baseCoins);
        userGam.setLevel(calculateLevel(userGam.getXp()));

        List<Achievement> newlyUnlocked = checkAndAwardAchievements(userGam);
        gamificationRepo.save(userGam);

        Map<String, Object> res = new HashMap<>();
        res.put("claimed", true);
        res.put("currentStreak", streak);
        res.put("xpGained", baseXp);
        res.put("coinsGained", baseCoins);
        res.put("totalXp", userGam.getXp());
        res.put("totalCoins", userGam.getCoins());
        res.put("newlyUnlockedBadges", newlyUnlocked);
        return res;
    }

    // Check achievement unlock criteria
    private List<Achievement> checkAndAwardAchievements(UserGamification userGam) {
        List<Achievement> newlyUnlocked = new ArrayList<>();
        List<Achievement> allAchievements = achievementRepo.findAll();
        List<String> unlockedIds = userGam.getUnlockedAchievementIds();

        for (Achievement ach : allAchievements) {
            if (unlockedIds.contains(ach.getId())) continue;

            boolean qualifies = false;
            switch (ach.getCode()) {
                case "FIRST_TRIP":
                    qualifies = userGam.getTripsCount() >= 1;
                    break;
                case "WEEKEND_EXPLORER":
                case "MOUNTAIN_LOVER":
                case "BEACH_EXPLORER":
                case "LUXURY_TRAVELER":
                case "BUDGET_TRAVELER":
                case "SOLO_TRAVELER":
                case "FAMILY_TRAVELER":
                case "WORLD_EXPLORER":
                case "EARLY_BIRD":
                case "NIGHT_OWL":
                    qualifies = (userGam.getTripsCount() >= ach.getRequiredValue()) || (userGam.getHotelsBooked() >= ach.getRequiredValue());
                    break;
                case "FOODIE":
                    qualifies = userGam.getReviewsCount() >= 5;
                    break;
                case "TEN_TRIPS":
                    qualifies = userGam.getTripsCount() >= 10;
                    break;
                case "FIFTY_REVIEWS":
                    qualifies = userGam.getReviewsCount() >= 50;
                    break;
            }

            if (qualifies) {
                unlockedIds.add(ach.getId());
                userGam.setXp(userGam.getXp() + ach.getXpReward());
                userGam.setCoins(userGam.getCoins() + ach.getCoinReward());
                newlyUnlocked.add(ach);
            }
        }

        userGam.setUnlockedAchievementIds(unlockedIds);
        return newlyUnlocked;
    }

    // Coupon Redemption
    public UserCoupon redeemCoupon(String userId, String couponId) {
        UserGamification userGam = getOrCreateUserGamification(userId);
        RewardCoupon coupon = couponRepo.findById(couponId)
                .orElseThrow(() -> new RuntimeException("Coupon reward not found"));

        if (userGam.getCoins() < coupon.getCoinCost()) {
            throw new RuntimeException("Insufficient Travel Coins. You need " + coupon.getCoinCost() + " coins.");
        }

        // Deduct coins
        userGam.setCoins(userGam.getCoins() - coupon.getCoinCost());
        gamificationRepo.save(userGam);

        // Generate unique promo code
        String uniqueCode = coupon.getCodePrefix() + "-" + UUID.randomUUID().toString().substring(0, 6).toUpperCase();

        UserCoupon userCoupon = new UserCoupon(
                userId, coupon.getId(), uniqueCode, coupon.getTitle(), coupon.getDescription(),
                coupon.getDiscountAmount(), coupon.getDiscountType(), coupon.getCategory()
        );

        return userCouponRepo.save(userCoupon);
    }

    // Leaderboards
    public List<UserGamification> getLeaderboardByXp() {
        return gamificationRepo.findTop10ByOrderByXpDesc();
    }

    public List<UserGamification> getLeaderboardByTrips() {
        return gamificationRepo.findTop10ByOrderByTripsCountDesc();
    }

    public List<UserGamification> getLeaderboardByReviews() {
        return gamificationRepo.findTop10ByOrderByReviewsCountDesc();
    }

    public Map<String, Object> getUserGamificationProfile(String userId) {
        UserGamification userGam = getOrCreateUserGamification(userId);
        int nextLevelXp = getXpForNextLevel(userGam.getLevel());
        int prevLevelXp = (userGam.getLevel() > 1) ? getXpForNextLevel(userGam.getLevel() - 1) : 0;
        int currentLevelProgress = Math.max(0, userGam.getXp() - prevLevelXp);
        int currentLevelTarget = Math.max(1, nextLevelXp - prevLevelXp);
        int progressPercent = Math.min(100, (int) Math.round(((double) currentLevelProgress / currentLevelTarget) * 100.0));

        List<Achievement> allAchievements = achievementRepo.findAll();
        List<UserCoupon> myCoupons = userCouponRepo.findByUserIdOrderByRedeemedAtDesc(userId);

        Map<String, Object> res = new HashMap<>();
        res.put("gamification", userGam);
        res.put("nextLevelXp", nextLevelXp);
        res.put("progressPercent", progressPercent);
        res.put("allAchievements", allAchievements);
        res.put("myCoupons", myCoupons);
        return res;
    }
}
