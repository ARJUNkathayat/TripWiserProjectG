package com.tripwiser.user_service.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import com.tripwiser.user_service.entity.*;
import com.tripwiser.user_service.service.GamificationService;
import com.tripwiser.user_service.service.AuthService;
import com.tripwiser.user_service.repository.RewardCouponRepository;
import com.tripwiser.user_service.repository.UserCouponRepository;

import java.util.*;

@RestController
@RequestMapping("/gamification")
public class GamificationController {

    @Autowired
    private GamificationService gamificationService;

    @Autowired
    private AuthService authService;

    @Autowired
    private RewardCouponRepository couponRepo;

    @Autowired
    private UserCouponRepository userCouponRepo;

    @GetMapping("/profile")
    public Map<String, Object> getMyGamificationProfile() {
        String userId = getCurrentUserId();
        return gamificationService.getUserGamificationProfile(userId);
    }

    @PostMapping("/daily-checkin")
    public Map<String, Object> claimDailyStreak() {
        String userId = getCurrentUserId();
        return gamificationService.claimDailyStreak(userId);
    }

    @GetMapping("/leaderboard")
    public List<UserGamification> getLeaderboard(@RequestParam(value = "type", defaultValue = "XP") String type) {
        if ("TRIPS".equalsIgnoreCase(type)) {
            return gamificationService.getLeaderboardByTrips();
        } else if ("REVIEWS".equalsIgnoreCase(type)) {
            return gamificationService.getLeaderboardByReviews();
        }
        return gamificationService.getLeaderboardByXp();
    }

    @GetMapping("/rewards")
    public List<RewardCoupon> getActiveRewards() {
        return couponRepo.findByActiveTrue();
    }

    @PostMapping("/rewards/redeem/{couponId}")
    public UserCoupon redeemCoupon(@PathVariable String couponId) {
        String userId = getCurrentUserId();
        return gamificationService.redeemCoupon(userId, couponId);
    }

    @GetMapping("/my-coupons")
    public List<UserCoupon> getMyCoupons() {
        String userId = getCurrentUserId();
        return userCouponRepo.findByUserIdOrderByRedeemedAtDesc(userId);
    }

    @PostMapping("/action")
    public Map<String, Object> recordAction(@RequestBody Map<String, String> body) {
        String userId = getCurrentUserId();
        String actionType = body.getOrDefault("actionType", "DAILY_LOGIN");
        return gamificationService.recordAction(userId, actionType);
    }

    private String getCurrentUserId() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth == null || auth.getPrincipal() == null) {
            throw new RuntimeException("User not authenticated");
        }
        String email = auth.getPrincipal().toString();
        User user = authService.findByEmail(email);
        if (user == null) {
            throw new RuntimeException("User profile not found");
        }
        return user.getId();
    }
}
