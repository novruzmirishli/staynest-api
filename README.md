# StayNest – Property Rental Platform

StayNest is a full-stack property rental platform designed to help users discover accommodation, manage property listings, make bookings, and communicate with an AI-powered travel assistant.

The application is developed as a university term project by Team 6.

## Team Members

| Name | Student ID |
|---|---|
| Novruz Mirishli | 000019638 |
| Shamsi Nagiev | 000018974 |

## Project Features

### User Authentication and Authorization
- User registration and login.
- JWT-based authentication.
- Password encryption using BCrypt.
- Role-based access for CUSTOMER, OWNER, and ADMIN users.
- Protected application endpoints.

### Property Management
- Browse available properties.
- View detailed property information.
- Search properties by location and property details.
- Filter properties by minimum and maximum price and guest capacity.
- Property owners can create, update, and delete their own listings.

### Booking Management
- Customers can submit booking requests.
- Booking dates and required information are validated.
- Booking prices are calculated.
- Property owners can accept or reject booking requests.
- Booking information is stored in PostgreSQL.

### Reviews and Ratings
- Eligible customers can submit property reviews.
- Reviews include a star rating and written comment.
- Users can view reviews for a property.
- Property ratings are calculated and displayed.

### AI Travel Assistant
- Provides AI-generated travel and accommodation recommendations.
- Uses the Google Gemini API.
- The AI service is implemented on the backend.
- The API key is configured through an environment variable rather than being placed in frontend code.

### Monitoring
- Spring Boot Actuator provides application monitoring endpoints.
- Health, application information, and metrics endpoints are exposed.
- Monitoring endpoints can be used to inspect application status and available metrics.

## Technology Stack

| Area | Technologies |
|---|---|
| Frontend | React 19, JavaScript, Vite, React Router |
| Backend | Java 21, Spring Boot |
| Security | Spring Security, JWT, BCrypt |
| Database | PostgreSQL |
| ORM | Spring Data JPA, Hibernate |
| Validation | Jakarta Bean Validation |
| AI | Google Gemini API |
| Monitoring | Spring Boot Actuator |
| Testing | JUnit, Mockito, Spring Boot Test |
| Build Tools | Maven, npm |
| Version Control | Git, GitHub |

## System Architecture

StayNest follows a client-server architecture.

1. **Frontend:** The React application provides the user interface and communicates with the backend through HTTP requests.
2. **Backend:** The Spring Boot application handles authentication, authorization, business logic, validation, and API requests.
3. **Database:** PostgreSQL stores users, properties, bookings, and reviews.
4. **AI Service:** The backend communicates with Google Gemini to generate travel-related responses.
5. **Monitoring:** Spring Boot Actuator exposes application health and metrics information.

## Project Structure

```text
staynest-api/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── api.js
│   │   └── main.jsx
│   ├── package.json
│   └── index.html
│
├── src/
│   ├── main/
│   │   ├── java/com/staynest/api/
│   │   │   ├── config/
│   │   │   ├── controller/
│   │   │   ├── dto/
│   │   │   ├── exception/
│   │   │   ├── model/
│   │   │   ├── repository/
│   │   │   ├── security/
│   │   │   └── service/
│   │   │
│   │   └── resources/
│   │       └── application.properties
│   │
│   └── test/
│
├── API_DOCUMENTATION.md
├── CONTRIBUTORS.md
├── StayNest.postman_collection.json
├── pom.xml
└── README.md
```

## Requirements

Before running the application, install:

- Java 21 or later compatible with the project configuration.
- PostgreSQL.
- Node.js and npm.
- Git.

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/novruzmirishli/staynest-api.git
cd staynest-api
```

### 2. Configure PostgreSQL

Start PostgreSQL and create a database named:

```sql
CREATE DATABASE staynest;
```

Open:

```text
src/main/resources/application.properties
```

Configure your local PostgreSQL username and password:

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/staynest
spring.datasource.username=YOUR_POSTGRES_USERNAME
spring.datasource.password=YOUR_POSTGRES_PASSWORD
```

The application uses Spring Data JPA and Hibernate to manage database entities.

### 3. Configure environment variables

Set the JWT secret and Google Gemini API key in your terminal.

```bash
export JWT_SECRET="YOUR_JWT_SECRET"
export GOOGLE_API_KEY="YOUR_GOOGLE_GEMINI_API_KEY"
```

Use your own secret values. Do not commit API keys, passwords, or other credentials to GitHub.

The AI assistant requires a valid Google Gemini API key. Without it, AI responses may not be available.

### 4. Start the backend

From the project root, run:

```bash
./mvnw spring-boot:run
```

The backend runs at:

```text
http://localhost:8080
```

### 5. Start the frontend

Open another terminal and run:

```bash
cd frontend
npm install
npm run dev
```

Vite will display the local frontend address in the terminal. Open that address in your browser.

### 6. Build the frontend

To create a production build:

```bash
cd frontend
npm run build
```

## API Endpoints

