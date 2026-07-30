package com.tripwiser.user_service.entity;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "travel_stamps")
public class TravelStamp {

    @Id
    private String id;
    private String name;
    private String city;
    private String country;
    private String category; // beach, mountain, heritage, food, luxury
    private String iconSymbol;
    private String description;
    private String stampColor; // navy, emerald, amber, ruby

    public TravelStamp() {}

    public TravelStamp(String id, String name, String city, String country, String category, String iconSymbol, String description, String stampColor) {
        this.id = id;
        this.name = name;
        this.city = city;
        this.country = country;
        this.category = category;
        this.iconSymbol = iconSymbol;
        this.description = description;
        this.stampColor = stampColor;
    }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getCity() { return city; }
    public void setCity(String city) { this.city = city; }

    public String getCountry() { return country; }
    public void setCountry(String country) { this.country = country; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public String getIconSymbol() { return iconSymbol; }
    public void setIconSymbol(String iconSymbol) { this.iconSymbol = iconSymbol; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getStampColor() { return stampColor; }
    public void setStampColor(String stampColor) { this.stampColor = stampColor; }
}
