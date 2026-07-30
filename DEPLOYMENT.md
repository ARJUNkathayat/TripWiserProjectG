# TripWiser Deployment Guide 🚀

This document provides clear, step-by-step instructions for deploying the **TripWiser** full-stack travel platform to cloud hosting services like **Vercel**, **Render**, **Railway**, or any **Docker** host.

---

## ⭐️ RECOMMENDED: Unified 1-Click Single Service Deployment

To avoid cold starts, Render free tier limits, and managing multiple service URLs, we have created a **Unified Single-Container Backend Config** (`Dockerfile.unified`).

This bundles all 4 Spring Boot microservices into **1 single deployable Web Service** on Render or Railway!

### How Unified Deployment Works:
- **1 Web Service on Render** handles the entire backend.
- Microservices run internally on `localhost:8081`, `8082`, and `8083`.
- **API Gateway** exposes port `8085` (or `$PORT`) to the public internet.

---

## ⚡ Deployment Summary

| Component | Platform | Deployment Method | URL Variable |
|---|---|---|---|
| **Frontend** | **Vercel** | Git Repo Import (`frontend/`) | `VITE_API_BASE_URL` |
| **Unified Backend (All 4 Services)** | **Render** / **Railway** | Dockerfile (`Dockerfile.unified`) | `SPRING_DATA_MONGODB_URI` |

---

## 🌐 1. Deploying the Frontend on Vercel

1. Push your project to **GitHub**.
2. Sign in to [Vercel](https://vercel.com/) and click **"Add New Project"**.
3. Import your `Tripwiser` GitHub repository.
4. Set the **Root Directory** to `frontend`.
5. Configure Build Settings:
   - **Framework**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
6. Add Environment Variable:
   - `VITE_API_BASE_URL` = `https://<your-render-backend-url>.onrender.com`
7. Click **Deploy**.

---

## 📦 2. Deploying Unified Backend on Render (1 Single Web Service)

1. Sign in to [Render](https://render.com/) and click **New +** → **Web Service**.
2. Connect your `Tripwiser` GitHub repository.
3. Configure the Web Service settings:
   - **Name**: `tripwiser-backend`
   - **Environment**: `Docker`
   - **Dockerfile Path**: `Dockerfile.unified`
4. Add Environment Variable under **Environment Variables**:
   - `SPRING_DATA_MONGODB_URI` = `mongodb+srv://gurindersinghr85_db_user:PcMc6mpxxk79Sqto@tripwiser.uxovjp2.mongodb.net/tripwiser?retryWrites=true&w=majority&appName=Tripwiser`
5. Click **Create Web Service**.

Render will automatically build `Dockerfile.unified` and launch all 4 microservices inside one single container! Once deployed, copy your Render URL (e.g. `https://tripwiser-backend.onrender.com`) and paste it as `VITE_API_BASE_URL` in Vercel.

---

## 🐳 3. Running Unified Backend with Docker Locally

```bash
# Build unified image
docker build -f Dockerfile.unified -t tripwiser-unified-backend .

# Run single container
docker run -d -p 8085:8085 --name tripwiser-backend tripwiser-unified-backend
```

---

## ✅ Deployment Checklist

1. **Cors Errors in Browser**: Handled automatically via API Gateway (`allowedOriginPatterns=*`).
2. **Frontend SPA Reloading**: Handled automatically via `frontend/vercel.json`.
3. **Database Connection**: MongoDB Atlas connection configured via `SPRING_DATA_MONGODB_URI`.