The backend provides REST API endpoints under `/api/v1`.

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/v1/auth/register` | Register a new user |
| POST | `/api/v1/auth/login` | Authenticate a user |

### Properties

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/v1/properties` | Retrieve properties |
| GET | `/api/v1/properties/{id}` | Retrieve a property by ID |
| POST | `/api/v1/properties` | Create a property |
| PUT | `/api/v1/properties/{id}` | Update a property |
| DELETE | `/api/v1/properties/{id}` | Delete a property |

### Bookings

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/v1/bookings` | Create a booking |
| GET | `/api/v1/bookings` | Retrieve bookings |
| PUT | `/api/v1/bookings/{id}/accept` | Accept a booking |
| PUT | `/api/v1/bookings/{id}/reject` | Reject a booking |

### Reviews

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/v1/reviews` | Submit a property review |
| GET | `/api/v1/reviews/my` | Retrieve the current user's reviews |
| GET | `/api/v1/reviews/property/{propertyId}` | Retrieve reviews for a property |

### AI Assistant

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/v1/ai/chat` | Send a message to the AI assistant |

### Other Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/v1/greeting` | Retrieve the greeting response |

### Monitoring Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/actuator/health` | Application health information |
| GET | `/actuator/info` | Application information |
| GET | `/actuator/metrics` | Available application metrics |

## Example Use Cases

### Use Case 1: Find Accommodation

**Actor:** Customer

**Goal:** Find a suitable property.

**Main steps:**
1. The customer opens StayNest.
2. The customer browses available properties.
3. The customer searches by location or applies filters.
4. The customer opens a property to view its details.

**Alternative path:** If no properties match the search, the customer can change the search criteria.

**Result:** The customer finds properties that match their requirements.

### Use Case 2: Book a Property

**Actor:** Customer

**Goal:** Request accommodation.

**Main steps:**
1. The customer logs in.
2. The customer selects a property.
3. The customer enters booking dates and required information.
4. The system validates the booking request and calculates the price.
5. The booking is saved in the database.

**Alternative path:** If the booking information is invalid or the requested dates conflict with an accepted booking, the system rejects the request.

**Result:** A booking request is created for the property owner.

### Use Case 3: Manage Booking Requests

**Actor:** Property Owner

**Goal:** Manage customer booking requests.

**Main steps:**
1. The owner logs in.
2. The owner views booking requests for their properties.
3. The owner selects a booking.
4. The owner accepts or rejects the request.

**Alternative path:** If the booking does not belong to the owner, the system prevents unauthorized access.

**Result:** The booking status is updated.

### Use Case 4: Get AI Travel Recommendations

**Actor:** Customer or Visitor

**Goal:** Receive travel and accommodation suggestions.

**Main steps:**
1. The user opens the AI Assistant.
2. The user enters a travel-related question.
3. The frontend sends the message to the backend.
4. The backend communicates with the Gemini API.
5. The generated response is returned to the user.

**Alternative path:** If the AI service is unavailable or cannot provide a response, the application handles the failure and returns an appropriate response.

**Result:** The user receives AI-generated travel guidance.

### Additional Use Case: Submit a Property Review

**Actor:** Eligible Customer

**Goal:** Share feedback about a property.

**Main steps:**
1. The customer logs in.
2. The customer opens an eligible completed booking.
3. The customer submits a star rating and comment.
4. The system validates and saves the review.
5. The review appears on the property's details page.

**Alternative path:** Invalid or duplicate review submissions are rejected.

**Result:** Other users can view the property's reviews and rating.

## Database

The application uses PostgreSQL for persistent data storage.

Main entities include:

- **User:** Stores account and authentication information.
- **Property:** Stores property listing details and ownership information.
- **Booking:** Stores customer booking requests, dates, prices, and statuses.
- **Review:** Stores property ratings and customer comments.

Spring Data JPA and Hibernate are used to interact with the database.

## Testing

Backend tests can be executed from the project root:

```bash
./mvnw clean test
```

Frontend production build can be checked using:

```bash
cd frontend
npm run build
```

The backend test suite covers application functionality, while the frontend build checks that the React application can be compiled for production.

## API Documentation

The repository includes:

- `API_DOCUMENTATION.md` – API endpoint documentation.
- `StayNest.postman_collection.json` – Postman collection for API testing.
- `CONTRIBUTORS.md` – Project contributor information.

Import the Postman collection into Postman to test the backend endpoints.

## Security

- Passwords are hashed using BCrypt.
- JWT tokens are used for authentication.
- Role-based authorization protects restricted operations.
- Property ownership is checked when owners manage their listings.
- Backend validation helps prevent invalid requests.
- API keys and credentials should be stored outside the source code.

## Future Improvements

Possible future improvements include:

- Online payment integration.
- Email notifications for booking updates.
- More advanced property search and filtering.
- Improved AI response evaluation and recommendation quality.
- Expanded monitoring dashboards and automated alert notifications.
- Deployment to a cloud hosting platform.