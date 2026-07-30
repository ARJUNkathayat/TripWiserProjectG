package com.tripwiser.recommendation_service.repository;

import org.springframework.data.mongodb.repository.MongoRepository;
import com.tripwiser.recommendation_service.entity.Restaurant;

import java.util.List;

public interface RestaurantRepository extends MongoRepository<Restaurant, String> {

    List<Restaurant> findByCityIgnoreCase(String city);

    List<Restaurant> findByCuisineIgnoreCase(String cuisine);

    List<Restaurant> findByCityIgnoreCaseAndCuisineIgnoreCase(String city, String cuisine);

    List<Restaurant> findByIsVeg(boolean isVeg);

    List<Restaurant> findByCityIgnoreCaseAndIsVeg(String city, boolean isVeg);
}
