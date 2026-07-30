package com.tripwiser.user_service.repository;

import org.springframework.data.mongodb.repository.MongoRepository;
import com.tripwiser.user_service.entity.RewardCoupon;

import java.util.List;

public interface RewardCouponRepository extends MongoRepository<RewardCoupon, String> {
    List<RewardCoupon> findByActiveTrue();
}
