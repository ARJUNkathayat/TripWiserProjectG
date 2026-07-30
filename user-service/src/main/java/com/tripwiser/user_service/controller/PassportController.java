package com.tripwiser.user_service.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import com.tripwiser.user_service.entity.TravelStamp;
import com.tripwiser.user_service.entity.User;
import com.tripwiser.user_service.entity.UserPassport;
import com.tripwiser.user_service.service.AuthService;
import com.tripwiser.user_service.service.PassportService;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/passport")
public class PassportController {

    @Autowired
    private PassportService passportService;

    @Autowired
    private AuthService authService;

    @GetMapping("/stamps")
    public List<TravelStamp> getAllStamps() {
        return passportService.getAllStamps();
    }

    @GetMapping("/me")
    public Map<String, Object> getMyPassport() {
        String userId = getCurrentUserIdOrDemo();
        UserPassport passport = passportService.getOrCreatePassport(userId);
        List<TravelStamp> stamps = passportService.getAllStamps();

        Map<String, Object> response = new HashMap<>();
        response.put("passport", passport);
        response.put("allStamps", stamps);
        return response;
    }

    @PostMapping("/claim/{stampId}")
    public UserPassport claimStamp(@PathVariable String stampId) {
        String userId = getCurrentUserIdOrDemo();
        return passportService.claimStamp(userId, stampId);
    }

    private String getCurrentUserIdOrDemo() {
        try {
            Authentication auth = SecurityContextHolder.getContext().getAuthentication();
            if (auth != null && auth.getPrincipal() != null && !"anonymousUser".equals(auth.getPrincipal())) {
                String email = auth.getPrincipal().toString();
                User user = authService.findByEmail(email);
                if (user != null) return user.getId();
            }
        } catch (Exception e) {
            // fallback
        }
        return "demo-user-123";
    }
}
