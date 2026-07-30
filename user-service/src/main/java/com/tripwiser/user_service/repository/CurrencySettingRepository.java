package com.tripwiser.user_service.repository;

import org.springframework.data.mongodb.repository.MongoRepository;
import com.tripwiser.user_service.entity.CurrencySetting;

import java.util.Optional;

public interface CurrencySettingRepository extends MongoRepository<CurrencySetting, String> {
    Optional<CurrencySetting> findByUserId(String userId);
}
