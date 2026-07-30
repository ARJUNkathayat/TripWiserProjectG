# Tripwiser — Complete Project Features & Technical Documentation

---

## 1. Project Overview

### What the Project Is
**Tripwiser** is a full-stack, enterprise-grade, microservice-based Travel Planning & Social Ecosystem. It combines personalized destination discovery, AI-driven trip planning, multi-role authentication (Travelers, Business Partners, Admin), business verification workflows, booking management, gamification (XP, Levels, Badges, Coins, Rewards), a full-fledged Traveler Social Platform (Feed, Stories, Direct Chat, Blogs, Notifications), and an automated Multi-Currency System with live exchange rates.

### What Problem It Solves
Traditional travel websites are fragmented: users plan trips on one website, book stays on another, read travel blogs elsewhere, and calculate currency conversions manually. **Tripwiser** unifies the end-to-end travel lifecycle into a single platform where travelers can plan, explore, socialise, book, earn rewards, and transact in their preferred local currency.

### Who Can Use It
1. **Travelers (Customers)**: People looking to discover destinations, plan trips using AI, book hotels and flights, earn XP/rewards, and share travel posts/blogs.
2. **Business Partners**: Hotels, Resorts, Restaurants, Travel Agencies, Tour Guides, Homestays, and Car Rentals seeking to register, upload verification documents, and manage their listings.
3. **Admins**: Platform administrators responsible for verifying business partners, managing destinations/restaurants, configuring gamification rewards, refreshing exchange rates, and overseeing system analytics.

---

## 2. Complete Feature List

**Total Implemented Features**: **27 Features**

### Category 1: Authentication & Identity Management
1. **Role-Based Authentication & Sign-Up**: Allows users to log in or register either as a *Traveler* or a *Business Partner* with role-aware JWT token authorization.
2. **Multi-Step Business Registration Workflow**: A 5-step registration wizard for business partners collecting business type, contact details, operational address, and official verification document uploads.
3. **Admin Business Verification & Approval Panel**: Admin review interface to inspect uploaded PDF/image business licenses, approve accounts, or reject applications with mandatory feedback notes.
4. **Business Partner Status Page & Verification Portal**: Dedicated pending/rejected status dashboard informing business owners of their application progress.

### Category 2: Core Discovery & AI Planning
5. **Interactive Destination Discovery**: Search and browse curated Indian & global destinations with filters by season, budget, travel type, and photo galleries.
6. **Restaurant Exploration Hub**: Filter restaurants by city, pure vegetarian preference, cuisine type, and price for two.
7. **AI-Powered Itinerary Planner**: Generates personalized, day-by-day trip itineraries with budget breakdowns, route timings, packing tips, and live destination weather via Gemini AI.
8. **Live Destination Weather Integration**: Fetches real-time weather forecasts for any searched destination using OpenWeather API.

### Category 3: Booking & Reservation System
9. **Multi-Service Booking Engine**: Supports flight bookings (Economy, Business, First, Private Jet) and hotel reservations (5-Star, Boutique, Villa).
10. **Interactive Checkout & Price Summary**: Interactive step-by-step checkout showing subtotal breakdown, currency conversions, and payment card processing.

### Category 4: Gamification & Rewards Engine
11. **XP & Level Progression Engine**: Scalable level engine where users earn Experience Points (XP) for actions like signup, booking, reviewing, and daily check-ins.
12. **Achievement Badges Engine**: 14 unlockable badges (e.g. *First Trip, Mountain Lover, Foodie, Luxury Traveler, 50 Reviews*) rewarded automatically upon meeting thresholds.
13. **Daily Login Streak System**: Consecutive daily login tracking (24h/48h window) with escalating milestone XP and Travel Coin rewards at 3, 7, 15, and 30 days.
14. **Travel Coins & Rewards Store**: In-app marketplace where users redeem earned Travel Coins for discount vouchers and promo codes.
15. **Community Rankings & Leaderboard**: Global leaderboard ranking top explorers by Highest XP, Most Trips Completed, and Most Reviews Written.
16. **Admin Gamification Control Center**: Dashboard for admins to monitor gamified users, adjust XP rules, add new badges, and create reward vouchers.

