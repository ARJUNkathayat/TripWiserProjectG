package com.tripwiser.user_service.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.tripwiser.user_service.entity.User;
import com.tripwiser.user_service.service.AuthService;

@RestController
@RequestMapping("/users")
public class UserController {

    @Autowired
    private AuthService service;

    // 🔐 Protected API
    @GetMapping("/{id}")
    public User getUser(@PathVariable String id) {
        return service.getUser(id);
    }

    // 🔐 Update user
    @PutMapping("/{id}")
    public User update(@PathVariable String id, @RequestBody User user) {
        return service.updateUser(id, user);
    }
}