package com.tripwiser.user_service.repository;

import org.springframework.data.mongodb.repository.MongoRepository;
import com.tripwiser.user_service.entity.UserCoupon;

import java.util.List;

public interface UserCouponRepository extends MongoRepository<UserCoupon, String> {
    List<UserCoupon> findByUserIdOrderByRedeemedAtDesc(String userId);
}