### Category 5: Traveler Social Platform
17. **Traveler Social Profiles**: Custom traveler profiles featuring avatars, cover images, bios, country tags, favorite destinations, social links, and live counters.
18. **Follow / Unfollow System**: One-click follow system allowing travelers to build networks and customize their home feed.
19. **Travel Feed & Media Posts**: Social feed displaying photo/video posts with destination tags, location tags, captions, hashtags, and tagged friends.
20. **Interactive Post Reactions**: Real-time post liking, nested commenting threads, post bookmarking/saving, and link sharing.
21. **24-Hour Travel Stories**: Instagram-style 24-hour expiring story reel with media upload modal and location overlays.
22. **1-on-1 Direct Chat Messaging**: Private real-time direct messaging drawer between travelers with auto-polling message streams.
23. **In-App Activity Notifications**: Real-time notification bell dropdown alerting users about new followers, post likes, comments, and replies.
24. **Rich Travel Blogs Hub**: Article publishing platform for long-form travel guides with category filtering, estimated costs, and insider travel tips.
25. **Universal Search & Explore Page**: Cross-entity search searching travelers, destinations, hashtags (e.g., `#beach`), and countries.

### Category 6: Multi-Currency & Internationalization
26. **Live Multi-Currency Converter**: Supports 9 major currencies (**INR, USD, EUR, GBP, AED, JPY, AUD, CAD, SGD**) with live rates fetched from `open.er-api.com` and 24-hour MongoDB caching.
27. **Timezone Auto-Detection & Invoice Metadata**: Automatically detects the visitor's local currency on first visit and records `originalPrice`, `convertedPrice`, `currencyUsed`, and `exchangeRate` on every booking invoice.

---

## 3. How Each Feature Works

### 1. Role-Based Authentication & Sign-Up
- **What it does**: Directs users to select "Traveler" or "Business Partner" before logging in or registering.
- **How user uses it**: Clicks Sign In/Sign Up on the navbar, picks a role, and enters credentials.
- **Backend Flow**: `AuthController` processes the request via `AuthService`. Validates password hashes, generates a JWT signed with secret keys containing claims (`role`, `userId`, `email`), and returns it to the client.
- **Database Collections**: `users`
- **APIs Used**: `POST /auth/register`, `POST /auth/login`

### 2. Multi-Step Business Registration Workflow
- **What it does**: Collects business partner documentation across 5 steps (Category, Business Details, Contact, Address, Document Uploads).
- **How user uses it**: Fills out the form and uploads official business licenses/ID images.
- **Backend Flow**: `FileController` saves files to `user-service/uploads/`. `BusinessProfileController` creates a `BusinessProfile` document linked to the `User` with `verificationStatus = PENDING`.
- **Database Collections**: `business_profiles`, `users`
- **APIs Used**: `POST /business/register`, `POST /files/upload`

### 3. Admin Business Verification Panel
- **What it does**: Allows Admins to inspect business documents and approve/reject applications.
- **How user uses it**: Admin navigates to `/admin` -> "Business Verification", previews documents, and clicks Approve or Reject.
- **Backend Flow**: Updates `verificationStatus` to `APPROVED` or `REJECTED`. If approved, user role is activated.
- **Database Collections**: `business_profiles`, `users`
- **APIs Used**: `GET /admin/business/pending`, `PUT /admin/business/approve/{id}`, `PUT /admin/business/reject/{id}`

### 4. AI-Powered Itinerary Planner
- **What it does**: Uses AI to construct custom travel itineraries based on destination, days, budget, and travel style.
- **How user uses it**: Enters trip criteria in `/planner` and clicks "Generate Itinerary".
- **Backend Flow**: Frontend makes an API request to Google Gemini REST endpoint (`gemini-1.5-flash`), formatting prompt constraints to return a structured JSON itinerary.
- **Database Collections**: None (Stateless API service).
- **APIs Used**: Google Gemini API, OpenWeather API (`GET /recommend/weather`).

### 5. Multi-Service Booking Engine
- **What it does**: Creates flight and hotel reservations.
- **How user uses it**: Selects dates, travelers, service tier in `/bookings`, enters payment info, and submits.
- **Backend Flow**: `BookingController` receives payload in `booking-service`, sets status to `CONFIRMED`, records amount/currency metadata, and triggers gamification XP hooks in `user-service`.
- **Database Collections**: `bookings`
- **APIs Used**: `POST /booking`, `POST /gamification/action`

