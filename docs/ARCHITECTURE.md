# Student Management System - Architecture

## 1. Project Overview

The Student Management System is a modular backend application
developed using Node.js, Express.js and MongoDB.

## 2. Architecture

The application follows a layered architecture.

- Server Layer: Initializes Express and registers middleware.
- Routes Layer: Handles student and authentication API requests.
- Repository Layer: Manages database operations.
- Model Layer: Defines MongoDB schemas using Mongoose.
- Configuration Layer: Manages database connectivity.
- Authentication Layer: Handles password hashing and JWT authentication.
- Middleware Layer: Handles invalid routes and application errors.

## 3. Environment Configuration

Sensitive configuration values are stored in the .env file.

Required variables:

- JWT_SECRET
- MONGODB_URI

The .env file is excluded from Git using .gitignore.

## 4. Error Handling

Centralized error middleware provides consistent JSON error responses.

Not-found middleware handles requests to unavailable API routes.

## 5. Technology Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token
- bcryptjs

## 6. Application Startup

1. Load environment variables.
2. Initialize Express.
3. Register JSON middleware.
4. Connect to MongoDB.
5. Register API routes.
6. Register error-handling middleware.
7. Start the server on port 5000.

## 7. Security Practices

- Password hashing using bcryptjs.
- JWT-based authentication.
- Environment-based configuration.
- .env excluded from version control.
- Input validation in authentication routes.
