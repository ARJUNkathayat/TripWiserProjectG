package com.tripwiser.booking_service.entity;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.ArrayList;
import java.util.List;

@Document(collection = "group_trips")
public class GroupTrip {

    @Id
    private String id;
    private String title;
    private String destination;
    private String startDate;
    private String endDate;
    private String organizerId;
    private String organizerName;
    private String inviteCode;
    private List<String> members = new ArrayList<>();
    private List<ProposedActivity> activities = new ArrayList<>();
    private List<GroupExpense> expenses = new ArrayList<>();

    public GroupTrip() {}

    public static class ProposedActivity {
        private String id;
        private String title;
        private String category; // sightseeing, food, adventure, hotel
        private String proposedBy;
        private int upvotes = 0;
        private int downvotes = 0;
        private List<String> upvotedUsers = new ArrayList<>();
        private List<String> downvotedUsers = new ArrayList<>();

        public ProposedActivity() {}

        public String getId() { return id; }
        public void setId(String id) { this.id = id; }

        public String getTitle() { return title; }
        public void setTitle(String title) { this.title = title; }

        public String getCategory() { return category; }
        public void setCategory(String category) { this.category = category; }

        public String getProposedBy() { return proposedBy; }
        public void setProposedBy(String proposedBy) { this.proposedBy = proposedBy; }

        public int getUpvotes() { return upvotes; }
        public void setUpvotes(int upvotes) { this.upvotes = upvotes; }

        public int getDownvotes() { return downvotes; }
        public void setDownvotes(int downvotes) { this.downvotes = downvotes; }

        public List<String> getUpvotedUsers() { return upvotedUsers; }
        public void setUpvotedUsers(List<String> upvotedUsers) { this.upvotedUsers = upvotedUsers; }

        public List<String> getDownvotedUsers() { return downvotedUsers; }
        public void setDownvotedUsers(List<String> downvotedUsers) { this.downvotedUsers = downvotedUsers; }
    }

    public static class GroupExpense {
        private String id;
        private String description;
        private double amount;
        private String paidBy;
        private String paidByName;
        private String date;

        public GroupExpense() {}

        public String getId() { return id; }
        public void setId(String id) { this.id = id; }

        public String getDescription() { return description; }
        public void setDescription(String description) { this.description = description; }

        public double getAmount() { return amount; }
        public void setAmount(double amount) { this.amount = amount; }

        public String getPaidBy() { return paidBy; }
        public void setPaidBy(String paidBy) { this.paidBy = paidBy; }

        public String getPaidByName() { return paidByName; }
        public void setPaidByName(String paidByName) { this.paidByName = paidByName; }

        public String getDate() { return date; }
        public void setDate(String date) { this.date = date; }
    }

    // Getters and Setters
    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getDestination() { return destination; }
    public void setDestination(String destination) { this.destination = destination; }

    public String getStartDate() { return startDate; }
    public void setStartDate(String startDate) { this.startDate = startDate; }

    public String getEndDate() { return endDate; }
    public void setEndDate(String endDate) { this.endDate = endDate; }

    public String getOrganizerId() { return organizerId; }
    public void setOrganizerId(String organizerId) { this.organizerId = organizerId; }

    public String getOrganizerName() { return organizerName; }
    public void setOrganizerName(String organizerName) { this.organizerName = organizerName; }

    public String getInviteCode() { return inviteCode; }
    public void setInviteCode(String inviteCode) { this.inviteCode = inviteCode; }

    public List<String> getMembers() { return members; }
    public void setMembers(List<String> members) { this.members = members; }

    public List<ProposedActivity> getActivities() { return activities; }
    public void setActivities(List<ProposedActivity> activities) { this.activities = activities; }

    public List<GroupExpense> getExpenses() { return expenses; }
    public void setExpenses(List<GroupExpense> expenses) { this.expenses = expenses; }
}
