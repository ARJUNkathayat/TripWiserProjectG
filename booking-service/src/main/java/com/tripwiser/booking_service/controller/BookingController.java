package com.tripwiser.booking_service.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.tripwiser.booking_service.entity.Booking;
import com.tripwiser.booking_service.service.BookingService;
import com.tripwiser.booking_service.dto.DashboardResponse;

import java.util.List;

@RestController
@RequestMapping("/booking")
public class BookingController {

    @Autowired
    private BookingService service;

    // ✅ Create booking
    @PostMapping
    public Booking create(@RequestBody Booking booking) {
        return service.create(booking);
    }

    // 🔥 Update booking status
    @PutMapping("/status/{id}")
    public Booking updateStatus(@PathVariable String id,
                               @RequestParam String status) {
        return service.updateStatus(id, status);
    }

    // 🔥 Confirm booking after payment
    @PutMapping("/confirm/{id}")
    public Booking confirm(@PathVariable String id) {
        return service.confirmAfterPayment(id);
    }

    // ✅ Get user bookings
    @GetMapping("/user/{userId}")
    public List<Booking> getUserBookings(@PathVariable String userId) {
        return service.getUserBookings(userId);
    }

    // ✅ Get history
    @GetMapping("/history/{userId}")
    public List<Booking> getHistory(@PathVariable String userId) {
        return service.getHistory(userId);
    }

    // ✅ Dashboard API
    @GetMapping("/dashboard/{userId}")
    public DashboardResponse dashboard(@PathVariable String userId) {
        return service.getDashboard(userId);
    }
}