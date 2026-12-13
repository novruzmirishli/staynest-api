# StayNest API Documentation

## 1. Overview

StayNest is a REST API for an online rental property platform in Azerbaijan. It allows users to register, authenticate, manage rental properties, and create and manage bookings.

**Base URL:**

`http://localhost:8080/api/v1`

**API Version:** v1

## 2. Authentication

The API uses JWT (JSON Web Token) Bearer authentication.

Users can register and log in using the authentication endpoints.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/register` | Register a new user |
| POST | `/auth/login` | Authenticate and receive a JWT |

Registration supports the following roles:

- CUSTOMER
- OWNER

ADMIN accounts are used for administrative operations.

### Authorization Header

For protected endpoints, include the JWT in the request header:

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

### User Roles and Permissions

| Role | Permissions |
|---|---|
| CUSTOMER | View properties and create bookings |
| OWNER | Create and manage their own properties; accept or reject booking requests for their properties |
| ADMIN | Administrative access to properties and bookings |

Users cannot manage properties owned by other users unless they have ADMIN privileges.

## 3. Property Endpoints

### GET /properties

Returns the available properties.

**Authentication:** Public access.

**Success status:** `200 OK`

### GET /properties/{id}

Returns a property by its ID.

**Authentication:** Public access.

**Success status:** `200 OK`

Possible errors:
- 404 Not Found

### POST /properties

Creates a new rental property.

**Authentication:** Required.

**Permissions:** OWNER or ADMIN.

**Example JSON body:**

```json
{
  "title": "Modern Apartment",
  "description": "A comfortable apartment in central Baku.",
  "price": 100,
  "type": "RENT",
  "propertyType": "APARTMENT",
  "city": "Baku",
  "district": "Nasimi",
  "rooms": 2,
  "area": 85,
  "guests": 4,
  "amenities": ["WiFi", "Kitchen"]
}
```

**Success status:** `201 Created`

Possible errors:
- 400 Bad Request
- 401 Unauthorized
- 403 Forbidden

### PUT /properties/{id}

Updates an existing property.

**Authentication:** Required.

**Permissions:** The property owner or ADMIN.

**Request body:** Same property fields as POST `/properties`.

**Success status:** `200 OK`

Possible errors:
- 400 Bad Request
- 401 Unauthorized
- 403 Forbidden
- 404 Not Found

### DELETE /properties/{id}

Deletes an existing property.

**Authentication:** Required.

**Permissions:** The property owner or ADMIN.

**Success status:** `200 OK`

Possible errors:
- 401 Unauthorized
- 403 Forbidden
- 404 Not Found

## 4. Booking Endpoints

### POST /bookings

Creates a new booking request.

**Authentication:** Required.

**Permissions:** CUSTOMER only.

**Example JSON body:**

```json
{
  "propertyId": 4,
  "checkIn": "2026-12-20",
  "checkOut": "2026-12-23"
}
```

The system automatically:
- Identifies the customer from the JWT.
- Checks the booking dates.
- Calculates the total price.
- Creates the booking with PENDING status.

**Success status:** `201 Created`

Possible errors:
- 400 Bad Request
- 401 Unauthorized
- 403 Forbidden

### GET /bookings

Returns bookings accessible to the authenticated user.

- Customers can view their bookings.
- Owners can view bookings for their properties.
- Administrators can view all bookings.

**Authentication:** Required.

**Success status:** `200 OK`

### PUT /bookings/{id}/accept

Accepts a pending booking request.

**Authentication:** Required.

**Permissions:** Property owner or ADMIN.

The system checks whether another accepted booking overlaps with the requested dates.

**Success status:** `200 OK`

Possible errors:
- 400 Bad Request — invalid booking state or overlapping dates.
- 401 Unauthorized
- 403 Forbidden
- 404 Not Found

### PUT /bookings/{id}/reject

Rejects a pending booking request.

**Authentication:** Required.

**Permissions:** Property owner or ADMIN.

**Success status:** `200 OK`

Possible errors:
- 400 Bad Request
- 401 Unauthorized
- 403 Forbidden
- 404 Not Found

## 5. Greeting Endpoint

### GET /greeting

Returns an HTML greeting page containing project information.

**Authentication:** Not required.

**Success status:** `200 OK`

URL:

`http://localhost:8080/api/v1/greeting`

## 6. Response Format

Successful responses use a consistent JSON structure:

```json
{
  "success": true,
  "message": "Property retrieved successfully",
  "data": {}
}
```

Example error response:

```json
{
  "success": false,
  "error": {
    "code": "FORBIDDEN",
    "message": "You are not allowed to manage this property"
  }
}
```