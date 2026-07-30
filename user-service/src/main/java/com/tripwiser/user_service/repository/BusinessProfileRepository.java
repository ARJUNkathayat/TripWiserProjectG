package com.tripwiser.user_service.repository;

import org.springframework.data.mongodb.repository.MongoRepository;
import com.tripwiser.user_service.entity.BusinessProfile;

import java.util.List;

/**
 * Repository for BusinessProfile documents.
 * Provides queries for verification workflows and profile lookups.
 */
public interface BusinessProfileRepository extends MongoRepository<BusinessProfile, String> {

    BusinessProfile findByUserId(String userId);

    List<BusinessProfile> findByVerificationStatus(String verificationStatus);

    List<BusinessProfile> findByBusinessType(String businessType);

    boolean existsByEmail(String email);

    boolean existsByEmailAndIdNot(String email, String id);

    boolean existsByBusinessRegistrationNumber(String businessRegistrationNumber);
}
