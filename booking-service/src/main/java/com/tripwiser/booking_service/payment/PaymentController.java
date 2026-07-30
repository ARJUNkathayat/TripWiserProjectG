package com.tripwiser.booking_service.payment;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.tripwiser.booking_service.service.BookingService;
import com.tripwiser.booking_service.entity.Booking;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/payment")
public class PaymentController {

    @Autowired
    private BookingService service;

    @PostMapping("/{bookingId}")
    public Map<String, Object> pay(@PathVariable String bookingId) {

        Map<String, Object> response = new HashMap<>();

        String paymentStatus = "SUCCESS"; // simulate

        if ("SUCCESS".equals(paymentStatus)) {

            Booking booking = service.confirmAfterPayment(bookingId);

            response.put("status", "SUCCESS");
            response.put("booking", booking);

        } else {
            response.put("status", "FAILED");
        }

        return response;
    }
}