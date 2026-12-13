# StayNest API

StayNest is a REST API for an online rental property platform in Azerbaijan. It allows users to register, authenticate, manage rental properties, and create and manage bookings.

## Project Information

- **Project:** StayNest
- **API Version:** v1
- **Project Type:** Rental Property Management REST API
- **Status:** Backend implementation

## Team Members

- Novruz Mirishli — 000019638
- Shamsi Nagiev — 000018974

## Technologies

- Java 21
- Spring Boot
- Maven
- Spring Security
- JWT (JSON Web Token) Authentication
- Spring Data JPA
- PostgreSQL
- Jakarta Bean Validation
- BCrypt Password Hashing
- JUnit and Mockito

## Features

- User registration and login
- JWT-based authentication
- Role-based authorization (CUSTOMER, OWNER, ADMIN)
- Create, view, update, and delete rental properties
- Property ownership access control
- Create and view bookings
- Accept and reject booking requests
- Booking date validation
- Prevention of overlapping accepted bookings
- Automatic booking price calculation
- Password hashing using BCrypt
- Consistent JSON response format
- Structured error handling
- HTML greeting page

## How to Run

### Requirements

- Java 21
- PostgreSQL
- Internet connection for initial Maven dependencies

### 1. Create the Database

Make sure PostgreSQL is running and create a database named:

```sql
CREATE DATABASE staynest;
```

### 2. Configure the JWT Secret

**macOS / Linux**

```bash
export JWT_SECRET="$(openssl rand -base64 48)"
```

**Windows PowerShell**

```powershell
$env:JWT_SECRET = "your-long-random-secret"
```

Use a secure secret and keep it private. Do not commit it to GitHub.

### 3. Start the Application

**macOS / Linux**

```bash
./mvnw spring-boot:run
```

**Windows**

```powershell
.\mvnw.cmd spring-boot:run
```

The API runs at:

http://localhost:8080

Make sure your PostgreSQL connection settings in `application.properties` match your local database configuration.

## Authentication

StayNest uses JWT Bearer Token authentication.

Users can register and log in through:

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/v1/auth/register` | Register a new user |
| POST | `/api/v1/auth/login` | Log in and receive a JWT |

Registration supports the CUSTOMER and OWNER roles.

After logging in, include the returned JWT in the Authorization header:

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

### User Roles

| Role | Permissions |
|---|---|
| CUSTOMER | View properties and create bookings |
| OWNER | Create and manage their own properties; manage booking requests for their properties |
| ADMIN | Administrative access to properties and bookings |

## API Endpoints

### Properties

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/v1/properties` | List properties |
| GET | `/api/v1/properties/{id}` | Get a property |
| POST | `/api/v1/properties` | Create a property |
| PUT | `/api/v1/properties/{id}` | Update a property |
| DELETE | `/api/v1/properties/{id}` | Delete a property |

### Bookings

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/v1/bookings` | Create a booking |
| GET | `/api/v1/bookings` | View accessible bookings |
| PUT | `/api/v1/bookings/{id}/accept` | Accept a booking |
| PUT | `/api/v1/bookings/{id}/reject` | Reject a booking |

Only customers can create bookings. Property owners and administrators can accept or reject pending booking requests.

### Other

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/v1/greeting` | HTML greeting page |

## Database

StayNest uses PostgreSQL to store application data.

The database contains entities for:

- Users
- Properties
- Bookings

Spring Data JPA is used for database operations. The application is configured to update the database schema automatically.

Unlike the original mock API, data is stored in PostgreSQL and does not simply reset when the application restarts.

## Testing

Run the complete test suite:

**macOS / Linux**

```bash
./mvnw clean test
```

**Windows**

```powershell
.\mvnw.cmd clean test
```

The tests cover authentication, property management, booking operations, validation, and authorization.

## API Documentation

See [API_DOCUMENTATION.md](API_DOCUMENTATION.md) for request formats, validation rules, response examples, and HTTP status codes.

## Postman Collection

Import `StayNest.postman_collection.json` into Postman to test the API endpoints.

## Contributors

See [CONTRIBUTORS.md](CONTRIBUTORS.md) for team contributions.