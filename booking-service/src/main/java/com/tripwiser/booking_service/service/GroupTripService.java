package com.tripwiser.booking_service.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.tripwiser.booking_service.entity.GroupTrip;
import com.tripwiser.booking_service.repository.GroupTripRepository;

import java.util.*;

@Service
public class GroupTripService {

    @Autowired
    private GroupTripRepository repo;

    public GroupTrip createTrip(GroupTrip trip) {
        if (trip.getInviteCode() == null || trip.getInviteCode().isEmpty()) {
            trip.setInviteCode(UUID.randomUUID().toString().substring(0, 8).toUpperCase());
        }
        if (trip.getMembers() == null) {
            trip.setMembers(new ArrayList<>());
        }
        if (trip.getOrganizerId() != null && !trip.getMembers().contains(trip.getOrganizerId())) {
            trip.getMembers().add(trip.getOrganizerId());
        }
        return repo.save(trip);
    }

    public List<GroupTrip> getUserTrips(String userId) {
        return repo.findByMembersContaining(userId);
    }

    public GroupTrip getTripById(String id) {
        return repo.findById(id).orElse(null);
    }

    public GroupTrip joinByInviteCode(String userId, String inviteCode) {
        GroupTrip trip = repo.findByInviteCode(inviteCode)
                .orElseThrow(() -> new RuntimeException("Invalid invite code"));
        if (!trip.getMembers().contains(userId)) {
            trip.getMembers().add(userId);
            return repo.save(trip);
        }
        return trip;
    }

    public GroupTrip addActivity(String tripId, GroupTrip.ProposedActivity activity) {
        GroupTrip trip = repo.findById(tripId)
                .orElseThrow(() -> new RuntimeException("Trip not found"));
        activity.setId(UUID.randomUUID().toString());
        trip.getActivities().add(activity);
        return repo.save(trip);
    }

    public GroupTrip voteActivity(String tripId, String activityId, String userId, boolean isUpvote) {
        GroupTrip trip = repo.findById(tripId)
                .orElseThrow(() -> new RuntimeException("Trip not found"));

        for (GroupTrip.ProposedActivity act : trip.getActivities()) {
            if (act.getId().equals(activityId)) {
                if (isUpvote) {
                    if (!act.getUpvotedUsers().contains(userId)) {
                        act.getUpvotedUsers().add(userId);
                        act.setUpvotes(act.getUpvotedUsers().size());
                    }
                    if (act.getDownvotedUsers().contains(userId)) {
                        act.getDownvotedUsers().remove(userId);
                        act.setDownvotes(act.getDownvotedUsers().size());
                    }
                } else {
                    if (!act.getDownvotedUsers().contains(userId)) {
                        act.getDownvotedUsers().add(userId);
                        act.setDownvotes(act.getDownvotedUsers().size());
                    }
                    if (act.getUpvotedUsers().contains(userId)) {
                        act.getUpvotedUsers().remove(userId);
                        act.setUpvotes(act.getUpvotedUsers().size());
                    }
                }
                break;
            }
        }
        return repo.save(trip);
    }

    public GroupTrip addExpense(String tripId, GroupTrip.GroupExpense expense) {
        GroupTrip trip = repo.findById(tripId)
                .orElseThrow(() -> new RuntimeException("Trip not found"));
        expense.setId(UUID.randomUUID().toString());
        trip.getExpenses().add(expense);
        return repo.save(trip);
    }
}
