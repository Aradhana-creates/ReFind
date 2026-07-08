require("dotenv").config();

const express = require("express");
const connectDB = require("./config/db");

const app = express();

// Middleware
app.use(express.json());

// Check if MONGO_URI is being loaded
console.log("MONGO_URI:", process.env.MONGO_URI);

const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

// Test Route
app.get("/", (req, res) => {
  res.send("Welcome to ReFind Backend!");
});

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
});