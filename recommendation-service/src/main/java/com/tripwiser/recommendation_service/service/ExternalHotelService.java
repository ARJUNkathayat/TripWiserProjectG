package com.tripwiser.recommendation_service.service;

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

    public Map<String, Object> fetchHotelsFromOyo(String query) {
        Map<String, Object> result = new HashMap<>();
        if (query == null || query.trim().isEmpty()) {
            result.put("source", "INTERNAL_DB");
            result.put("hotels", null);
            return result;
        }

        try {
            String cleanQuery = URLEncoder.encode(query.trim(), StandardCharsets.UTF_8);
            String apiUrl = "https://www.oyorooms.com/api/pwa/getListingPage?url=%2Fsearch%3Flocation%3D" 
                    + cleanQuery + "%26city%3D" + cleanQuery + "%26guests%3D1%26rooms%3D1&locale=en";

            URL url = new URL(apiUrl);
            HttpURLConnection conn = (HttpURLConnection) url.openConnection();
            conn.setRequestMethod("GET");
            conn.setConnectTimeout(6000);
            conn.setReadTimeout(6000);

            // Set headers provided for OYO PWA API authentication
            conn.setRequestProperty("User-Agent", "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Safari/537.36");
            conn.setRequestProperty("Accept", "*/*");
            conn.setRequestProperty("Accept-Language", "en-US,en;q=0.9");
            conn.setRequestProperty("access_token", "dUxaRnA5NWJyWFlQYkpQNnEtemo6bzdvX01KLUNFbnRyS3hfdEgyLUE=");
            conn.setRequestProperty("fingerprint_hash", "0119faeb6f69c15c7af81947190e9812");
            conn.setRequestProperty("xsrf-token", "lGcnQCuZ-UyEmYcq_4CQq06PBYM98q6IQ25s");
            conn.setRequestProperty("Referer", "https://www.oyorooms.com/");
            conn.setRequestProperty("Cookie", "delta_ver=1785343196.995.114.814581|30a98be7397e93d8ee905a77f63b5c5a; _csrf=jRPa60yL8cDJuIGQ1vyrNRxd; acc=IN; token=dUxaRnA5NWJyWFlQYkpQNnEtemo6bzdvX01KLUNFbnRyS3hfdEgyLUE=; XSRF-TOKEN=lGcnQCuZ-UyEmYcq_4CQq06PBYM98q6IQ25s; fingerprint2=0119faeb6f69c15c7af81947190e9812");

            int responseCode = conn.getResponseCode();
            if (responseCode != 200) {
                System.out.println("OYO API returned non-200 code: " + responseCode);
                result.put("source", "INTERNAL_DB");
                result.put("hotels", null);
                return result;
            }

            BufferedReader in = new BufferedReader(new InputStreamReader(conn.getInputStream(), StandardCharsets.UTF_8));
            StringBuilder responseBuilder = new StringBuilder();
            String inputLine;
            while ((inputLine = in.readLine()) != null) {
                responseBuilder.append(inputLine);
            }
            in.close();

            JsonNode root = objectMapper.readTree(responseBuilder.toString());
            JsonNode searchData = root.path("searchData");
            JsonNode hotelsNode = searchData.has("hotels") ? searchData.path("hotels") : root.path("responseObject");

            if (!hotelsNode.isArray() || hotelsNode.isEmpty()) {
                result.put("source", "INTERNAL_DB");
                result.put("hotels", null);
                return result;
            }

            List<Map<String, Object>> mappedHotels = new ArrayList<>();
            int index = 0;
            for (JsonNode item : hotelsNode) {
                if (index >= 12) break;
                Map<String, Object> hotel = new HashMap<>();
                String id = item.has("id") ? item.get("id").asText() : String.valueOf(index);
                String name = item.has("name") ? item.get("name").asText() : "OYO Hotel " + query;
                String locality = item.has("locality") ? item.get("locality").asText() : query;
                
                int price = 1499;
                if (item.has("final_price")) {
                    price = item.get("final_price").asInt();
                } else if (item.has("min_price")) {
                    price = item.get("min_price").asInt();
                }

                String image = "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&auto=format&fit=crop";
                if (item.has("images") && item.get("images").isArray() && !item.get("images").isEmpty()) {
                    image = item.get("images").get(0).asText();
                }

                double rating = 4.3;
                int reviews = 180 + index * 12;
                if (item.has("ratings") && item.get("ratings").has("value")) {
                    rating = item.get("ratings").get("value").asDouble();
                }
                if (item.has("ratings") && item.get("ratings").has("count")) {
                    reviews = item.get("ratings").get("count").asInt();
                }

                hotel.put("id", "oyo-" + id);
                hotel.put("name", name);
                hotel.put("location", locality + ", India");
                hotel.put("image", image);
                hotel.put("photos", Arrays.asList(image));
                hotel.put("rating", String.format("%.1f", rating));
                hotel.put("reviews", reviews);
                hotel.put("price", "₹" + price);
                hotel.put("perks", Arrays.asList("Free Wi-Fi", "AC", "Room Service"));

                mappedHotels.add(hotel);
                index++;
            }

            result.put("source", "THIRD_PARTY_API");
            result.put("hotels", mappedHotels);
            return result;

        } catch (Exception e) {
            System.err.println("External OYO API fetch exception: " + e.getMessage());
            result.put("source", "INTERNAL_DB");
            result.put("hotels", null);
            return result;
        }
    }
}
