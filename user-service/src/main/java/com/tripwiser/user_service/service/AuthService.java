package com.tripwiser.user_service.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

import com.tripwiser.user_service.entity.User;
import com.tripwiser.user_service.entity.BusinessProfile;
import com.tripwiser.user_service.repository.UserRepository;
import com.tripwiser.user_service.repository.BusinessProfileRepository;
import com.tripwiser.user_service.jwt.JwtUtil;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;
import java.util.regex.Pattern;

@Service
public class AuthService {

    @Autowired
    private UserRepository repo;

    @Autowired
    private BusinessProfileRepository businessProfileRepo;

    @Autowired
    private GamificationService gamificationService;

    @Autowired
    private JwtUtil jwtUtil;

    private BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();

    /** Email validation pattern */
    private static final Pattern EMAIL_PATTERN = Pattern.compile(
            "^[A-Za-z0-9+_.-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}$"
    );

    /** Phone validation: 10-15 digits, optional + prefix */
    private static final Pattern PHONE_PATTERN = Pattern.compile(
            "^\\+?[0-9]{10,15}$"
    );

    // ✅ Register — now role-aware with validation
    public User register(User user) {
        // Validate email format
        if (user.getEmail() == null || !EMAIL_PATTERN.matcher(user.getEmail()).matches()) {
            throw new RuntimeException("Invalid email format");
        }

        // Check duplicate email
        if (repo.existsByEmail(user.getEmail())) {
            throw new RuntimeException("Email already registered");
        }

        // Validate name
        if (user.getName() == null || user.getName().trim().isEmpty()) {
            throw new RuntimeException("Name is required");
        }

        // Validate password strength
        if (user.getPassword() == null || user.getPassword().length() < 6) {
            throw new RuntimeException("Password must be at least 6 characters");
        }

        // Validate phone if provided
        if (user.getPhone() != null && !user.getPhone().isEmpty()) {
            if (!PHONE_PATTERN.matcher(user.getPhone()).matches()) {
                throw new RuntimeException("Invalid phone number format");
            }
        }

        // Only allow USER and BUSINESS_PARTNER roles from public endpoint
        String role = user.getRole();
        if (role == null || role.isEmpty()) {
            role = "USER";
        }
        if (!"USER".equals(role) && !"BUSINESS_PARTNER".equals(role)) {
            throw new RuntimeException("Invalid role. Allowed: USER, BUSINESS_PARTNER");
        }
        user.setRole(role);

        user.setPassword(encoder.encode(user.getPassword()));
        User savedUser = repo.save(user);

        // Initialize Gamification Profile & Award Signup XP
        try {
            gamificationService.getOrCreateUserGamification(savedUser.getId());
        } catch (Exception e) {
            System.err.println("Could not initialize gamification profile: " + e.getMessage());
        }

        return savedUser;
    }

    // ✅ Find user by email
    public User findByEmail(String email) {
        return repo.findByEmail(email);
    }

    // ✅ Login — returns enriched response with role and business status
    public Map<String, Object> loginWithDetails(String email, String password) {
        User user = repo.findByEmail(email);

        if (user != null && encoder.matches(password, user.getPassword())) {
            String token = jwtUtil.generateToken(email, user.getRole());

            // Build user response (without password)
            user.setPassword(null);

            Map<String, Object> response = new HashMap<>();
            response.put("token", token);
            response.put("user", user);

            // If business partner, include verification status
            if ("BUSINESS_PARTNER".equals(user.getRole()) && user.getBusinessProfileId() != null) {
                Optional<BusinessProfile> profileOpt = businessProfileRepo.findById(user.getBusinessProfileId());
                if (profileOpt.isPresent()) {
                    BusinessProfile profile = profileOpt.get();
                    response.put("verificationStatus", profile.getVerificationStatus());
                    response.put("businessProfileId", profile.getId());
                    response.put("businessType", profile.getBusinessType());
                }
            } else if ("BUSINESS_PARTNER".equals(user.getRole())) {
                // User is registered as business partner but hasn't created profile yet
                BusinessProfile profile = businessProfileRepo.findByUserId(user.getId());
                if (profile != null) {
                    response.put("verificationStatus", profile.getVerificationStatus());
                    response.put("businessProfileId", profile.getId());
                    response.put("businessType", profile.getBusinessType());
                } else {
                    response.put("verificationStatus", "NO_PROFILE");
                }
            }

            // Ensure gamification profile & check streak
            try {
                gamificationService.claimDailyStreak(user.getId());
                Map<String, Object> gamSummary = gamificationService.getUserGamificationProfile(user.getId());
                response.put("gamification", gamSummary);
            } catch (Exception e) {
                System.err.println("Error evaluating gamification on login: " + e.getMessage());
            }

            return response;
        }

        throw new RuntimeException("Invalid credentials");
    }

    // ✅ Login (legacy — kept for backward compatibility, now delegates to loginWithDetails)
    public String login(String email, String password) {
        User user = repo.findByEmail(email);

        if (user != null && encoder.matches(password, user.getPassword())) {
            return jwtUtil.generateToken(email, user.getRole());
        }

        throw new RuntimeException("Invalid credentials");
    }

    // ✅ Get user by ID
    public User getUser(String id) {
        Optional<User> user = repo.findById(id);
        return user.orElseThrow(() -> new RuntimeException("User not found"));
    }

    // ✅ Update user
    public User updateUser(String id, User updatedUser) {
        User user = getUser(id);
        user.setName(updatedUser.getName());
        user.setEmail(updatedUser.getEmail());
        if (updatedUser.getPhone() != null) {
            user.setPhone(updatedUser.getPhone());
        }
        return repo.save(user);
    }
}