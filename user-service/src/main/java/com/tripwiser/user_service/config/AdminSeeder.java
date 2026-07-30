package com.tripwiser.user_service.config;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

import com.tripwiser.user_service.entity.User;
import com.tripwiser.user_service.repository.UserRepository;

@Component
public class AdminSeeder implements CommandLineRunner {

    private final UserRepository repo;
    private final BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();

    public AdminSeeder(UserRepository repo) {
        this.repo = repo;
    }

    @Override
    public void run(String... args) {
        // Check if admin already exists
        User existingAdmin = repo.findByEmail("admin@tripwiser.com");
        if (existingAdmin != null) {
            System.out.println("✅ Admin user already exists. Skipping.");
            return;
        }

        System.out.println("🔐 Seeding default admin user...");

        User admin = new User();
        admin.setName("Tripwiser Admin");
        admin.setEmail("admin@tripwiser.com");
        admin.setPassword(encoder.encode("admin123"));
        admin.setRole("ADMIN");

        repo.save(admin);
        System.out.println("✅ Default admin created: admin@tripwiser.com / admin123");
    }
}
