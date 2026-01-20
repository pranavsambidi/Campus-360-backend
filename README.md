# Campus 360 – Backend

Campus 360 is a centralized university utility platform designed to simplify and digitize essential campus services such as library management, canteen ordering, stationery services, and office requests. This repository contains the **backend implementation**, responsible for API services, authentication, database management, and business logic.

---

## Features

* **RESTful APIs** for all Campus 360 modules
* **JWT-based Authentication & Authorization**
* **Role-based Access Control**

  * Student
  * Admin (Library, Canteen, Stationery, Office)
  * Super Admin
* **Library Management**

  * View books
  * Borrow & return tracking
  * Deadlines & availability
* **Canteen Module**

  * Menu management
  * Order handling
* **Stationery & Print Service**

  * Product listing
  * PDF upload support
* **Office Requests**

  * Bonafide, Leave, Bus Pass, and other requests
  * Request status tracking
* **Secure API Protection using Middleware**
* **Scalable & Modular Architecture**

---

## Tech Stack

* **Runtime:** Node.js
* **Framework:** Express.js
* **Database:** MongoDB (Mongoose ODM)
* **Authentication:** JWT (JSON Web Tokens)
* **Environment Management:** dotenv
* **API Testing:** Postman
* **Deployment:** Render / Ngrok (development)

---

## Project Structure

```
campus-360-backend/
│
├── models/           # Mongoose schemas
├── routes/           # API route definitions
├── controllers/      # Business logic
├── middleware/       # Auth & role-based protection
├── app.js            # Express app setup
├── index.js         # Server entry point
├── dashboard.js.json
├── .env              # Environment variables
├── package-lock.json
├── package.json
├── vercel.json
└── README.md
```

---

## Authentication Flow

1. User logs in using credentials
2. Backend verifies user details
3. JWT token is generated
4. Token is sent to the frontend
5. Protected routes are accessed using JWT middleware

---

## Environment Setup

Create a `.env` file in the root directory:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/campus360
JWT_SECRET=your_jwt_secret
```

---

## Installation & Running Locally

### Clone the repository

```bash
git clone https://github.com/<your-username>/Campus-360-backend.git
cd Campus-360-backend
```

### Install dependencies

```bash
npm install
```

### Start the server

```bash
npm start
```

Server will run on:

```
http://localhost:5000
```

---

## API Endpoints (Sample)

| Module      | Endpoint            | Method |
| ----------- | ------------------- | ------ |
| Auth        | `/auth/login`       | POST   |
| Books       | `/books`            | GET    |
| Borrow Book | `/books/borrow/:id` | POST   |
| Canteen     | `/product`          | GET    |
| Office      | `/office/create`    | POST   |

---

## Testing

* API testing performed using **Postman**
* JWT-protected routes verified with role-based tokens
* Error handling tested for invalid inputs and unauthorized access

---

## Deployment

The backend can be deployed using:

* **Render** for production
* **Ngrok** for exposing local development servers

Environment variables should be securely configured in the deployment platform.

---
