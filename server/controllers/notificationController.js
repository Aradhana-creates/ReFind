const Notification = require("../models/Notification");

// Create Notification
// Create Notification
exports.createNotification = async (req, res) => {
  try {
    const { ownerName, itemName, foundLocation } = req.body;

    // Check if notification already exists
    const existingNotification = await Notification.findOne({
      ownerName,
      itemName,
      foundLocation,
    });

    if (existingNotification) {
      return res.status(200).json({
        success: true,
        message: "Notification already exists",
        data: existingNotification,
      });
    }

    // Create new notification
    const notification = await Notification.create(req.body);

    res.status(201).json({
      success: true,
      message: "Notification created successfully",
      data: notification,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
// Get All Notifications
exports.getNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find().sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      count: notifications.length,
      data: notifications,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};