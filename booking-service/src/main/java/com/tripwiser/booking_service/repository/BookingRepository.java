package com.tripwiser.booking_service.repository;

import org.springframework.data.mongodb.repository.MongoRepository;
import com.tripwiser.booking_service.entity.Booking;
import java.util.List;

public interface BookingRepository extends MongoRepository<Booking, String> {
    List<Booking> findByUserId(String userId);
}