### 6. XP & Level Progression Engine
- **What it does**: Computes user level dynamically using $Level = \lfloor (XP/100)^{1/1.5} \rfloor + 1$.
- **How user uses it**: Users automatically earn XP when completing bookings, check-ins, or posts.
- **Backend Flow**: `GamificationService` calculates total XP, checks level transitions, and updates `UserGamification`.
- **Database Collections**: `user_gamification`
- **APIs Used**: `GET /gamification/profile`, `POST /gamification/action`

### 7. Travel Coins & Rewards Store
- **What it does**: Allows users to exchange Travel Coins for promo vouchers.
- **How user uses it**: Navigates to `/rewards` and clicks "Redeem Coupon".
- **Backend Flow**: `GamificationService` checks coin balance, deducts coins, creates a `UserCoupon` record with a unique promo code.
- **Database Collections**: `reward_coupons`, `user_coupons`, `user_gamification`
- **APIs Used**: `GET /gamification/rewards`, `POST /gamification/rewards/claim/{couponId}`

### 8. Travel Feed & Media Posts
- **What it does**: Social feed for sharing destination photos and captions.
- **How user uses it**: Clicks "+ Post" in `/social`, fills image URL, caption, tags, and submits.
- **Backend Flow**: `SocialService` saves `TravelPost`, increments author's `postsCount`, and triggers `PHOTO_UPLOAD` XP reward.
- **Database Collections**: `travel_posts`, `user_profile_social`
- **APIs Used**: `GET /social/feed`, `POST /social/posts`

### 9. 24-Hour Travel Stories
- **What it does**: Publishes ephemeral media stories expiring after 24 hours.
- **How user uses it**: Clicks "Your Story" in `/social`, inputs photo URL, and posts.
- **Backend Flow**: `SocialService` saves `TravelStory` with `expiresAt = currentTime + 24 Hours`. Reads filter active stories where `expiresAt > NOW`.
- **Database Collections**: `travel_stories`
- **APIs Used**: `GET /social/stories`, `POST /social/stories`

### 10. Private Direct Chat Messaging
- **What it does**: 1-on-1 private messaging drawer between travelers.
- **How user uses it**: Clicks message icon on any traveler's post to open `ChatDrawer`.
- **Backend Flow**: Saves `ChatMessage` document in MongoDB. Polls messages between `senderId` and `receiverId`.
- **Database Collections**: `chat_messages`
- **APIs Used**: `GET /social/messages/{otherUserId}`, `POST /social/messages`

### 11. Multi-Currency Engine
- **What it does**: Converts all website prices into 9 currencies (**INR, USD, EUR, GBP, AED, JPY, AUD, CAD, SGD**).
- **How user uses it**: Selects currency in Navbar dropdown.
- **Backend Flow**: `CurrencyService` fetches rates from `https://open.er-api.com/v6/latest/INR` and caches them in MongoDB `exchange_rates` collection for 24h.
- **Database Collections**: `exchange_rates`, `currency_settings`
- **APIs Used**: `GET /currency/rates`, `POST /currency/user-preference`

---

## 4. Complete Project Flow

```
   [Visitor Landing Page]
             │
             ├──► [Authentication] ──► Select Role (Traveler / Business Partner)
             │          │
             │          ├──► Traveler: Direct Access to Features
             │          └──► Business Partner: Submit Documents ──► Pending ──► Admin Approval
             │
             ├──► [Discovery & AI] ──► Browse Destinations / Restaurants / Weather / Gemini AI Planner
             │
             ├──► [Booking & Payment] ──► Select Flight/Hotel ──► Currency Converter Summary ──► Confirm
             │                                                                 │
             │                                                                 ▼
             │                                                     [Trigger XP & Badges]
             │
             ├──► [Gamification] ──► Earn XP/Coins ──► Unlock Badges ──► Redeem Rewards Store Vouchers
             │
             └──► [Social Ecosystem] ──► Follow Travelers ──► Share Posts/Stories ──► Direct Chat ──► Blogs
```

---

## 5. User Roles & Workflows

