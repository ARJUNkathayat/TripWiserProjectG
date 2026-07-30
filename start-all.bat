@echo off
echo Starting Tripwiser Services...

set MVN=mvn

echo Starting API Gateway...
start cmd /k "cd api-gateway && %MVN% spring-boot:run"

echo Starting User Service...
start cmd /k "cd user-service && %MVN% spring-boot:run"

echo Starting Booking Service...
start cmd /k "cd booking-service && %MVN% spring-boot:run"

echo Starting Recommendation Service...
start cmd /k "cd recommendation-service && %MVN% spring-boot:run"

echo Starting Frontend...
start cmd /k "cd frontend && npm run dev"

echo All services are starting up in separate windows.
