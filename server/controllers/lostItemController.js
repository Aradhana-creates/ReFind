const LostItem = require("../models/lostItem");

// Create a new lost item
const createLostItem = async (req, res) => {
  try {
    const lostItem = await LostItem.create(req.body);

    res.status(201).json({
      success: true,
      message: "Lost item created successfully!",
      data: lostItem,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get all lost items
const getLostItems = async (req, res) => {
  try {
    const lostItems = await LostItem.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: lostItems.length,
      data: lostItems,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createLostItem,
  getLostItems,
};