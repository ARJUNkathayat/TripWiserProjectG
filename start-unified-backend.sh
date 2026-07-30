#!/bin/sh

echo "=========================================="
echo " Starting TripWiser Unified Backend Stack "
echo "=========================================="

# 1. Start User Service on port 8081 (background)
echo "Starting User Service (Port 8081)..."
PORT=8081 java -jar /app/user-service.jar &

# 2. Start Booking Service on port 8082 (background)
echo "Starting Booking Service (Port 8082)..."
PORT=8082 java -jar /app/booking-service.jar &

# 3. Start Recommendation Service on port 8083 (background)
echo "Starting Recommendation Service (Port 8083)..."
PORT=8083 java -jar /app/recommendation-service.jar &

# Wait 5 seconds for internal microservices to initialize
sleep 5

# 4. Start API Gateway on $PORT (or 8085 default) in foreground
GATEWAY_PORT=${PORT:-8085}
echo "Starting API Gateway on Port ${GATEWAY_PORT}..."
PORT=${GATEWAY_PORT} java -jar /app/api-gateway.jar
