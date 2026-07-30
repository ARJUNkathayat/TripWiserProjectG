package com.tripwiser.recommendation_service.config;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import com.tripwiser.recommendation_service.entity.Destination;
import com.tripwiser.recommendation_service.repository.DestinationRepository;

import java.util.Arrays;
import java.util.List;

@Component
public class DataSeeder implements CommandLineRunner {

    private final DestinationRepository repo;

    public DataSeeder(DestinationRepository repo) {
        this.repo = repo;
    }

    @Override
    public void run(String... args) {
        // Only seed if collection is empty
        if (repo.count() > 0) {
            System.out.println("✅ Destinations already seeded (" + repo.count() + " records). Skipping.");
            return;
        }

        System.out.println("🌱 Seeding destinations collection...");

        List<Destination> destinations = Arrays.asList(
            // 🏖️ Beach destinations
            createDestination("Goa", "Goa, India", 15000, "beach", "all",
                "Sun-kissed beaches, vibrant nightlife, and Portuguese heritage."),
            createDestination("Kerala", "Kerala, India", 25000, "beach", "winter",
                "Serene backwaters, lush greenery, and Ayurvedic retreats."),
            createDestination("Andaman", "Andaman & Nicobar, India", 35000, "beach", "winter",
                "Pristine white-sand beaches and world-class diving."),
            createDestination("Pondicherry", "Pondicherry, India", 12000, "beach", "winter",
                "French colonial charm meets pristine coastline."),
            createDestination("Maldives", "Maldives", 150000, "beach", "winter",
                "Luxury overwater villas and crystal-clear turquoise waters."),

            // 🏔️ Mountain destinations
            createDestination("Manali", "Himachal Pradesh, India", 10000, "mountain", "summer",
                "Snow-capped peaks, adventure sports, and scenic valleys."),
            createDestination("Shimla", "Himachal Pradesh, India", 8000, "mountain", "summer",
                "Colonial-era hill station with stunning Himalayan views."),
            createDestination("Darjeeling", "West Bengal, India", 12000, "mountain", "summer",
                "Famous tea gardens and spectacular sunrise over Kanchenjunga."),
            createDestination("Leh", "Ladakh, India", 30000, "mountain", "summer",
                "High-altitude desert with breathtaking monastery landscapes."),
            createDestination("Mussoorie", "Uttarakhand, India", 9000, "mountain", "summer",
                "Queen of the Hills with panoramic Himalayan views."),
            createDestination("Kashmir", "Jammu & Kashmir, India", 20000, "mountain", "all",
                "Paradise on Earth — Dal Lake, Mughal gardens, and snow-capped peaks."),
            createDestination("Swiss Alps", "Switzerland", 200000, "mountain", "winter",
                "World-class skiing, chocolate, and stunning Alpine scenery."),

            // 🏙️ City destinations
            createDestination("Delhi", "Delhi, India", 5000, "city", "winter",
                "Historic monuments, vibrant street food, and Mughal architecture."),
            createDestination("Mumbai", "Maharashtra, India", 8000, "city", "winter",
                "Bollywood capital, colonial architecture, and coastal charm."),
            createDestination("Bangalore", "Karnataka, India", 7000, "city", "all",
                "India's Silicon Valley with pleasant weather and craft breweries."),
            createDestination("Jaipur", "Rajasthan, India", 10000, "city", "winter",
                "The Pink City — majestic forts, palaces, and royal heritage."),
            createDestination("Kolkata", "West Bengal, India", 6000, "city", "winter",
                "Cultural capital of India with colonial charm and Bengali cuisine."),
            createDestination("Haridwar", "Uttarakhand, India", 5000, "city", "all",
                "Sacred city on the Ganges with evening Ganga Aarti."),
            createDestination("Paris", "France", 180000, "city", "summer",
                "City of Light — Eiffel Tower, Louvre, and world-class cuisine."),

            // 💎 Luxury destinations
            createDestination("Udaipur", "Rajasthan, India", 40000, "luxury", "winter",
                "City of Lakes with palatial heritage hotels and romantic sunsets."),
            createDestination("Rishikesh", "Uttarakhand, India", 8000, "mountain", "all",
                "Yoga capital of the world with white-water rafting adventures.")
        );

        repo.saveAll(destinations);
        System.out.println("✅ Seeded " + destinations.size() + " destinations successfully!");
    }

    private Destination createDestination(String name, String location, int budget,
                                          String type, String season, String description) {
        Destination d = new Destination();
        d.setName(name);
        d.setLocation(location);
        d.setBudget(budget);
        d.setType(type);
        d.setSeason(season);
        d.setDescription(description);
        return d;
    }
}
