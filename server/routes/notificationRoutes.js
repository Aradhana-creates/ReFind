const express = require("express");
console.log("✅ notificationRoutes.js loaded");
const router = express.Router();

const {
  createNotification,
  getNotifications,
} = require("../controllers/notificationController");

// Test Route
router.get("/test", (req, res) => {
  res.json({
    success: true,
    message: "Notification Route Working!",
  });
});

// Create Notification
router.post("/", createNotification);

// Get All Notifications
router.get("/", getNotifications);

module.exports = router;