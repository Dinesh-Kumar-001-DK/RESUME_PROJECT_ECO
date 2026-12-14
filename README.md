# ShopNest — Mini E-Commerce Full-Stack Project

ShopNest is a beginner-friendly full-stack e-commerce application built with **Spring Boot, MySQL, React, and Bootstrap**. Users can browse products, search by keyword, filter by category, manage a session cart, register or log in, place an order, and view their order history.

## Features

- Product catalog with 12 sample products
- Keyword search and category filtering
- Session-based shopping cart
- User registration and login with BCrypt password hashing
- Checkout with stock validation
- Order history restricted to the logged-in user
- Bean Validation and centralized API error handling
- Responsive React + Bootstrap interface

## Tech Stack

| Layer | Technology |
|---|---|
| Backend | Java 21, Spring Boot 3.5.6, Spring MVC, Spring Data JPA |
| Database | MySQL 8 |
| Authentication | HTTP session + BCrypt (`spring-security-crypto`) |
| Frontend | React 18, Vite 6, Bootstrap 5, Axios |
| Build | Maven Wrapper, npm |

## Project Structure

```text
backend/
  src/main/java/com/example/ecommerce/
    controller/   REST endpoints
    service/      business rules and checkout logic
    repository/   Spring Data JPA interfaces
    entity/       database entities
    dto/          request and response objects
    exception/    error handling
  src/main/resources/application.properties
frontend/
  src/components/ React screens and reusable components
  src/api.js      Axios configuration
  src/helpers.js  formatting and error helpers
```

The backend follows a simple layered flow:

```text
Controller -> Service -> Repository -> Entity -> MySQL
```

## Run Locally

### 1. Start MySQL

Make sure MySQL is running on `localhost:3306`. The JDBC URL creates the `ecommerce_db` database automatically.

Default configuration:

```properties
username = root
password = (empty)
```

If your MySQL root user has a password, set environment variables in the same terminal before starting the backend:

```powershell
$env:DB_USERNAME = "root"
$env:DB_PASSWORD = "YOUR_MYSQL_PASSWORD"
```

To use a different MySQL host or port, set `DB_URL`:

```powershell
$env:DB_URL = "jdbc:mysql://localhost:3306/ecommerce_db?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC"
```

### 2. Start the Backend

```powershell
cd backend
.\mvnw.cmd spring-boot:run
```

Backend: `http://localhost:8080`

### 3. Start the Frontend

Open a second terminal:

```powershell
cd frontend
npm install
npm run dev
```

Frontend: `http://localhost:5173`

## API Overview

Base URL: `http://localhost:8080/api`

| Method | Endpoint | Purpose |
|---|---|---|
| `POST` | `/auth/register` | Create an account |
| `POST` | `/auth/login` | Log in and create a session |
| `POST` | `/auth/logout` | End the session |
| `GET` | `/auth/me` | Get the logged-in user |
| `GET` | `/products` | List/search/filter products |
| `GET` | `/products/{id}` | Get one product |
| `GET` | `/categories` | List product categories |
| `GET` | `/cart` | View the session cart |
| `POST` | `/cart/items` | Add an item |
| `PUT` | `/cart/items/{productId}` | Change quantity |
| `DELETE` | `/cart/items/{productId}` | Remove an item |
| `DELETE` | `/cart` | Clear the cart |
| `POST` | `/orders` | Place an order |
| `GET` | `/orders` | View order history |
| `GET` | `/orders/{id}` | View one owned order |

Cart and order requests need the `JSESSIONID` cookie. The React app sends it automatically with `withCredentials: true`.

## Demo Data

On first startup, the seeder inserts 12 products across Books, Electronics, Fashion, Fitness, and Home. No user account is seeded — register a new account in the UI.

## Notes

- This is a learning project, not a production store.
- Payments, admin product management, delivery tracking, and automated test coverage are not included.
- Hibernate creates/updates the tables automatically through `spring.jpa.hibernate.ddl-auto=update`.
