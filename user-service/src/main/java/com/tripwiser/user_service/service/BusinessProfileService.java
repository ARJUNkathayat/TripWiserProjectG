package com.tripwiser.user_service.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.tripwiser.user_service.entity.BusinessProfile;
import com.tripwiser.user_service.entity.VerificationStatus;
import com.tripwiser.user_service.entity.User;
import com.tripwiser.user_service.repository.BusinessProfileRepository;
import com.tripwiser.user_service.repository.UserRepository;

import java.util.List;
import java.util.Optional;

/**
 * Service for managing business partner profiles and the admin verification workflow.
 * Handles registration, status transitions, and owner-scoped data access.
 */
@Service
public class BusinessProfileService {

    @Autowired
    private BusinessProfileRepository profileRepo;

    @Autowired
    private UserRepository userRepo;

    // ===== Business Registration =====

    /**
     * Create a new business profile for the given user.
     * Sets initial status to PENDING and links the profile to the user.
     */
    public BusinessProfile createProfile(BusinessProfile profile, String userId) {
        // Check if user already has a business profile
        BusinessProfile existing = profileRepo.findByUserId(userId);
        if (existing != null) {
            throw new RuntimeException("Business profile already exists for this user. Profile ID: " + existing.getId());
        }

        // Check for duplicate business email
        if (profileRepo.existsByEmail(profile.getEmail())) {
            throw new RuntimeException("A business with this email is already registered");
        }

        // Check for duplicate registration number
        if (profile.getBusinessRegistrationNumber() != null
                && !profile.getBusinessRegistrationNumber().isEmpty()
                && profileRepo.existsByBusinessRegistrationNumber(profile.getBusinessRegistrationNumber())) {
            throw new RuntimeException("A business with this registration number already exists");
        }

        profile.setUserId(userId);
        profile.setVerificationStatus(VerificationStatus.PENDING.name());
        profile.setRejectionReason(null);

        BusinessProfile saved = profileRepo.save(profile);

        // Link profile to user
        Optional<User> userOpt = userRepo.findById(userId);
        if (userOpt.isPresent()) {
            User user = userOpt.get();
            user.setBusinessProfileId(saved.getId());
            userRepo.save(user);
        }

        return saved;
    }

    // ===== Profile Lookups =====

    public BusinessProfile getProfileByUserId(String userId) {
        return profileRepo.findByUserId(userId);
    }

    public BusinessProfile getProfileById(String id) {
        return profileRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Business profile not found: " + id));
    }

    public List<BusinessProfile> getAllProfiles() {
        return profileRepo.findAll();
    }

    public List<BusinessProfile> getProfilesByStatus(String status) {
        return profileRepo.findByVerificationStatus(status);
    }

    public List<BusinessProfile> getPendingProfiles() {
        return profileRepo.findByVerificationStatus(VerificationStatus.PENDING.name());
    }

    // ===== Admin Verification =====

    /**
     * Approve a pending business profile.
     * Updates the user's role to BUSINESS_PARTNER if not already set.
     */
    public BusinessProfile approveProfile(String profileId) {
        BusinessProfile profile = getProfileById(profileId);

        if (!VerificationStatus.PENDING.name().equals(profile.getVerificationStatus())) {
            throw new RuntimeException("Can only approve profiles with PENDING status. Current: " + profile.getVerificationStatus());
        }

        profile.setVerificationStatus(VerificationStatus.APPROVED.name());
        profile.setRejectionReason(null);
        BusinessProfile saved = profileRepo.save(profile);

        // Ensure user role is set
        Optional<User> userOpt = userRepo.findById(profile.getUserId());
        if (userOpt.isPresent()) {
            User user = userOpt.get();
            user.setRole("BUSINESS_PARTNER");
            userRepo.save(user);
        }

        return saved;
    }

    /**
     * Reject a pending business profile with a reason.
     */
    public BusinessProfile rejectProfile(String profileId, String reason) {
        BusinessProfile profile = getProfileById(profileId);

        if (!VerificationStatus.PENDING.name().equals(profile.getVerificationStatus())) {
            throw new RuntimeException("Can only reject profiles with PENDING status. Current: " + profile.getVerificationStatus());
        }

        if (reason == null || reason.trim().isEmpty()) {
            throw new RuntimeException("Rejection reason is required");
        }

        profile.setVerificationStatus(VerificationStatus.REJECTED.name());
        profile.setRejectionReason(reason.trim());
        return profileRepo.save(profile);
    }

    /**
     * Update a business profile (owner only, not status fields).
     */
    public BusinessProfile updateProfile(String profileId, BusinessProfile updated, String userId) {
        BusinessProfile existing = getProfileById(profileId);

        if (!existing.getUserId().equals(userId)) {
            throw new RuntimeException("You can only update your own business profile");
        }

        // Update allowed fields (not verification status or userId)
        existing.setBusinessName(updated.getBusinessName());
        existing.setOwnerName(updated.getOwnerName());
        existing.setPhone(updated.getPhone());
        existing.setBusinessAddress(updated.getBusinessAddress());
        existing.setCity(updated.getCity());
        existing.setState(updated.getState());
        existing.setPincode(updated.getPincode());
        existing.setBusinessDescription(updated.getBusinessDescription());
        existing.setGstNumber(updated.getGstNumber());
        existing.setLicenseNumber(updated.getLicenseNumber());
        existing.setGoogleMapsLocation(updated.getGoogleMapsLocation());
        existing.setWebsite(updated.getWebsite());
        existing.setOpeningTime(updated.getOpeningTime());
        existing.setClosingTime(updated.getClosingTime());
        existing.setCategories(updated.getCategories());
        existing.setPriceRange(updated.getPriceRange());

        // Update media URLs if provided
        if (updated.getBusinessLogoUrl() != null) existing.setBusinessLogoUrl(updated.getBusinessLogoUrl());
        if (updated.getCoverImageUrl() != null) existing.setCoverImageUrl(updated.getCoverImageUrl());

        return profileRepo.save(existing);
    }
}
