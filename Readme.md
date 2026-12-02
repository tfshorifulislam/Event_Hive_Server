# EventHive — Event Management & Booking API

A RESTful backend API for managing events and booking event tickets. EventHive allows users to create accounts, authenticate securely, explore events, and book or cancel tickets.

## Live Deployment

- **Live API:** https://eventhive-self.vercel.app
- **GitHub Repository:** https://github.com/tfshorifulislam/Event_Hive_Server
- **Video:** https://github.com/tfshorifulislam/Event_Hive_Server
- 

## Technologies Used

- Node.js
- Express.js
- TypeScript
- PostgreSQL
- JWT (JSON Web Token)
- bcryptjs
- pg (node-postgres)
- Vercel

## Features

- User registration and login
- Password hashing with bcrypt
- JWT-based authentication
- Event management
- Event listing and details
- Ticket booking
- Booking cancellation
- Seat availability management
- Protected API endpoints
- PostgreSQL database integration

## Installation & Setup

### Prerequisites

Make sure you have installed:

- Node.js (v20 or later)
- npm
- PostgreSQL

### 1. Clone the Repository

```bash
git clone https://github.com/tfshorifulislam/Event_Hive_Server.git
```

### 2. Navigate to the Project

```bash
cd Event_Hive_Server
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the project root.

Use the following example as a reference:

```env
PORT=5000
DATABASE_URL=your_postgresql_connection_string
JWT_SECRET=your_jwt_secret
```

Replace the example values with your actual database connection string and JWT secret. Make sure the variable names match those used in `src/config/env.ts`.

### 5. Run in Development Mode

```bash
npm run dev
```

### 6. Build the Project

```bash
npm run build
```

The compiled JavaScript files will be generated inside the `dist` directory.

## API Documentation

**Base URL**

```text
https://eventhive-self.vercel.app/api/v1
```

### Authentication

| Method | Endpoint | Description | Authentication |
|---|---|---|---|
| POST | `/auth/signup` | Register a new user | No |
| POST | `/auth/login` | Login to an account | No |

### Events

| Method | Endpoint | Description | Authentication |
|---|---|---|---|
| GET | `/events` | Get all events | No |
| GET | `/events/:id` | Get event details | No |
| POST | `/events` | Create an event | Yes |
| PATCH | `/events/:id` | Update an event | Yes |
| DELETE | `/events/:id` | Delete an event | Yes |

### Bookings

| Method | Endpoint | Description | Authentication |
|---|---|---|---|
| POST | `/bookings` | Book event tickets | Yes |
| GET | `/bookings` | Get bookings | Yes |
| PATCH | `/bookings/:id/cancel` | Cancel a booking | Yes |

> **Note:** Verify the event and booking route paths and HTTP methods against the actual route files before publishing. The tables above provide the expected API documentation structure; do not treat unverified routes as implemented endpoints.

## Authentication

Protected endpoints require a JWT access token.

Add the following header to your request:

```http
Authorization: Bearer YOUR_ACCESS_TOKEN
```

## Example API Requests

### User Signup

**POST** `/api/v1/auth/signup`

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "123456"
}
```

### User Login

**POST** `/api/v1/auth/login`

```json
{
  "email": "john@example.com",
  "password": "123456"
}
```

### Cancel Booking

**PATCH** `/api/v1/bookings/:id/cancel`

Requires authentication.

```http
Authorization: Bearer YOUR_ACCESS_TOKEN
```

## HTTP Status Codes

| Status Code | Description |
|---|---|
| 200 | Request successful |
| 201 | Resource created successfully |
| 400 | Bad request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Resource not found |
| 409 | Conflict |
| 500 | Internal server error |

## Interview Video

**Project Demonstration / Interview Video:**

[Add your interview video link here]

## Project Structure

```text
Event_Hive_Server/
├── src/
│   ├── config/
│   ├── middleware/
│   ├── modules/
│   │   ├── auth/
│   │   ├── event/
│   │   └── booking/
│   ├── app.ts
│   └── server.ts
├── dist/
├── .env
├── .env.example
├── .gitignore
├── package.json
├── tsconfig.json
├── vercel.json
└── README.md
```

## Author

**Shoriful Islam**

- GitHub: https://github.com/tfshorifulislam
- Portfolio: https://shoriful-islam.vercel.app
- LinkedIn: https://www.linkedin.com/in/tfshorifulislam

---

<p align="center">
  Developed with ❤️ using Node.js, Express.js, TypeScript, and PostgreSQL.
</p>