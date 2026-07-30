package com.tripwiser.booking_service.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import com.tripwiser.booking_service.entity.GroupTrip;
import com.tripwiser.booking_service.service.GroupTripService;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/group-trips")
public class GroupTripController {

    @Autowired
    private GroupTripService service;

    @PostMapping
    public GroupTrip create(@RequestBody GroupTrip trip) {
        return service.createTrip(trip);
    }

    @GetMapping("/user/{userId}")
    public List<GroupTrip> getUserTrips(@PathVariable String userId) {
        return service.getUserTrips(userId);
    }

    @GetMapping("/{id}")
    public GroupTrip getTripById(@PathVariable String id) {
        return service.getTripById(id);
    }

    @PostMapping("/join")
    public GroupTrip joinTrip(@RequestBody Map<String, String> body) {
        String userId = body.get("userId");
        String inviteCode = body.get("inviteCode");
        return service.joinByInviteCode(userId, inviteCode);
    }

    @PostMapping("/{tripId}/activity")
    public GroupTrip addActivity(@PathVariable String tripId, @RequestBody GroupTrip.ProposedActivity activity) {
        return service.addActivity(tripId, activity);
    }

    @PostMapping("/{tripId}/activity/{activityId}/vote")
    public GroupTrip voteActivity(@PathVariable String tripId, 
                                  @PathVariable String activityId, 
                                  @RequestBody Map<String, Object> body) {
        String userId = (String) body.get("userId");
        boolean isUpvote = Boolean.TRUE.equals(body.get("isUpvote"));
        return service.voteActivity(tripId, activityId, userId, isUpvote);
    }

    @PostMapping("/{tripId}/expense")
    public GroupTrip addExpense(@PathVariable String tripId, @RequestBody GroupTrip.GroupExpense expense) {
        return service.addExpense(tripId, expense);
    }
}
