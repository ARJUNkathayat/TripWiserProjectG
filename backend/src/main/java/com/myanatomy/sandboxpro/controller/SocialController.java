package com.myanatomy.sandboxpro.controller;

import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/social")
@CrossOrigin(origins = "*")
public class SocialController {

    @GetMapping("/notifications")
    public List<Map<String, Object>> getNotifications() {
        return Collections.emptyList();
    }

    @PutMapping("/notifications/read")
    public Map<String, Boolean> markNotificationsRead() {
        Map<String, Boolean> res = new HashMap<>();
        res.put("success", true);
        return res;
    }
}
