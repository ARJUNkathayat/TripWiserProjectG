package com.tripwiser.recommendation_service.config;

import org.springframework.boot.CommandLineRunner;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;

import com.tripwiser.recommendation_service.entity.Restaurant;
import com.tripwiser.recommendation_service.repository.RestaurantRepository;

import java.util.Arrays;
import java.util.List;

@Component
@Order(2)
public class RestaurantSeeder implements CommandLineRunner {

    private final RestaurantRepository repo;

    public RestaurantSeeder(RestaurantRepository repo) {
        this.repo = repo;
    }

    @Override
    public void run(String... args) {
        if (repo.count() > 0) {
            System.out.println("✅ Restaurants already seeded (" + repo.count() + " records). Skipping.");
            return;
        }

        System.out.println("🍽️ Seeding restaurants collection...");

        List<Restaurant> restaurants = Arrays.asList(
            // Delhi
            createRestaurant("Karim's", "Delhi", "Jama Masjid, Old Delhi",
                "Mughlai", 4.5, 800, false, "11:00 AM - 11:00 PM",
                Arrays.asList("Mutton Burra", "Chicken Jahangiri", "Seekh Kebab", "Biryani"),
                "Legendary Mughlai restaurant near Jama Masjid, serving royal recipes since 1913.",
                "https://images.unsplash.com/photo-1585937421612-70a008356fbe?q=80&w=800&auto=format&fit=crop",
                Arrays.asList("https://images.unsplash.com/photo-1585937421612-70a008356fbe?q=80&w=800"), 4200),
            createRestaurant("Indian Accent", "Delhi", "The Lodhi, Lodhi Road",
                "Modern Indian", 4.8, 6000, false, "12:00 PM - 2:30 PM, 7:00 PM - 10:30 PM",
                Arrays.asList("Blue Cheese Naan", "Pork Ribs Vindaloo", "Daulat Ki Chaat"),
                "Award-winning fine dining redefining Indian cuisine with global techniques.",
                "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=800&auto=format&fit=crop",
                Arrays.asList("https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=800"), 3800),
            createRestaurant("Paranthe Wali Gali", "Delhi", "Chandni Chowk, Old Delhi",
                "North Indian", 4.3, 300, true, "9:00 AM - 10:00 PM",
                Arrays.asList("Aloo Paratha", "Paneer Paratha", "Rabri", "Lassi"),
                "Iconic lane of paratha shops in Chandni Chowk, a street food paradise since 1870s.",
                "https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?q=80&w=800&auto=format&fit=crop",
                Arrays.asList("https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?q=80&w=800"), 5100),
            createRestaurant("Bukhara", "Delhi", "ITC Maurya, Diplomatic Enclave",
                "North Indian", 4.7, 8000, false, "12:30 PM - 2:45 PM, 7:00 PM - 11:45 PM",
                Arrays.asList("Dal Bukhara", "Tandoori Lobster", "Sikandari Raan"),
                "World-renowned restaurant famous for its iconic Dal Bukhara and rustic Northwest Frontier cuisine.",
                "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=800&auto=format&fit=crop",
                Arrays.asList("https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=800"), 2900),
            createRestaurant("Saravana Bhavan", "Delhi", "Connaught Place",
                "South Indian", 4.4, 500, true, "8:00 AM - 11:00 PM",
                Arrays.asList("Masala Dosa", "Idli Sambar", "Rava Kesari", "Filter Coffee"),
                "Famous South Indian chain known for authentic dosas and filter coffee.",
                "https://images.unsplash.com/photo-1630383249896-424e482df921?q=80&w=800&auto=format&fit=crop",
                Arrays.asList("https://images.unsplash.com/photo-1630383249896-424e482df921?q=80&w=800"), 6200),

            // Mumbai
            createRestaurant("Leopold Cafe", "Mumbai", "Colaba Causeway",
                "Continental", 4.2, 1200, false, "7:30 AM - 12:30 AM",
                Arrays.asList("Chicken Sizzler", "Beer Battered Fish", "Prawn Koliwada"),
                "Iconic cafe in Colaba since 1871, featured in the novel Shantaram.",
                "https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=800&auto=format&fit=crop",
                Arrays.asList("https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=800"), 7800),
            createRestaurant("Trishna", "Mumbai", "Kala Ghoda, Fort",
                "Seafood", 4.6, 3000, false, "12:00 PM - 3:30 PM, 6:30 PM - 12:00 AM",
                Arrays.asList("Butter Garlic Crab", "Koliwada Prawns", "Bombil Fry"),
                "Legendary seafood restaurant in Mumbai's Kala Ghoda district.",
                "https://images.unsplash.com/photo-1579027989536-b7b1f875659b?q=80&w=800&auto=format&fit=crop",
                Arrays.asList("https://images.unsplash.com/photo-1579027989536-b7b1f875659b?q=80&w=800"), 4500),
            createRestaurant("Bademiya", "Mumbai", "Tulloch Road, Behind Taj Mahal Hotel",
                "Mughlai", 4.3, 600, false, "7:00 PM - 4:00 AM",
                Arrays.asList("Chicken Tikka Roll", "Seekh Kebab", "Baida Roti"),
                "Legendary late-night kebab stall near the Taj Hotel, a Mumbai institution.",
                "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?q=80&w=800&auto=format&fit=crop",
                Arrays.asList("https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?q=80&w=800"), 8900),
            createRestaurant("Bastian", "Mumbai", "Bandra West",
                "Seafood", 4.5, 4000, false, "12:00 PM - 1:00 AM",
                Arrays.asList("Crab Meat Pizza", "Truffle Fries", "Prawn Tempura"),
                "Trendy celebrity hotspot known for innovative seafood dishes and cocktails.",
                "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=800&auto=format&fit=crop",
                Arrays.asList("https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=800"), 3200),

            // Goa
            createRestaurant("Gunpowder", "Goa", "Assagao, North Goa",
                "South Indian", 4.6, 1500, false, "12:30 PM - 3:30 PM, 7:30 PM - 10:30 PM",
                Arrays.asList("Malabar Prawn Curry", "Pandi Curry", "Appam"),
                "Charming bungalow restaurant serving authentic South Indian and Kerala cuisine.",
                "https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=800&auto=format&fit=crop",
                Arrays.asList("https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=800"), 2800),
            createRestaurant("Fisherman's Wharf", "Goa", "Cavelossim, South Goa",
                "Goan", 4.4, 1800, false, "11:00 AM - 11:30 PM",
                Arrays.asList("Goan Fish Curry Rice", "Prawn Balchao", "Bebinca"),
                "Riverside restaurant with stunning views and authentic Goan seafood.",
                "https://images.unsplash.com/photo-1555992336-03a23c85fb9f?q=80&w=800&auto=format&fit=crop",
                Arrays.asList("https://images.unsplash.com/photo-1555992336-03a23c85fb9f?q=80&w=800"), 4100),
            createRestaurant("Thalassa", "Goa", "Siolim, Bardez",
                "Greek", 4.5, 2500, false, "12:30 PM - 11:00 PM",
                Arrays.asList("Greek Salad", "Grilled Calamari", "Moussaka"),
                "Hilltop Greek restaurant with panoramic sunset views over the Chapora river.",
                "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?q=80&w=800&auto=format&fit=crop",
                Arrays.asList("https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?q=80&w=800"), 3600),

            // Jaipur
            createRestaurant("Laxmi Mishthan Bhandar (LMB)", "Jaipur", "Johari Bazaar",
                "Rajasthani", 4.5, 800, true, "8:00 AM - 11:00 PM",
                Arrays.asList("Dal Baati Churma", "Ghewar", "Paneer Tikka", "Rasgulla"),
                "Heritage sweet shop and restaurant in the heart of Jaipur's bazaar district.",
                "https://images.unsplash.com/photo-1505253758473-96b7015fcd40?q=80&w=800&auto=format&fit=crop",
                Arrays.asList("https://images.unsplash.com/photo-1505253758473-96b7015fcd40?q=80&w=800"), 5400),
            createRestaurant("1135 AD", "Jaipur", "Amber Fort",
                "Rajasthani", 4.7, 5000, false, "12:00 PM - 10:30 PM",
                Arrays.asList("Laal Maas", "Jungli Maas", "Ker Sangri"),
                "Royal dining inside the historic Amber Fort, serving regal Rajasthani cuisine.",
                "https://images.unsplash.com/photo-1590846406792-0adc7f938f1d?q=80&w=800&auto=format&fit=crop",
                Arrays.asList("https://images.unsplash.com/photo-1590846406792-0adc7f938f1d?q=80&w=800"), 2100),
            createRestaurant("Tapri Central", "Jaipur", "C-Scheme",
                "Cafe", 4.3, 500, true, "9:00 AM - 11:00 PM",
                Arrays.asList("Cutting Chai", "Bun Maska", "Maggi", "Kulhad Coffee"),
                "Trendy rooftop chai cafe with panoramic views of the Pink City.",
                "https://images.unsplash.com/photo-1445116572660-236099ec97a0?q=80&w=800&auto=format&fit=crop",
                Arrays.asList("https://images.unsplash.com/photo-1445116572660-236099ec97a0?q=80&w=800"), 7200),

            // Bangalore
            createRestaurant("MTR (Mavalli Tiffin Rooms)", "Bangalore", "Lalbagh Road",
                "South Indian", 4.6, 400, true, "6:30 AM - 9:00 PM",
                Arrays.asList("Masala Dosa", "Rava Idli", "Bisi Bele Bath", "Filter Coffee"),
                "Legendary South Indian breakfast spot since 1924, known for Rava Idli.",
                "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?q=80&w=800&auto=format&fit=crop",
                Arrays.asList("https://images.unsplash.com/photo-1589301760014-d929f3979dbc?q=80&w=800"), 9200),
            createRestaurant("Toit", "Bangalore", "100 Feet Road, Indiranagar",
                "Multi-cuisine", 4.4, 1800, false, "12:00 PM - 1:00 AM",
                Arrays.asList("Wood Fired Pizza", "Craft Beer", "Pork Ribs", "Nachos"),
                "Bangalore's most popular brewpub with craft beers brewed in-house.",
                "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=800&auto=format&fit=crop",
                Arrays.asList("https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=800"), 6700),
            createRestaurant("Vidyarthi Bhavan", "Bangalore", "Gandhi Bazaar, Basavanagudi",
                "South Indian", 4.7, 250, true, "6:30 AM - 11:30 AM, 2:00 PM - 8:00 PM",
                Arrays.asList("Masala Dosa", "Khara Bath", "Kesari Bath", "Filter Coffee"),
                "Iconic 80+ year old breakfast institution, always has a queue for its crispy dosa.",
                "https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?q=80&w=800&auto=format&fit=crop",
                Arrays.asList("https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?q=80&w=800"), 8100),

            // Kerala
            createRestaurant("Paragon Restaurant", "Kerala", "Kozhikode (Calicut)",
                "Kerala", 4.5, 600, false, "11:00 AM - 10:30 PM",
                Arrays.asList("Malabar Biryani", "Fish Moilee", "Beef Fry", "Pathiri"),
                "Famous Calicut restaurant known for Malabar cuisine since 1939.",
                "https://images.unsplash.com/photo-1567337710282-00832b415979?q=80&w=800&auto=format&fit=crop",
                Arrays.asList("https://images.unsplash.com/photo-1567337710282-00832b415979?q=80&w=800"), 4300),
            createRestaurant("Kayees Rahmathulla Hotel", "Kerala", "MG Road, Kochi",
                "Kerala", 4.6, 500, false, "12:00 PM - 10:00 PM",
                Arrays.asList("Thalassery Biryani", "Kerala Fish Curry", "Prawn Masala"),
                "Legendary biryani spot in Kochi, famous for their Thalassery-style biryani.",
                "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=800&auto=format&fit=crop",
                Arrays.asList("https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=800"), 3700),

            // Kolkata
            createRestaurant("Peter Cat", "Kolkata", "Park Street",
                "Continental", 4.4, 1200, false, "11:00 AM - 11:00 PM",
                Arrays.asList("Chelo Kebab", "Prawn Cocktail", "Sizzler"),
                "Iconic Park Street restaurant famous for its Chelo Kebab since the 1970s.",
                "https://images.unsplash.com/photo-1550966871-3ed3cdb51f3a?q=80&w=800&auto=format&fit=crop",
                Arrays.asList("https://images.unsplash.com/photo-1550966871-3ed3cdb51f3a?q=80&w=800"), 5600),
            createRestaurant("Flurys", "Kolkata", "Park Street",
                "Bakery & Cafe", 4.5, 800, true, "7:30 AM - 10:00 PM",
                Arrays.asList("Rum Ball", "Chicken Puff", "Chocolate Eclair", "English Breakfast"),
                "Heritage tea room and bakery on Park Street, a Kolkata institution since 1927.",
                "https://images.unsplash.com/photo-1517433670267-08bbd4be890f?q=80&w=800&auto=format&fit=crop",
                Arrays.asList("https://images.unsplash.com/photo-1517433670267-08bbd4be890f?q=80&w=800"), 4800),

            // Amritsar
            createRestaurant("Bharawan Da Dhaba", "Amritsar", "Near Town Hall",
                "Punjabi", 4.5, 500, true, "8:00 AM - 11:00 PM",
                Arrays.asList("Amritsari Kulcha", "Chole", "Lassi", "Paneer Tikka"),
                "Famous Amritsar dhaba known for stuffed kulchas and authentic Punjabi food.",
                "https://images.unsplash.com/photo-1606491956689-2ea866880049?q=80&w=800&auto=format&fit=crop",
                Arrays.asList("https://images.unsplash.com/photo-1606491956689-2ea866880049?q=80&w=800"), 6300),

            // Udaipur
            createRestaurant("Ambrai Restaurant", "Udaipur", "Amet Haveli, Hanuman Ghat",
                "Rajasthani", 4.6, 2000, false, "12:00 PM - 10:30 PM",
                Arrays.asList("Laal Maas", "Gatte Ki Sabzi", "Tandoori Platter"),
                "Lakeside restaurant with stunning views of City Palace and Lake Pichola.",
                "https://images.unsplash.com/photo-1600891964092-4316c288032e?q=80&w=800&auto=format&fit=crop",
                Arrays.asList("https://images.unsplash.com/photo-1600891964092-4316c288032e?q=80&w=800"), 3400),

            // Varanasi
            createRestaurant("Blue Lassi", "Varanasi", "Kachori Gali, Vishwanath Lane",
                "Desserts", 4.7, 150, true, "7:00 AM - 10:00 PM",
                Arrays.asList("Mango Lassi", "Saffron Lassi", "Banana Lassi", "Pomegranate Lassi"),
                "Tiny legendary lassi shop with thick, creamy fruit lassis served in clay cups.",
                "https://images.unsplash.com/photo-1571006917003-26b42b6969cc?q=80&w=800&auto=format&fit=crop",
                Arrays.asList("https://images.unsplash.com/photo-1571006917003-26b42b6969cc?q=80&w=800"), 9500),

            // Hyderabad
            createRestaurant("Paradise Biryani", "Hyderabad", "MG Road, Secunderabad",
                "Hyderabadi", 4.4, 700, false, "11:00 AM - 11:00 PM",
                Arrays.asList("Hyderabadi Biryani", "Kebab Platter", "Double Ka Meetha"),
                "Hyderabad's most famous biryani chain, serving since 1953.",
                "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=800&auto=format&fit=crop",
                Arrays.asList("https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=800"), 11200),
            createRestaurant("Shah Ghouse", "Hyderabad", "Charminar, Old City",
                "Hyderabadi", 4.5, 600, false, "5:00 AM - 1:00 AM",
                Arrays.asList("Haleem", "Biryani", "Paya Soup", "Kebabs"),
                "Famous for late-night biryani and Ramadan Haleem near Charminar.",
                "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?q=80&w=800&auto=format&fit=crop",
                Arrays.asList("https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?q=80&w=800"), 7400)
        );

        repo.saveAll(restaurants);
        System.out.println("✅ Seeded " + restaurants.size() + " restaurants successfully!");
    }

    private Restaurant createRestaurant(String name, String city, String address,
                                         String cuisine, double rating, int priceForTwo,
                                         boolean isVeg, String openingHours,
                                         List<String> popularDishes, String description,
                                         String imageUrl, List<String> photos, int reviewCount) {
        Restaurant r = new Restaurant();
        r.setName(name);
        r.setCity(city);
        r.setAddress(address);
        r.setCuisine(cuisine);
        r.setRating(rating);
        r.setPriceForTwo(priceForTwo);
        r.setIsVeg(isVeg);
        r.setOpeningHours(openingHours);
        r.setPopularDishes(popularDishes);
        r.setDescription(description);
        r.setImageUrl(imageUrl);
        r.setPhotos(photos);
        r.setReviewCount(reviewCount);
        return r;
    }
}
