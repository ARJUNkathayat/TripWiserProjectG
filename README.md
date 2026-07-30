# TripWiser ✈️🌟 — Next-Gen AI Travel Platform

![React 19](https://img.shields.io/badge/React-19.0-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-3.2-6DB33F?style=for-the-badge&logo=spring-boot&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8.0-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Java 17](https://img.shields.io/badge/Java-17-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-Unified_Stack-2496ED?style=for-the-badge&logo=docker&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

**TripWiser** is a full-stack, AI-powered travel platform built with a **Modern Editorial Light UI design system**, live third-party hotel search with automatic Spring Boot backend CORS proxying, collaborative group trip planning, digital travel passport gamification, and a multi-microservice Spring Boot architecture.

---

## 📐 System Architecture

```text
                                 ┌────────────────────────┐
                                 │   React 19 Frontend    │
                                 │ (http://localhost:5173)│
                                 └───────────┬────────────┘
                                             │ REST API Calls
                                             ▼
                                 ┌────────────────────────┐
                                 │  Spring Cloud Gateway  │
                                 │ (http://localhost:8085)│
                                 └───────────┬────────────┘
                                             │
      ┌──────────────────────────────────────┼──────────────────────────────────────┐
      │                                      │                                      │
      ▼                                      ▼                                      ▼
┌───────────┴──────────┐           ┌─────────┴────────────┐            ┌────────────┴──────────┐
│     User Service     │           │   Booking Service    │            │Recommendation Service │
│ (http://localhost:8081)          │(http://localhost:8082)            │(http://localhost:8083)│
└───────────┬──────────┘           └─────────┬────────────┘            └────────────┬──────────┘
            │                                │                                      │
            ▼                                ▼                                      ▼
     MongoDB (Users)                MongoDB (Bookings)                 Java OYO API CORS Proxy
                                                                       (https://www.oyorooms.com)
```

---

## ✨ Features & Highlights

### 🎨 1. Modern Editorial Light UI Design System
- **Editorial Palette**: Warm light cream canvas (`#fcfbf9`), crisp white cards (`#ffffff`), sunset terracotta accents (`#ea580c`), and high-contrast dark slate titles (`#0f172a`).
- **Typography Pairing**: **Plus Jakarta Sans** for interface controls & body text and **Playfair Display** for high-end editorial display headings.
- **Pastel Highlight Cards**: Soft peach (`#fff7ed`), lavender (`#f5f3ff`), and mint (`#ecfdf5`) cards inspired by modern editorial travel magazines.

### 🧩 2. React Bits Component Integration
- **`RotatingText`**: Animated hero headline rotator (*"Travel Differently."*, *"Seamlessly."*, *"Together."*).
- **`CurvedLoop`**: Interactive marquee loop banner animating along a curved SVG path.
- **`ResizableNavbar`**: Scroll-reactive floating glass navigation bar with hover spring animations.
- **`Carousel`**: 3D interactive feature carousel with gesture drag and spring physics.
- **`ProfileCard`**: 3D tilt cards for verified travel guides and creators.

### 🏨 3. Third-Party OYO Hotel Search & Java Backend Proxy
- **CORS Bypass Proxy**: Java Spring Boot backend proxy (`/recommend/external-hotels`) in `recommendation-service` fetching live OYO API data without browser CORS blocking.
- **DB Fallback & Data Source Badge**: Automatic fallback to internal database if external API is down, with live data source status badges (🌐 *Third-Party OYO API* vs 💾 *Internal Database*).

### 👥 4. Collaborative Group Trip Planner
- **Shared Workspaces**: Create or join group trips via unique 6-character invite codes.
- **Interactive Voting**: Upvote (👍) or Downvote (👎) proposed activities.
- **Automatic Expense Splitting**: Log trip expenses with automated per-person split calculations and settlement summaries.

### 🛂 5. Digital Travel Passport
- Collect authentic destination visa stamps as you explore destinations.
- Level up traveler rank from *Novice Explorer* to *Verified Master Voyager*.

### 💰 6. Dynamic Multi-Currency Converter
- Live currency switcher supporting **INR (₹)**, **USD ($)**, **EUR (€)**, **GBP (£)**, **AED (د.إ)**, **JPY (¥)**, **AUD (A$)**, **CAD (C$)**, and **SGD (S$)**.

---

## 🛠️ Tech Stack & Key Libraries

- **Frontend**: React 19, Vite, Motion (`motion/react`), Lucide React, Tabler Icons, CSS Variables, Tailwind Utility Helpers.
- **Backend**: Java 17, Spring Boot 3, Spring Cloud Gateway, Eureka Discovery.
- **Databases**: MongoDB (Users, Bookings, Group Trips), PostgreSQL / H2.
- **Deployment**: Docker, `Dockerfile.unified`, Shell Scripts (`start-unified-backend.sh`).

---

## 🔌 Core API Endpoints

| Service | Method | Endpoint | Description |
|---|---|---|---|
| **Gateway** | `GET` | `http://localhost:8085/health` | Gateway health check |
| **User Service** | `POST` | `/auth/register` | User account registration |
| **User Service** | `POST` | `/auth/login` | User authentication & JWT issuance |
| **Booking Service** | `GET/POST` | `/bookings` | Reserve flights, hotels, dining & activities |
| **Booking Service** | `GET/POST` | `/group-trips` | Group trip workspace & expense splits |
| **Recommendation Service** | `GET` | `/recommend/external-hotels` | Java Proxy for live OYO Hotel API search |

---

## 📂 Directory Structure

```text
Tripwiser-main/
├── frontend/                     # React 19 + Vite Frontend Application
│   ├── src/
│   │   ├── components/           # UI Components & Pages (Hero, Hotels, GroupTripPlanner, etc.)
│   │   │   └── ui/               # React Bits Components (RotatingText, ResizableNavbar, Carousel, ProfileCard)
│   │   ├── context/              # AuthContext & CurrencyContext
│   │   ├── services/             # API Client Helper (api.js)
│   │   ├── index.css             # Editorial Light Design Tokens & Utilities
│   │   └── App.jsx               # React Router Route Configuration
│   ├── .env                      # Local Environment Variables (VITE_API_BASE_URL)
│   └── package.json
├── api-gateway/                  # Spring Cloud API Gateway (Port 8085)
├── user-service/                 # User Authentication & Profile Service (Port 8081)
├── booking-service/              # Bookings, Group Trips & Passport Service (Port 8082)
├── recommendation-service/       # Recommendations & OYO API Proxy (Port 8083)
├── Dockerfile.unified            # Single-Container Unified Deployment Dockerfile
├── start-unified-backend.sh      # Container Startup Shell Script
├── start_all.bat                 # 1-Click Local Windows Launch Script
├── DEPLOYMENT.md                 # Complete Cloud Deployment Instructions
└── README.md                     # Project Documentation
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** (v18+ recommended) & **npm**
- **Java JDK 17+** & **Maven 3.8+**
- **MongoDB** (Local instance or MongoDB Atlas)

### Quick Start (Local Development)

#### 1. Clone the repository
```bash
git clone https://github.com/your-username/Tripwiser.git
cd Tripwiser-main
```

#### 2. Run All Services with 1-Click Script (Windows)
Double-click or run:
```bash
start_all.bat
```

#### 3. Run Frontend Manually
```bash
cd frontend
npm install
npm run dev
```
Access the application at `http://localhost:5173`.

---

## 🐳 Unified Docker Deployment (Render / Railway / Cloud)

Deploy the entire backend (all microservices) as a single container:

```bash
docker build -t tripwiser-backend -f Dockerfile.unified .
docker run -p 8085:8085 tripwiser-backend
```

For detailed cloud deployment steps (Render, Vercel, Railway), check out [DEPLOYMENT.md](file:///d:/Desktop/Tripwiser-main/DEPLOYMENT.md).

---

## 📜 License

Distributed under the **MIT License**. See `LICENSE` for more information.