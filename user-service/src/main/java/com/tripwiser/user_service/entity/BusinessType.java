package com.tripwiser.user_service.entity;

/**
 * Enum representing the types of businesses that can register on Tripwiser.
 * Designed to be extensible — add new types as needed without breaking existing data.
 */
public enum BusinessType {
    HOTEL,
    RESTAURANT,
    TRAVEL_AGENCY,
    TOUR_GUIDE,
    CAR_RENTAL,
    RESORT,
    HOMESTAY,
    OTHER
}
