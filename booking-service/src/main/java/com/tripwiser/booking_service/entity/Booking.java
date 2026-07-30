package com.tripwiser.booking_service.entity;

import org.springframework.data.annotation.Id;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.Date;

@Document(collection = "bookings")
public class Booking {

    @Id
    private String id;

    private String userId;
    private String bookingType; // "flight" or "hotel"
    private Integer duration;   // Stays duration (days)
    private String origin;
    private String destination;
    private String transportType;
    private String status;
    private String travelDate;
    private Double amount;
    private Integer travelers;

    // Currency fields
    private Double originalPrice;
    private Double convertedPrice;
    private String currencyUsed = "INR";
    private Double exchangeRate = 1.0;

    @CreatedDate
    private Date createdAt;

    @LastModifiedDate
    private Date updatedAt;

    // getters setters
    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public Double getOriginalPrice() { return originalPrice; }
    public void setOriginalPrice(Double originalPrice) { this.originalPrice = originalPrice; }

    public Double getConvertedPrice() { return convertedPrice; }
    public void setConvertedPrice(Double convertedPrice) { this.convertedPrice = convertedPrice; }

    public String getCurrencyUsed() { return currencyUsed; }
    public void setCurrencyUsed(String currencyUsed) { this.currencyUsed = currencyUsed; }

    public Double getExchangeRate() { return exchangeRate; }
    public void setExchangeRate(Double exchangeRate) { this.exchangeRate = exchangeRate; }

    public String getUserId() { return userId; }
    public void setUserId(String userId) { this.userId = userId; }

    public String getBookingType() { return bookingType; }
    public void setBookingType(String bookingType) { this.bookingType = bookingType; }

    public Integer getDuration() { return duration; }
    public void setDuration(Integer duration) { this.duration = duration; }

    public String getOrigin() { return origin; }
    public void setOrigin(String origin) { this.origin = origin; }

    public String getDestination() { return destination; }
    public void setDestination(String destination) { this.destination = destination; }

    public String getTransportType() { return transportType; }
    public void setTransportType(String transportType) { this.transportType = transportType; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public String getTravelDate() { return travelDate; }
    public void setTravelDate(String travelDate) { this.travelDate = travelDate; }

    public Double getAmount() { return amount; }
    public void setAmount(Double amount) { this.amount = amount; }

    public Integer getTravelers() { return travelers; }
    public void setTravelers(Integer travelers) { this.travelers = travelers; }

    public Date getCreatedAt() { return createdAt; }
    public void setCreatedAt(Date createdAt) { this.createdAt = createdAt; }

    public Date getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(Date updatedAt) { this.updatedAt = updatedAt; }
}