
# Student Management System

## Project Overview
A Student Management System developed using Node.js, Express.js, and MongoDB. It provides REST APIs to manage student records through CRUD operations.

## Technologies Used
- Node.js
- Express.js
- MongoDB
- Mongoose
- Postman

## Features
- Add new student records
- View all students
- View student details by ID
- Update student information
- Delete student records
- Validate student details
- Prevent duplicate email addresses
- Database migration support
- Separate repository layer

## Student Database Schema
| Field | Data Type |
|---|---|
| Name | String |
| Email | String |
| Age | Number |
| Course | String |
| Department | String |

## API Endpoints

| Method | Endpoint | Operation |
|---|---|---|
| POST | /api/students | Create student |
| GET | /api/students | Get all students |
| GET | /api/students/:id | Get student by ID |
| PUT | /api/students/:id | Update student |
| DELETE | /api/students/:id | Delete student |

## Installation

1. Clone the repository.
2. Install dependencies:

   `npm install`

3. Make sure MongoDB is running locally.
4. Run the database migration:

   `node migrate.js`

5. Start the application:

   `npm start`

6. Open `http://localhost:5000`

## Testing
API endpoints are tested using Postman. CRUD operations and database migration were successfully tested.

## Project Structure

- config/ – Database connection
- models/ – Student schema
- routes/ – API routes
- repositories/ – Database operations
- migrations/ – Database migration
- server.js – Application entry point
- migrate.js – Migration runner

## Core Architecture and Setup

### Application Architecture

The application follows a modular, layered architecture.

- `server.js` - Initializes the Express application and starts the server.
- `config/` - Contains database configuration.
- `routes/` - Handles student and authentication API routes.
- `models/` - Defines MongoDB schemas using Mongoose.
- `repositories/` - Handles database operations.
- `auth/` - Contains authentication-related functionality.
- `middleware/` - Handles application errors and unavailable routes.
- `migrations/` - Contains database migration logic.
- `tests/` - Contains application tests.
- `docs/` - Contains architecture documentation.

### Environment Variables

Create a `.env` file in the project root with the following variables:

- `JWT_SECRET` - Secret used for JWT authentication.
- `MONGODB_URI` - MongoDB connection string.

Do not upload `.env` or expose secret values to GitHub.

### Centralized Error Handling

The application includes:

- Not-found middleware for unavailable routes.
- Centralized error middleware for consistent error responses.

### Running the Application

1. Install dependencies using `npm install`.
2. Configure the `.env` file.
3. Ensure MongoDB is running.
4. Run `node migrate.js` when database migration is required.
5. Start the server using `npm start`.
6. Access the API at `http://localhost:5000`.

### Architecture Documentation

For more details, see [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

