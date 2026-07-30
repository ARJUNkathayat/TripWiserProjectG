package com.tripwiser.user_service.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import com.tripwiser.user_service.entity.BusinessProfile;
import com.tripwiser.user_service.entity.User;
import com.tripwiser.user_service.service.BusinessProfileService;
import com.tripwiser.user_service.service.FileStorageService;
import com.tripwiser.user_service.service.AuthService;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * REST controller for business partner registration, profile management,
 * and admin verification workflows.
 */
@RestController
public class BusinessProfileController {

    @Autowired
    private BusinessProfileService profileService;

    @Autowired
    private FileStorageService fileStorageService;

    @Autowired
    private AuthService authService;

    // =====================================================
    // BUSINESS PARTNER ENDPOINTS
    // =====================================================

    /**
     * Register a new business profile with file uploads.
     * Accepts multipart form data.
     */
    @PostMapping("/business/register")
    public BusinessProfile registerBusiness(
            @RequestParam("businessType") String businessType,
            @RequestParam("businessName") String businessName,
            @RequestParam("ownerName") String ownerName,
            @RequestParam("email") String email,
            @RequestParam("phone") String phone,
            @RequestParam("businessAddress") String businessAddress,
            @RequestParam("city") String city,
            @RequestParam("state") String state,
            @RequestParam("pincode") String pincode,
            @RequestParam("businessDescription") String businessDescription,
            @RequestParam(value = "gstNumber", required = false) String gstNumber,
            @RequestParam(value = "businessRegistrationNumber", required = false) String businessRegistrationNumber,
            @RequestParam(value = "licenseNumber", required = false) String licenseNumber,
            @RequestParam(value = "googleMapsLocation", required = false) String googleMapsLocation,
            @RequestParam(value = "website", required = false) String website,
            @RequestParam(value = "openingTime", required = false) String openingTime,
            @RequestParam(value = "closingTime", required = false) String closingTime,
            @RequestParam(value = "categories", required = false) String categories,
            @RequestParam(value = "priceRange", required = false) String priceRange,
            @RequestParam(value = "businessLogo", required = false) MultipartFile businessLogo,
            @RequestParam(value = "coverImage", required = false) MultipartFile coverImage,
            @RequestParam(value = "identityProof", required = false) MultipartFile identityProof,
            @RequestParam(value = "businessDocuments", required = false) MultipartFile[] businessDocuments
    ) {
        // Get authenticated user
        String userId = getCurrentUserId();

        BusinessProfile profile = new BusinessProfile();
        profile.setBusinessType(businessType);
        profile.setBusinessName(businessName);
        profile.setOwnerName(ownerName);
        profile.setEmail(email);
        profile.setPhone(phone);
        profile.setBusinessAddress(businessAddress);
        profile.setCity(city);
        profile.setState(state);
        profile.setPincode(pincode);
        profile.setBusinessDescription(businessDescription);
        profile.setGstNumber(gstNumber);
        profile.setBusinessRegistrationNumber(businessRegistrationNumber);
        profile.setLicenseNumber(licenseNumber);
        profile.setGoogleMapsLocation(googleMapsLocation);
        profile.setWebsite(website);
        profile.setOpeningTime(openingTime);
        profile.setClosingTime(closingTime);
        profile.setPriceRange(priceRange);

        // Parse categories (comma-separated)
        if (categories != null && !categories.isEmpty()) {
            List<String> catList = new ArrayList<>();
            for (String cat : categories.split(",")) {
                catList.add(cat.trim());
            }
            profile.setCategories(catList);
        }

        // Handle file uploads
        if (businessLogo != null && !businessLogo.isEmpty()) {
            String logoPath = fileStorageService.storeFile(businessLogo, "logos");
            profile.setBusinessLogoUrl(logoPath);
        }
        if (coverImage != null && !coverImage.isEmpty()) {
            String coverPath = fileStorageService.storeFile(coverImage, "covers");
            profile.setCoverImageUrl(coverPath);
        }
        if (identityProof != null && !identityProof.isEmpty()) {
            String idPath = fileStorageService.storeFile(identityProof, "identity");
            profile.setIdentityProofUrl(idPath);
        }
        if (businessDocuments != null && businessDocuments.length > 0) {
            List<String> docPaths = new ArrayList<>();
            for (MultipartFile doc : businessDocuments) {
                if (!doc.isEmpty()) {
                    docPaths.add(fileStorageService.storeFile(doc, "documents"));
                }
            }
            profile.setBusinessDocumentUrls(docPaths);
        }

        return profileService.createProfile(profile, userId);
    }

    /**
     * Get the current authenticated user's business profile.
     */
    @GetMapping("/business/profile/me")
    public BusinessProfile getMyProfile() {
        String userId = getCurrentUserId();
        BusinessProfile profile = profileService.getProfileByUserId(userId);
        if (profile == null) {
            throw new RuntimeException("No business profile found for this user");
        }
        return profile;
    }

    /**
     * Get verification status for the current user.
     */
    @GetMapping("/business/status/me")
    public Map<String, Object> getMyStatus() {
        String userId = getCurrentUserId();
        BusinessProfile profile = profileService.getProfileByUserId(userId);

        Map<String, Object> status = new HashMap<>();
        if (profile == null) {
            status.put("hasProfile", false);
            status.put("verificationStatus", "NO_PROFILE");
        } else {
            status.put("hasProfile", true);
            status.put("verificationStatus", profile.getVerificationStatus());
            status.put("rejectionReason", profile.getRejectionReason());
            status.put("businessName", profile.getBusinessName());
            status.put("businessType", profile.getBusinessType());
            status.put("profileId", profile.getId());
        }
        return status;
    }

    // =====================================================
    // ADMIN VERIFICATION ENDPOINTS
    // =====================================================

    /**
     * List all business profiles with optional status filter.
     */
    @GetMapping("/admin/business/all")
    public List<BusinessProfile> getAllBusinessProfiles(
            @RequestParam(value = "status", required = false) String status) {
        if (status != null && !status.isEmpty()) {
            return profileService.getProfilesByStatus(status);
        }
        return profileService.getAllProfiles();
    }

    /**
     * List all pending business applications.
     */
    @GetMapping("/admin/business/pending")
    public List<BusinessProfile> getPendingProfiles() {
        return profileService.getPendingProfiles();
    }

    /**
     * Get a specific business profile by ID (admin view).
     */
    @GetMapping("/admin/business/{id}")
    public BusinessProfile getBusinessProfile(@PathVariable String id) {
        return profileService.getProfileById(id);
    }

    /**
     * Approve a business application.
     */
    @PutMapping("/admin/business/{id}/approve")
    public BusinessProfile approveProfile(@PathVariable String id) {
        return profileService.approveProfile(id);
    }

    /**
     * Reject a business application with a reason.
     */
    @PutMapping("/admin/business/{id}/reject")
    public BusinessProfile rejectProfile(
            @PathVariable String id,
            @RequestBody Map<String, String> body) {
        String reason = body.get("reason");
        return profileService.rejectProfile(id, reason);
    }

    // =====================================================
    // HELPER METHODS
    // =====================================================

    /**
     * Extract the current authenticated user's ID from the security context.
     */
    private String getCurrentUserId() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth == null || auth.getPrincipal() == null) {
            throw new RuntimeException("Not authenticated");
        }
        String email = auth.getPrincipal().toString();
        User user = authService.findByEmail(email);
        if (user == null) {
            throw new RuntimeException("User not found: " + email);
        }
        return user.getId();
    }
}
