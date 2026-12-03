require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const studentRoutes = require("./routes/studentRoutes");

const app = express();

// Middleware
app.use(express.json());

// Database Connection
connectDB();

// Default Route
app.get("/", (req, res) => {
    res.send("Student Management System API is Running!");
});

// Student CRUD Routes
app.use("/api/students", studentRoutes);
// Authentication Routes
app.use("/api/auth", authRoutes);
// Start Server
const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
