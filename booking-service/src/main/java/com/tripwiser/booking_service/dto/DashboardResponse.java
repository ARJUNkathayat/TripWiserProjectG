package com.tripwiser.booking_service.dto;

public class DashboardResponse {

    private int totalTrips;
    private String lastTrip;

    public DashboardResponse(int totalTrips, String lastTrip) {
        this.totalTrips = totalTrips;
        this.lastTrip = lastTrip;
    }

    public int getTotalTrips() {
        return totalTrips;
    }

    public void setTotalTrips(int totalTrips) {
        this.totalTrips = totalTrips;
    }

    public String getLastTrip() {
        return lastTrip;
    }

    public void setLastTrip(String lastTrip) {
        this.lastTrip = lastTrip;
    }
}