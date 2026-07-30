package com.tripwiser.user_service.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.tripwiser.user_service.entity.*;
import com.tripwiser.user_service.repository.*;
import com.tripwiser.user_service.service.GamificationService;

import java.util.*;

@RestController
@RequestMapping("/admin/gamification")
public class AdminGamificationController {

    @Autowired
    private UserGamificationRepository gamificationRepo;

    @Autowired
    private AchievementRepository achievementRepo;

    @Autowired
    private RewardCouponRepository couponRepo;

    @Autowired
    private XpRewardRuleRepository ruleRepo;

    @Autowired
    private UserCouponRepository userCouponRepo;

    @GetMapping("/analytics")
    public Map<String, Object> getAnalytics() {
        List<UserGamification> all = gamificationRepo.findAll();
        long totalUsers = all.size();
        long totalXp = all.stream().mapToLong(UserGamification::getXp).sum();
        long totalCoins = all.stream().mapToLong(UserGamification::getCoins).sum();
        long activeStreaks = all.stream().filter(u -> u.getCurrentStreak() > 0).count();
        long totalCouponsRedeemed = userCouponRepo.count();

        Map<String, Object> res = new HashMap<>();
        res.put("totalGamifiedUsers", totalUsers);
        res.put("totalXpAwarded", totalXp);
        res.put("totalCoinsInCirculation", totalCoins);
        res.put("activeLoginStreaks", activeStreaks);
        res.put("totalCouponsRedeemed", totalCouponsRedeemed);
        return res;
    }

    // Achievements CRUD
    @GetMapping("/achievements")
    public List<Achievement> getAllAchievements() {
        return achievementRepo.findAll();
    }

    @PostMapping("/achievements")
    public Achievement createAchievement(@RequestBody Achievement achievement) {
        if (achievement.getCode() == null || achievement.getCode().trim().isEmpty()) {
            achievement.setCode("CUSTOM_" + System.currentTimeMillis());
        }
        return achievementRepo.save(achievement);
    }

    @PutMapping("/achievements/{id}")
    public Achievement updateAchievement(@PathVariable String id, @RequestBody Achievement updated) {
        Achievement existing = achievementRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Achievement not found"));
        existing.setTitle(updated.getTitle());
        existing.setDescription(updated.getDescription());
        existing.setIcon(updated.getIcon());
        existing.setCategory(updated.getCategory());
        existing.setRequiredValue(updated.getRequiredValue());
        existing.setXpReward(updated.getXpReward());
        existing.setCoinReward(updated.getCoinReward());
        return achievementRepo.save(existing);
    }

    @DeleteMapping("/achievements/{id}")
    public Map<String, Boolean> deleteAchievement(@PathVariable String id) {
        achievementRepo.deleteById(id);
        Map<String, Boolean> res = new HashMap<>();
        res.put("deleted", true);
        return res;
    }

    // Rules Management
    @GetMapping("/rules")
    public List<XpRewardRule> getRules() {
        return ruleRepo.findAll();
    }

    @PutMapping("/rules/{id}")
    public XpRewardRule updateRule(@PathVariable String id, @RequestBody XpRewardRule updated) {
        XpRewardRule rule = ruleRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Rule not found"));
        rule.setXpReward(updated.getXpReward());
        rule.setCoinReward(updated.getCoinReward());
        rule.setDescription(updated.getDescription());
        return ruleRepo.save(rule);
    }

    // Reward Coupons Management
    @GetMapping("/rewards")
    public List<RewardCoupon> getCoupons() {
        return couponRepo.findAll();
    }

    @PostMapping("/rewards")
    public RewardCoupon createCoupon(@RequestBody RewardCoupon coupon) {
        return couponRepo.save(coupon);
    }

    @DeleteMapping("/rewards/{id}")
    public Map<String, Boolean> deleteCoupon(@PathVariable String id) {
        couponRepo.deleteById(id);
        Map<String, Boolean> res = new HashMap<>();
        res.put("deleted", true);
        return res;
    }
}
