package com.tripwiser.user_service.entity;

import org.springframework.data.annotation.Id;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.index.Indexed;

import java.util.Date;
import java.util.List;

/**
 * MongoDB document representing a business partner's profile and registration details.
 * Contains all information submitted during business registration, including
 * documents, verification status, and business-specific metadata.
 */
@Document(collection = "business_profiles")
public class BusinessProfile {

    @Id
    private String id;

    /** Reference to the User who owns this business profile */
    @Indexed(unique = true)
    private String userId;

    /** Type of business (HOTEL, RESTAURANT, etc.) */
    private String businessType;

    // === Core Business Info ===
    private String businessName;
    private String ownerName;

    @Indexed(unique = true)
    private String email;

    private String phone;

    // === Address ===
    private String businessAddress;
    private String city;
    private String state;
    private String pincode;

    // === Business Details ===
    private String businessDescription;
    private String gstNumber;               // optional
    private String businessRegistrationNumber;
    private String licenseNumber;           // optional, if applicable

    // === Online Presence ===
    private String googleMapsLocation;
    private String website;                 // optional

    // === Media (stored as file paths/URLs) ===
    private String businessLogoUrl;
    private String coverImageUrl;
    private String identityProofUrl;
    private List<String> businessDocumentUrls;

    // === Operations ===
    private String openingTime;
    private String closingTime;
    private List<String> categories;
    private String priceRange;

    // === Verification ===
    private String verificationStatus = VerificationStatus.PENDING.name();
    private String rejectionReason;

    // === Timestamps ===
    @CreatedDate
    private Date createdAt;

    @LastModifiedDate
    private Date updatedAt;

    // ========== Getters & Setters ==========

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getUserId() { return userId; }
    public void setUserId(String userId) { this.userId = userId; }

    public String getBusinessType() { return businessType; }
    public void setBusinessType(String businessType) { this.businessType = businessType; }

    public String getBusinessName() { return businessName; }
    public void setBusinessName(String businessName) { this.businessName = businessName; }

    public String getOwnerName() { return ownerName; }
    public void setOwnerName(String ownerName) { this.ownerName = ownerName; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }

    public String getBusinessAddress() { return businessAddress; }
    public void setBusinessAddress(String businessAddress) { this.businessAddress = businessAddress; }

    public String getCity() { return city; }
    public void setCity(String city) { this.city = city; }

    public String getState() { return state; }
    public void setState(String state) { this.state = state; }

    public String getPincode() { return pincode; }
    public void setPincode(String pincode) { this.pincode = pincode; }

    public String getBusinessDescription() { return businessDescription; }
    public void setBusinessDescription(String businessDescription) { this.businessDescription = businessDescription; }

    public String getGstNumber() { return gstNumber; }
    public void setGstNumber(String gstNumber) { this.gstNumber = gstNumber; }

    public String getBusinessRegistrationNumber() { return businessRegistrationNumber; }
    public void setBusinessRegistrationNumber(String businessRegistrationNumber) { this.businessRegistrationNumber = businessRegistrationNumber; }

    public String getLicenseNumber() { return licenseNumber; }
    public void setLicenseNumber(String licenseNumber) { this.licenseNumber = licenseNumber; }

    public String getGoogleMapsLocation() { return googleMapsLocation; }
    public void setGoogleMapsLocation(String googleMapsLocation) { this.googleMapsLocation = googleMapsLocation; }

    public String getWebsite() { return website; }
    public void setWebsite(String website) { this.website = website; }

    public String getBusinessLogoUrl() { return businessLogoUrl; }
    public void setBusinessLogoUrl(String businessLogoUrl) { this.businessLogoUrl = businessLogoUrl; }

    public String getCoverImageUrl() { return coverImageUrl; }
    public void setCoverImageUrl(String coverImageUrl) { this.coverImageUrl = coverImageUrl; }

    public String getIdentityProofUrl() { return identityProofUrl; }
    public void setIdentityProofUrl(String identityProofUrl) { this.identityProofUrl = identityProofUrl; }

    public List<String> getBusinessDocumentUrls() { return businessDocumentUrls; }
    public void setBusinessDocumentUrls(List<String> businessDocumentUrls) { this.businessDocumentUrls = businessDocumentUrls; }

    public String getOpeningTime() { return openingTime; }
    public void setOpeningTime(String openingTime) { this.openingTime = openingTime; }

    public String getClosingTime() { return closingTime; }
    public void setClosingTime(String closingTime) { this.closingTime = closingTime; }

    public List<String> getCategories() { return categories; }
    public void setCategories(List<String> categories) { this.categories = categories; }

    public String getPriceRange() { return priceRange; }
    public void setPriceRange(String priceRange) { this.priceRange = priceRange; }

    public String getVerificationStatus() { return verificationStatus; }
    public void setVerificationStatus(String verificationStatus) { this.verificationStatus = verificationStatus; }

    public String getRejectionReason() { return rejectionReason; }
    public void setRejectionReason(String rejectionReason) { this.rejectionReason = rejectionReason; }

    public Date getCreatedAt() { return createdAt; }
    public void setCreatedAt(Date createdAt) { this.createdAt = createdAt; }

    public Date getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(Date updatedAt) { this.updatedAt = updatedAt; }
}
