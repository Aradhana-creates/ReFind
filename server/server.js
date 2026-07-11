require("dotenv").config();

const express = require("express");
const cors = require("cors"); // <-- Added
const connectDB = require("./config/db");
const lostItemRoutes = require("./routes/lostItemRoutes");

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors()); // <-- Added
app.use(express.json());

app.use((req, res, next) => {
  console.log(req.method, req.url);
  next();
});

// Routes
app.use("/api/lost", lostItemRoutes);

// Test Route
app.get("/", (req, res) => {
  res.send("Welcome to ReFind Backend!");
});

const PORT = process.env.PORT || 5000;

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
});