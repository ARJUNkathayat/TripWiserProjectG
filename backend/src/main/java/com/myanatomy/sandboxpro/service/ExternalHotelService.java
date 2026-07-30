package com.myanatomy.sandboxpro.service;

import org.springframework.stereotype.Service;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.net.HttpURLConnection;
import java.net.URL;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.util.*;

@Service
public class ExternalHotelService {

    private final ObjectMapper objectMapper = new ObjectMapper();

    public Map<String, Object> fetchOYOHotels(String query) {
        Map<String, Object> result = new HashMap<>();
        if (query == null || query.trim().isEmpty()) {
            result.put("source", "INTERNAL_DB");
            result.put("hotels", null);
            return result;
        }

        try {
            String encodedQuery = URLEncoder.encode(query.trim(), StandardCharsets.UTF_8);
            String urlStr = "https://www.oyorooms.com/api/pwa/getListingPage?additionalFields=rating%2Csupply%2Ctrending%2Ctags%2Ccategory&city=" + encodedQuery;
            
            URL url = new URL(urlStr);
            HttpURLConnection conn = (HttpURLConnection) url.openConnection();
            conn.setRequestMethod("GET");
            conn.setRequestProperty("User-Agent", "Mozilla/5.0 (Windows NT 10.0; Win64; x64)");
            conn.setRequestProperty("Accept", "application/json");
            conn.setConnectTimeout(5000);
            conn.setReadTimeout(5000);

            int responseCode = conn.getResponseCode();
            if (responseCode == 200) {
                BufferedReader reader = new BufferedReader(new InputStreamReader(conn.getInputStream()));
                StringBuilder sb = new StringBuilder();
                String line;
                while ((line = reader.readLine()) != null) {
                    sb.append(line);
                }
                reader.close();

                JsonNode root = objectMapper.readTree(sb.toString());
                JsonNode hotelsArray = root.path("hotels");

                List<Map<String, Object>> hotelList = new ArrayList<>();
                if (hotelsArray.isArray()) {
                    int idCounter = 1000;
                    for (JsonNode hotelNode : hotelsArray) {
                        Map<String, Object> hotel = new HashMap<>();
                        hotel.put("id", idCounter++);
                        hotel.put("name", hotelNode.path("name").asText("OYO Hotel"));
                        hotel.put("location", hotelNode.path("locality").asText(query));
                        hotel.put("city", query);
                        
                        double price = hotelNode.path("final_price").asDouble(2499.0);
                        if (price <= 0) price = 1999.0;
                        hotel.put("pricePerNight", Math.round(price));
                        hotel.put("price", "₹" + (int)Math.round(price));

                        double rating = hotelNode.path("ratings").path("value").asDouble(4.3);
                        hotel.put("rating", rating);

                        JsonNode photosNode = hotelNode.path("category_images");
                        List<String> photos = new ArrayList<>();
                        if (photosNode.isArray()) {
                            for (JsonNode img : photosNode) {
                                String imgUrl = img.path("url").asText();
                                if (!imgUrl.isEmpty()) photos.add(imgUrl);
                            }
                        }
                        if (photos.isEmpty()) {
                            photos.add("https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=800&auto=format&fit=crop");
                        }
                        hotel.put("image", photos.get(0));
                        hotel.put("photos", photos);

                        List<String> perks = Arrays.asList("Free WiFi", "AC", "TV", "Breakfast Included");
                        hotel.put("perks", perks);

                        hotelList.add(hotel);
                        if (hotelList.size() >= 12) break;
                    }
                }

                if (!hotelList.isEmpty()) {
                    result.put("source", "THIRD_PARTY_API");
                    result.put("hotels", hotelList);
                    return result;
                }
            }
        } catch (Exception e) {
            System.err.println("OYO API Proxy Exception: " + e.getMessage());
        }

        result.put("source", "INTERNAL_DB");
        result.put("hotels", null);
        return result;
    }
}