### Role 1: Traveler (Customer)
- **Permissions**: Full access to discovery, AI planner, booking, gamification, social feed, blogs, and currency selection.
- **Workflow**:
  1. Register/Login as Traveler.
  2. Search destinations or use AI Planner to generate custom itineraries.
  3. Book flights or hotels in preferred currency.
  4. Earn XP, rank up on the Leaderboard, and claim discount vouchers in Rewards Store.
  5. Post photos, post 24-hour stories, message travelers, and read/write travel blogs.

### Role 2: Business Partner
- **Permissions**: Business profile submission, verification status tracking, business dashboard access.
- **Workflow**:
  1. Register as Business Partner (select Business Type: Hotel, Restaurant, Resort, etc.).
  2. Complete 5-step registration and upload license/verification documents.
  3. Account enters `PENDING` state until Admin approves.
  4. Once approved, access `BusinessDashboard` to manage listings and business metrics.

### Role 3: Admin
- **Permissions**: Full platform governance across all microservices.
- **Workflow**:
  1. Login with Admin credentials (`role = ADMIN`).
  2. Access `/admin` control panel.
  3. **Verification Tab**: Review pending business partner applications, view uploaded files, approve/reject.
  4. **Destinations & Restaurants Tabs**: Add, edit, or delete items in the recommendation service database.
  5. **Gamification Tab**: Create achievements, modify XP reward rules, and issue reward coupons.
  6. **Currency Tab**: View live rates, inspect sync timestamps, and manually trigger live rate refreshes.

---

## 6. Technology Stack & Rationale

| Layer | Technology | Rationale |
| :--- | :--- | :--- |
| **Frontend** | React (Vite) | Fast component rendering, virtual DOM performance, seamless SPA routing. |
| **Styling** | Vanilla CSS (CSS Variables) | Full control over design system, glassmorphism UI, theme consistency. |
| **Icons** | Lucide React | Lightweight, scalable vector icons. |
| **Backend Framework** | Java 21, Spring Boot 3.2.5 | Enterprise reliability, dependency injection, robust MVC architecture. |
| **API Gateway** | Spring Cloud Gateway (Port 8085) | Centralized request routing, unified CORS management, service abstraction. |
| **Security** | Spring Security, JWT (jjwt-api 0.11.5) | Stateless authentication with role-based claim authorization. |
| **Database** | MongoDB Atlas (Spring Data MongoDB) | High schema flexibility for social posts, user gamification, and bookings. |
| **External APIs** | Gemini AI, OpenWeather API, open.er-api.com | AI trip planning, weather reports, and live currency rates. |

---

## 7. Project Architecture

```
                       ┌─────────────────────────┐
                       │  React Client (Vite)    │
                       │    http://localhost:5173│
                       └────────────┬────────────┘
                                    │ HTTP Requests
                                    ▼
                       ┌─────────────────────────┐
                       │   Spring Cloud Gateway  │
                       │    http://localhost:8085│
                       └────────────┬────────────┘
                                    │
         ┌──────────────────────────┼──────────────────────────┐
         │ Route: /auth/**          │ Route: /booking/**       │ Route: /recommend/**
         │ /users/**, /social/**    │                          │ /restaurants/**
         │ /gamification/**, etc.   │                          │ /admin/destinations/**
         ▼                          ▼                          ▼
┌──────────────────┐       ┌──────────────────┐       ┌──────────────────┐
│   user-service   │       │ booking-service  │       │ recommendation-  │
│  (Port 8081)     │       │   (Port 8082)    │       │     service      │
└────────┬─────────┘       └────────┬─────────┘       │   (Port 8083)    │
         │                          │                 └────────┬─────────┘
         │                          │                          │
         └──────────────────────────┼──────────────────────────┘
                                    │ Spring Data MongoDB
                                    ▼
                       ┌─────────────────────────┐
                       │   MongoDB Atlas Database│
                       │       ("tripwiser")     │
                       └─────────────────────────┘
```

---

## 8. Database Overview (MongoDB Collections)

