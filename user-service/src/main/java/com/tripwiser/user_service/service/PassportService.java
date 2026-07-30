package com.tripwiser.user_service.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.tripwiser.user_service.entity.TravelStamp;
import com.tripwiser.user_service.entity.UserPassport;
import com.tripwiser.user_service.repository.TravelStampRepository;
import com.tripwiser.user_service.repository.UserPassportRepository;

import jakarta.annotation.PostConstruct;
import java.util.*;

@Service
public class PassportService {

    @Autowired
    private TravelStampRepository stampRepo;

    @Autowired
    private UserPassportRepository passportRepo;

    @PostConstruct
    public void initStamps() {
        if (stampRepo.count() == 0) {
            List<TravelStamp> defaultStamps = Arrays.asList(
                new TravelStamp("STAMP_GOA", "Goa Sun & Surf", "Goa", "India", "beach", "🏖️", "Explored the golden beaches of Goa", "emerald"),
                new TravelStamp("STAMP_MANALI", "Manali Snow Peak", "Manali", "India", "mountain", "🏔️", "Conquered the Himalayan mountain passes", "navy"),
                new TravelStamp("STAMP_JAIPUR", "Jaipur Royal Heritage", "Jaipur", "India", "heritage", "🏰", "Visited the Pink City palaces and forts", "amber"),
                new TravelStamp("STAMP_KERALA", "Kerala Backwaters", "Alleppey", "India", "nature", "🌴", "Sailed the serene backwaters of God's own country", "emerald"),
                new TravelStamp("STAMP_DELHI", "Delhi Foodie Master", "Delhi", "India", "food", "🥘", "Tasted historic street foods of Chandni Chowk", "ruby"),
                new TravelStamp("STAMP_MUMBAI", "Mumbai Coastal Drive", "Mumbai", "India", "city", "🏙️", "Experienced the bustling Marine Drive skyline", "navy")
            );
            stampRepo.saveAll(defaultStamps);
        }
    }

    public List<TravelStamp> getAllStamps() {
        return stampRepo.findAll();
    }

    public UserPassport getOrCreatePassport(String userId) {
        return passportRepo.findByUserId(userId).orElseGet(() -> {
            UserPassport p = new UserPassport();
            p.setUserId(userId);
            p.setPassportNumber("TW-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase());
            p.setTravelerRank("Explorer");
            p.setTotalMiles(1250);
            p.setTotalTrips(3);
            p.setIssueDate("2026-01-15");
            p.getUnlockedStampIds().add("STAMP_GOA");
            p.getUnlockedStampIds().add("STAMP_JAIPUR");
            return passportRepo.save(p);
        });
    }

    public UserPassport claimStamp(String userId, String stampId) {
        UserPassport passport = getOrCreatePassport(userId);
        if (!passport.getUnlockedStampIds().contains(stampId)) {
            passport.getUnlockedStampIds().add(stampId);
            passport.setTotalMiles(passport.getTotalMiles() + 450);
            passport.setTotalTrips(passport.getTotalTrips() + 1);
            if (passport.getUnlockedStampIds().size() >= 5) {
                passport.setTravelerRank("Master Voyager");
            } else if (passport.getUnlockedStampIds().size() >= 3) {
                passport.setTravelerRank("Globetrotter");
            }
            return passportRepo.save(passport);
        }
        return passport;
    }
}
