package com.tripwiser.user_service.repository;

import org.springframework.data.mongodb.repository.MongoRepository;
import com.tripwiser.user_service.entity.XpRewardRule;

import java.util.Optional;

public interface XpRewardRuleRepository extends MongoRepository<XpRewardRule, String> {
    Optional<XpRewardRule> findByActionType(String actionType);
    boolean existsByActionType(String actionType);
}