1. `users`: Credentials, name, email, role (`TRAVELER`, `BUSINESS_PARTNER`, `ADMIN`), phone, `businessProfileId`.
2. `business_profiles`: Business category, owner name, address, tax ID, license document paths, `verificationStatus`.
3. `user_gamification`: Experience points (XP), Level, Travel Coins, streak stats, unlocked achievement IDs list.
4. `achievements`: Badge master definitions (title, description, icon, category, required value, rewards).
5. `reward_coupons`: Redeemable discount vouchers (title, code prefix, discount amount, coin cost).
6. `user_coupons`: Claimed user promo codes (userId, couponId, code, claimed date).
7. `xp_reward_rules`: Configurable XP/Coin rewards for specific actions (e.g. `BOOKING_HOTEL`, `PHOTO_UPLOAD`).
8. `user_profile_social`: Social metadata (bio, cover image, country, favorite destinations, social links, counts).
9. `followers`: Follower-following user ID mapping (`followerId`, `followingId`).
10. `travel_posts`: Social posts (authorId, mediaUrls, mediaType, destination, caption, hashtags, location, likes/comments count).
11. `post_likes`: Post like records (`postId`, `userId`).
12. `post_comments`: Comments and nested replies (`postId`, `userId`, content, `parentCommentId`).
13. `post_saves`: Bookmarked posts (`postId`, `userId`).
14. `travel_stories`: 24-hour stories (`userId`, mediaUrl, caption, location, `expiresAt` TTL).
15. `chat_messages`: 1-on-1 direct messages (`senderId`, `receiverId`, message, read status).
16. `social_notifications`: Notifications (`userId`, `actorId`, type, targetId, message, read status).
17. `travel_blogs`: Detailed articles (title, content, coverImage, category, estimatedCost, tips, authorId).
18. `exchange_rates`: Cached currency exchange rates from base `INR` to target currencies.
19. `currency_settings`: User preferred currency selection (`userId`, `selectedCurrency`).
20. `bookings`: Reservation records (`userId`, bookingType, origin, destination, travelDate, amount, originalPrice, convertedPrice, currencyUsed, exchangeRate, status).
21. `destinations`: Curated travel destinations (name, location, city, state, budget, rating, photos, highlights).
22. `restaurants`: Restaurant listings (name, city, address, cuisine, priceForTwo, rating, isVeg, openingHours).

---

## 9. API Routes Reference

### Gateway Port: `8085`

#### User & Auth Routes (`user-service:8081`)
- `POST /auth/register` — User signup
- `POST /auth/login` — User authentication & JWT generation
- `GET /users/me` — Retrieve logged-in user profile
- `POST /business/register` — Business partner registration & document upload
- `GET /business/status/{userId}` — Check business verification status
- `GET /admin/business/pending` — List pending business applications (Admin)
- `PUT /admin/business/approve/{id}` — Approve business application (Admin)
- `PUT /admin/business/reject/{id}` — Reject business application (Admin)

#### Gamification Routes (`user-service:8081`)
- `GET /gamification/profile` — Fetch user XP, Level, Badges, and Streaks
- `POST /gamification/action` — Record user activity and award XP/Coins
- `POST /gamification/checkin` — Claim daily check-in reward
- `GET /gamification/leaderboard` — Fetch top 10 community leaderboard
- `GET /gamification/rewards` — List active Rewards Store vouchers
- `POST /gamification/rewards/claim/{couponId}` — Redeem coins for voucher

#### Social Platform Routes (`user-service:8081`)
- `GET /social/profile/{targetUserId}` — View social profile
- `PUT /social/profile` — Update bio, country, and links
- `POST /social/users/{targetUserId}/follow` — Toggle follow/unfollow
- `GET /social/feed` — Get personalized home travel feed
- `POST /social/posts` — Publish new travel post
- `POST /social/posts/{postId}/like` — Toggle post like
- `POST /social/posts/{postId}/comments` — Add comment or reply
- `GET /social/stories` — Fetch active 24h stories
- `POST /social/stories` — Publish 24h story
- `GET /social/messages/{otherUserId}` — Fetch chat conversation history
- `POST /social/messages` — Send direct chat message
- `GET /social/notifications` — Fetch user notifications
- `GET /social/blogs` — Read travel blogs by category
- `POST /social/blogs` — Publish travel blog
- `GET /social/explore` — Get trending photographers & popular posts
- `GET /social/search` — Universal search across users, posts, blogs, hashtags

