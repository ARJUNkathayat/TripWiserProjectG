package com.tripwiser.user_service.entity;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.ArrayList;
import java.util.List;

@Document(collection = "user_passports")
public class UserPassport {

    @Id
    private String id;
    private String userId;
    private String passportNumber;
    private String travelerRank; // Explorer, Globetrotter, Master Voyager
    private int totalMiles = 0;
    private int totalTrips = 0;
    private String issueDate;
    private List<String> unlockedStampIds = new ArrayList<>();

    public UserPassport() {}

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getUserId() { return userId; }
    public void setUserId(String userId) { this.userId = userId; }

    public String getPassportNumber() { return passportNumber; }
    public void setPassportNumber(String passportNumber) { this.passportNumber = passportNumber; }

    public String getTravelerRank() { return travelerRank; }
    public void setTravelerRank(String travelerRank) { this.travelerRank = travelerRank; }

    public int getTotalMiles() { return totalMiles; }
    public void setTotalMiles(int totalMiles) { this.totalMiles = totalMiles; }

    public int getTotalTrips() { return totalTrips; }
    public void setTotalTrips(int totalTrips) { this.totalTrips = totalTrips; }

    public String getIssueDate() { return issueDate; }
    public void setIssueDate(String issueDate) { this.issueDate = issueDate; }

    public List<String> getUnlockedStampIds() { return unlockedStampIds; }
    public void setUnlockedStampIds(List<String> unlockedStampIds) { this.unlockedStampIds = unlockedStampIds; }
}
