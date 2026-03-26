# E-Commerce Microservices Platform

A full-stack e-commerce application built with a microservices architecture.

## Tech Stack

**Backend**
- Java 17 + Spring Boot 3.5
- Spring Security + JWT Authentication
- Spring Data JPA + PostgreSQL
- Redis Caching (Jedis)
- Spring Cloud Gateway
- Docker + Docker Compose

**Frontend**
- React 18
- React Router v6
- Axios with interceptors
- Context API for state management

## Architecture
```
React (3000) → API Gateway (8080) → Auth Service (8081)
                                  → User Service (8082)
                                  → Product Service (8083)
                                  → Order Service (8084)

Databases: PostgreSQL × 4 (one per service)
Cache: Redis
```

## Services

| Service | Port | Responsibility |
|---|---|---|
| API Gateway | 8080 | Routing, JWT validation, CORS |
| Auth Service | 8081 | Register, login, JWT tokens |
| User Service | 8082 | User profiles, addresses |
| Product Service | 8083 | Product catalog, Redis caching |
| Order Service | 8084 | Orders, cart, order history |

## Running the Project

### Prerequisites
- Docker Desktop
- Node.js 18+
- Java 17 (for local dev only)

### Start with Docker
```bash
# Clone the repository
git clone https://github.com/YOURUSERNAME/ecommerce-microservices.git
cd ecommerce-microservices

# Start all services
docker-compose up --build -d

# Start React frontend
cd frontend
npm install
npm start
```

The app will be available at `http://localhost:3000`

### API Gateway
All API calls go through `http://localhost:8080`

## Key Features

- **JWT Authentication** — secure token-based auth with BCrypt password hashing
- **Role-Based Access** — ROLE_USER and ROLE_ADMIN with route protection
- **Redis Caching** — product catalog cached for 10 minutes
- **Service-to-Service** — Order Service verifies prices with Product Service
- **Docker** — entire stack runs with single `docker-compose up` command
- **Cart Persistence** — cart survives page refresh via localStorage

## API Endpoints

### Auth
```
POST /api/auth/register
POST /api/auth/login
```

### Products (GET public, POST/PUT/DELETE admin only)
```
GET    /api/products
GET    /api/products/{id}
GET    /api/products/category/{category}
GET    /api/products/search?keyword=
POST   /api/products
PUT    /api/products/{id}
DELETE /api/products/{id}
```

### Orders (JWT required)
```
POST /api/orders
GET  /api/orders
GET  /api/orders/{id}
PUT  /api/orders/{id}/cancel
```

### Users (JWT required)
```
GET /api/users/profile
PUT /api/users/profile
```

## Project Structure
```
ecommerce-microservices/
├── auth-service/
├── user-service/
├── product-service/
├── order-service/
├── api-gateway/
├── frontend/
└── docker-compose.yml
```