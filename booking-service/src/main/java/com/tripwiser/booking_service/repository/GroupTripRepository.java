package com.tripwiser.booking_service.repository;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;
import com.tripwiser.booking_service.entity.GroupTrip;

import java.util.List;
import java.util.Optional;

@Repository
public interface GroupTripRepository extends MongoRepository<GroupTrip, String> {
    List<GroupTrip> findByMembersContaining(String userId);
    Optional<GroupTrip> findByInviteCode(String inviteCode);
}
