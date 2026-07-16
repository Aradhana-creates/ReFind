const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema(
  {
    ownerName: {
      type: String,
      required: true,
    },

    itemName: {
      type: String,
      required: true,
    },

    foundLocation: {
      type: String,
      required: true,
    },

    foundDate: {
      type: Date,
      default: Date.now,
    },

    message: {
      type: String,
      required: true,
    },

    isRead: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

// Prevent duplicate notifications
notificationSchema.index(
  {
    ownerName: 1,
    itemName: 1,
    foundLocation: 1,
  },
  {
    unique: true,
  }
);

module.exports = mongoose.model("Notification", notificationSchema);