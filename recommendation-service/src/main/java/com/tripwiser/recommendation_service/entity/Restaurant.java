package com.tripwiser.recommendation_service.entity;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.List;

@Document(collection = "restaurants")
public class Restaurant {

    @Id
    private String id;

    private String name;
    private String city;
    private String address;
    private String cuisine;
    private double rating;
    private int priceForTwo;
    private String imageUrl;
    private List<String> photos;
    private boolean isVeg;
    private String openingHours;
    private List<String> popularDishes;
    private String description;
    private int reviewCount;

    // Getters
    public String getId() { return id; }
    public String getName() { return name; }
    public String getCity() { return city; }
    public String getAddress() { return address; }
    public String getCuisine() { return cuisine; }
    public double getRating() { return rating; }
    public int getPriceForTwo() { return priceForTwo; }
    public String getImageUrl() { return imageUrl; }
    public List<String> getPhotos() { return photos; }
    public boolean getIsVeg() { return isVeg; }
    public String getOpeningHours() { return openingHours; }
    public List<String> getPopularDishes() { return popularDishes; }
    public String getDescription() { return description; }
    public int getReviewCount() { return reviewCount; }

    // Setters
    public void setId(String id) { this.id = id; }
    public void setName(String name) { this.name = name; }
    public void setCity(String city) { this.city = city; }
    public void setAddress(String address) { this.address = address; }
    public void setCuisine(String cuisine) { this.cuisine = cuisine; }
    public void setRating(double rating) { this.rating = rating; }
    public void setPriceForTwo(int priceForTwo) { this.priceForTwo = priceForTwo; }
    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }
    public void setPhotos(List<String> photos) { this.photos = photos; }
    public void setIsVeg(boolean isVeg) { this.isVeg = isVeg; }
    public void setOpeningHours(String openingHours) { this.openingHours = openingHours; }
    public void setPopularDishes(List<String> popularDishes) { this.popularDishes = popularDishes; }
    public void setDescription(String description) { this.description = description; }
    public void setReviewCount(int reviewCount) { this.reviewCount = reviewCount; }
}
