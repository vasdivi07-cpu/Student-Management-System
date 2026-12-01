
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