#### Currency Routes (`user-service:8081`)
- `GET /currency/rates` — Fetch live/cached exchange rates
- `GET /currency/user-preference` — Get user selected currency
- `POST /currency/user-preference` — Save selected currency
- `POST /admin/currency/rates/refresh` — Refresh live exchange rates (Admin)

#### Booking Routes (`booking-service:8082`)
- `POST /booking` — Create flight or hotel booking
- `GET /booking/user/{userId}` — Fetch user booking history
- `PUT /booking/status/{id}` — Update booking status / Cancel

#### Recommendation Routes (`recommendation-service:8083`)
- `GET /recommend` — Fetch curated destination recommendations
- `GET /restaurants` — Explore restaurants with city/veg filters
- `GET /recommend/weather` — Fetch live destination weather
- `POST /admin/destinations` — Add destination (Admin)
- `POST /admin/restaurants` — Add restaurant (Admin)

---

## 10. Teacher & Viva Notes

### 5-Minute Project Presentation Script

> "Good morning Respected Teachers. Today, I am excited to present **Tripwiser**, an advanced Travel Planning, Social Ecosystem & Booking Platform built using Java Spring Boot microservices and React.
> 
> Traditional travel platforms only focus on search and booking, leaving users to plan, calculate currencies, and share experiences elsewhere. **Tripwiser** solves this by providing an all-in-one ecosystem.
> 
> Our architecture consists of three specialized Java Spring Boot microservices:
> 1. **User Service**: Manages JWT authentication, multi-role registration, business verification, gamification, social feed, direct chat, and currency exchange rates.
> 2. **Booking Service**: Handles reservations for flights and luxury hotel stays with currency conversion metadata.
> 3. **Recommendation Service**: Powers destination discovery, restaurant filters, and live weather updates.
> 
> All requests pass through a centralized **Spring Cloud API Gateway** on port 8085. Data is persisted in a distributed **MongoDB Atlas** database.
> 
> Key features of Tripwiser include:
> - **Multi-Role System**: Distinct workflows for Travelers, Business Partners (with multi-step registration and document verification), and Administrators.
> - **AI Trip Planner**: Integrates Google Gemini AI to generate custom day-by-day itineraries and budget breakdowns.
> - **Gamification Engine**: Features dynamic level scaling, 14 achievement badges, daily login streaks, and a Travel Coins rewards store.
> - **Traveler Social Ecosystem**: Instagram-style 24-hour stories, photo feed, nested comments, 1-on-1 direct chat, travel blogs, and real-time notifications.
> - **Multi-Currency System**: Converts prices across 9 currencies (**INR, USD, EUR, GBP, AED, JPY, AUD, CAD, SGD**) using live API rates cached in MongoDB with timezone auto-detection.
> 
> Thank you, and I am now open to your questions."

---

### Common Viva Questions & Answers

**Q1: Why did you choose Microservices Architecture instead of a Monolith?**
> *Answer*: Microservices allow independent scaling, deployment, and fault isolation. For instance, high traffic on the Social Feed (`user-service`) will not disrupt the `booking-service` or recommendation features.

**Q2: How is security handled across microservices?**
> *Answer*: Authentication is managed statelessly via JSON Web Tokens (JWT). When a user logs in, the `user-service` signs a JWT containing the user's ID, email, and role. Requests sent through the Spring Cloud API Gateway are validated by custom security filters that enforce Role-Based Access Control (RBAC).

**Q3: How does the Multi-Currency caching mechanism prevent external API rate-limiting?**
> *Answer*: Exchange rates are requested from `open.er-api.com` and stored in MongoDB under the `exchange_rates` collection. When a user requests rates, the service checks if the cached rates are less than 24 hours old. If valid, it returns the cached rates without making an external HTTP call.

**Q4: How does the AI Planner work?**
> *Answer*: The frontend sends the user's travel preferences (destination, duration, budget, travel style) to the Google Gemini AI REST API. The AI prompt is configured to return a structured JSON object containing daily activities, route timings, packing tips, and budget breakdowns.

**Q5: How are 24-hour Travel Stories implemented?**
> *Answer*: When a story is published, a MongoDB document is saved with an `expiresAt` timestamp set to 24 hours in the future. The query fetching active stories filters documents where `expiresAt > CURRENT_TIMESTAMP`.
