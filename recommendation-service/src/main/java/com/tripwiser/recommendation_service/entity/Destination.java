package com.tripwiser.recommendation_service.entity;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.List;

@Document(collection = "destinations")
public class Destination {

    @Id
    private String id;

    private String name;
    private String location;
    private int budget;
    private String type;
    private String season;
    private String imageUrl;
    private String description;

    // New fields for admin panel
    private String city;
    private String state;
    private String country;
    private String bestTimeToVisit;
    private String entryFare;
    private List<String> highlights;
    private List<String> photos;
    private double rating;
    private int reviews;
    private String pricePerPerson;
    private double latitude;
    private double longitude;
    private String category; // heritage, nature, adventure, religious, etc.

    // Getters
    public String getId() { return id; }
    public String getName() { return name; }
    public String getLocation() { return location; }
    public int getBudget() { return budget; }
    public String getType() { return type; }
    public String getSeason() { return season; }
    public String getImageUrl() { return imageUrl; }
    public String getDescription() { return description; }
    public String getCity() { return city; }
    public String getState() { return state; }
    public String getCountry() { return country; }
    public String getBestTimeToVisit() { return bestTimeToVisit; }
    public String getEntryFare() { return entryFare; }
    public List<String> getHighlights() { return highlights; }
    public List<String> getPhotos() { return photos; }
    public double getRating() { return rating; }
    public int getReviews() { return reviews; }
    public String getPricePerPerson() { return pricePerPerson; }
    public double getLatitude() { return latitude; }
    public double getLongitude() { return longitude; }
    public String getCategory() { return category; }

    // Setters
    public void setId(String id) { this.id = id; }
    public void setName(String name) { this.name = name; }
    public void setLocation(String location) { this.location = location; }
    public void setBudget(int budget) { this.budget = budget; }
    public void setType(String type) { this.type = type; }
    public void setSeason(String season) { this.season = season; }
    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }
    public void setDescription(String description) { this.description = description; }
    public void setCity(String city) { this.city = city; }
    public void setState(String state) { this.state = state; }
    public void setCountry(String country) { this.country = country; }
    public void setBestTimeToVisit(String bestTimeToVisit) { this.bestTimeToVisit = bestTimeToVisit; }
    public void setEntryFare(String entryFare) { this.entryFare = entryFare; }
    public void setHighlights(List<String> highlights) { this.highlights = highlights; }
    public void setPhotos(List<String> photos) { this.photos = photos; }
    public void setRating(double rating) { this.rating = rating; }
    public void setReviews(int reviews) { this.reviews = reviews; }
    public void setPricePerPerson(String pricePerPerson) { this.pricePerPerson = pricePerPerson; }
    public void setLatitude(double latitude) { this.latitude = latitude; }
    public void setLongitude(double longitude) { this.longitude = longitude; }
    public void setCategory(String category) { this.category = category; }
}