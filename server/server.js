console.log("THIS IS MY SERVER");
require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

// Routes
const lostItemRoutes = require("./routes/lostItemRoutes");
const foundItemRoutes = require("./routes/foundItemRoutes");
const claimRoutes = require("./routes/claimRoutes");
const notificationRoutes = require("./routes/notificationRoutes");

// Check if notification routes are loaded
console.log("✅ Notification Routes Loaded");

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Request Logger
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// API Routes
app.use("/api/lost", lostItemRoutes);
app.use("/api/found", foundItemRoutes);
app.use("/api/claims", claimRoutes);
app.get("/api/notifications/test", (req, res) => {
  res.json({
    success: true,
    message: "Notification API Working!",
  });
});
app.use("/api/notifications", notificationRoutes);

// Notification Test Route
app.get("/api/notifications/test", (req, res) => {
  res.json({
    success: true,
    message: "Notification Route Working ✅",
  });
});

// Home Route
app.get("/", (req, res) => {
  res.send("Welcome to ReFind Backend!");
});

// Start Server
const PORT = 5001;

app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
});