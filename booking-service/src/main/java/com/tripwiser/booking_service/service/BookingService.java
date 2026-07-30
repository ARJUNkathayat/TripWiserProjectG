package com.tripwiser.booking_service.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.tripwiser.booking_service.entity.Booking;
import com.tripwiser.booking_service.repository.BookingRepository;
import com.tripwiser.booking_service.dto.DashboardResponse;

import java.util.List;

@Service
public class BookingService {

    @Autowired
    private BookingRepository repo;

    // ✅ Create Booking (default = PENDING)
    public Booking create(Booking booking) {
        booking.setStatus("PENDING");
        return repo.save(booking);
    }

    // ✅ Update Booking Status
    public Booking updateStatus(String id, String status) {

        Booking booking = repo.findById(id)
                .orElseThrow(() -> new RuntimeException("Booking not found"));

        booking.setStatus(status);

        return repo.save(booking);
    }

    // ✅ Confirm after payment
    public Booking confirmAfterPayment(String id) {

        Booking booking = repo.findById(id)
                .orElseThrow(() -> new RuntimeException("Booking not found"));

        booking.setStatus("CONFIRMED");

        return repo.save(booking);
    }

    // ✅ Get user bookings
    public List<Booking> getUserBookings(String userId) {
        return repo.findByUserId(userId);
    }

    // ✅ Get travel history
    public List<Booking> getHistory(String userId) {
        return repo.findByUserId(userId);
    }

    // ✅ Dashboard API
    public DashboardResponse getDashboard(String userId) {

        List<Booking> bookings = repo.findByUserId(userId);

        int totalTrips = bookings.size();

        String lastTrip = "No Trips";

        if (!bookings.isEmpty()) {
            lastTrip = bookings.get(bookings.size() - 1).getDestination();
        }

        return new DashboardResponse(totalTrips, lastTrip);
    }
}